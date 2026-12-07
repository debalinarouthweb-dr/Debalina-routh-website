interface Env {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  APPS_SCRIPT_URL: string;
  APPS_SCRIPT_SECRET: string;
}

interface BookingRequest {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  clinicId: string;
  clinicName: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
}

interface AppsScriptResult {
  ok: boolean;
  allFailed?: boolean;
  steps_status?: string;
  error_message?: string;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function onRequestPost(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { request, env } = context;

  let body: BookingRequest;
  try {
    body = (await request.json()) as BookingRequest;
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  const required: (keyof BookingRequest)[] = [
    'patientName',
    'patientEmail',
    'patientPhone',
    'clinicId',
    'clinicName',
    'serviceId',
    'serviceName',
    'preferredDate',
    'preferredTime',
  ];

  for (const field of required) {
    if (!body[field] || String(body[field]).trim() === '') {
      return json({ ok: false, error: `Missing required field: ${field}` }, 400);
    }
  }

  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json(
      { ok: false, error: 'Server configuration error: Supabase env vars missing' },
      500
    );
  }

  const supabaseHeaders = {
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };

  // 0. Check if this clinic + date + time slot is already confirmed
  try {
    const checkUrl =
      `${env.SUPABASE_URL}/rest/v1/appointments` +
      `?clinic_id=eq.${encodeURIComponent(body.clinicId)}` +
      `&preferred_date=eq.${encodeURIComponent(body.preferredDate)}` +
      `&preferred_time=eq.${encodeURIComponent(body.preferredTime)}` +
      `&status=eq.confirmed&select=id&limit=1`;

    const checkRes = await fetch(checkUrl, {
      method: 'GET',
      headers: supabaseHeaders,
    });

    if (checkRes.ok) {
      const existing = (await checkRes.json()) as Array<{ id: string }>;
      if (existing.length > 0) {
        return json(
          {
            ok: false,
            slotTaken: true,
            error:
              'This time slot is already booked. Please select another date or time slot.',
          },
          409
        );
      }
    }
  } catch {
    // Non-fatal: proceed if check fails
  }

  // 1. Insert appointment into Supabase first
  let bookingId = '';
  try {
    const insertRes = await fetch(`${env.SUPABASE_URL}/rest/v1/appointments`, {
      method: 'POST',
      headers: supabaseHeaders,
      body: JSON.stringify({
        patient_name: body.patientName.trim(),
        patient_email: body.patientEmail.trim(),
        patient_phone: body.patientPhone.trim(),
        clinic_id: body.clinicId,
        clinic_name: body.clinicName,
        service_id: body.serviceId,
        service_name: body.serviceName,
        preferred_date: body.preferredDate,
        preferred_time: body.preferredTime,
        notes: body.notes?.trim() || '',
        status: 'pending',
        steps_status: 'pending',
        error_message: 'N/A',
      }),
    });

    if (!insertRes.ok) {
      const errText = await insertRes.text();
      return json(
        { ok: false, allFailed: true, error: `Database error: ${errText}` },
        500
      );
    }

    const inserted = (await insertRes.json()) as Array<{ id: string }>;
    bookingId = inserted[0]?.id || '';
  } catch (err) {
    return json(
      {
        ok: false,
        allFailed: true,
        error: err instanceof Error ? err.message : 'Database connection failed',
      },
      500
    );
  }

  // 2. Await Google Apps Script (Email + Calendar + Sheet)
  let scriptResult: AppsScriptResult = {
    ok: false,
    allFailed: true,
    steps_status:
      'patient_email: failed | doctor_email: failed | calendar: failed | sheet: failed',
    error_message: 'APPS_SCRIPT_URL not configured',
  };

  if (env.APPS_SCRIPT_URL) {
    try {
      const scriptRes = await fetch(env.APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: env.APPS_SCRIPT_SECRET || '',
          bookingId,
          patientName: body.patientName.trim(),
          patientEmail: body.patientEmail.trim(),
          patientPhone: body.patientPhone.trim(),
          clinicName: body.clinicName,
          serviceName: body.serviceName,
          preferredDate: body.preferredDate,
          preferredTime: body.preferredTime,
          notes: body.notes?.trim() || '',
        }),
      });

      if (scriptRes.ok) {
        scriptResult = (await scriptRes.json()) as AppsScriptResult;
      } else {
        const text = await scriptRes.text();
        scriptResult = {
          ok: false,
          allFailed: true,
          steps_status:
            'patient_email: failed | doctor_email: failed | calendar: failed | sheet: failed',
          error_message: `apps_script_http_${scriptRes.status}: ${text.slice(0, 300)}`,
        };
      }
    } catch (err) {
      scriptResult = {
        ok: false,
        allFailed: true,
        steps_status:
          'patient_email: failed | doctor_email: failed | calendar: failed | sheet: failed',
        error_message: `apps_script_fetch: ${
          err instanceof Error ? err.message : 'Network error'
        }`,
      };
    }
  }

  // 3. Update Supabase with steps_status and error_message
  const finalStatus = scriptResult.allFailed ? 'failed' : 'confirmed';
  try {
    await fetch(
      `${env.SUPABASE_URL}/rest/v1/appointments?id=eq.${encodeURIComponent(bookingId)}`,
      {
        method: 'PATCH',
        headers: supabaseHeaders,
        body: JSON.stringify({
          status: finalStatus,
          steps_status: scriptResult.steps_status || '',
          error_message: scriptResult.error_message || 'N/A',
        }),
      }
    );
  } catch {
    // Non-fatal: booking row already exists
  }

  if (scriptResult.allFailed) {
    return json(
      {
        ok: false,
        allFailed: true,
        bookingId,
        steps_status: scriptResult.steps_status,
        error_message: scriptResult.error_message,
      },
      502
    );
  }

  return json({
    ok: true,
    allFailed: false,
    bookingId,
    steps_status: scriptResult.steps_status,
  });
}
