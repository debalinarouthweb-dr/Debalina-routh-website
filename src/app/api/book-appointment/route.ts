import { NextResponse } from 'next/server';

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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(request: Request) {
  let body: BookingRequest;
  try {
    body = (await request.json()) as BookingRequest;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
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
      return NextResponse.json(
        { ok: false, error: `Missing required field: ${field}` },
        { status: 400 }
      );
    }
  }

  if (!EMAIL_RE.test(body.patientEmail.trim())) {
    return NextResponse.json(
      { ok: false, error: 'Invalid email address' },
      { status: 400 }
    );
  }

  if (!DATE_RE.test(body.preferredDate.trim())) {
    return NextResponse.json(
      { ok: false, error: 'Invalid date format' },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const appsScriptUrl = process.env.APPS_SCRIPT_URL;
  const appsScriptSecret = process.env.APPS_SCRIPT_SECRET;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { ok: false, error: 'Server configuration error' },
      { status: 500 }
    );
  }

  const supabaseHeaders = {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };

  // 0. Check if this clinic + date + time slot is already confirmed
  try {
    const checkUrl =
      `${supabaseUrl}/rest/v1/appointments` +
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
        return NextResponse.json(
          {
            ok: false,
            slotTaken: true,
            error:
              'This time slot is already booked. Please select another date or time slot.',
          },
          { status: 409 }
        );
      }
    }
  } catch {
    // Non-fatal: proceed if check fails
  }

  // 1. Insert appointment into Supabase first
  let bookingId = '';
  try {
    const insertRes = await fetch(`${supabaseUrl}/rest/v1/appointments`, {
      method: 'POST',
      headers: supabaseHeaders,
      body: JSON.stringify({
        patient_name: body.patientName.trim().slice(0, 120),
        patient_email: body.patientEmail.trim().slice(0, 160),
        patient_phone: body.patientPhone.trim().slice(0, 30),
        clinic_id: body.clinicId.slice(0, 60),
        clinic_name: body.clinicName.slice(0, 120),
        service_id: body.serviceId.slice(0, 60),
        service_name: body.serviceName.slice(0, 160),
        preferred_date: body.preferredDate,
        preferred_time: body.preferredTime.slice(0, 80),
        notes: body.notes?.trim().slice(0, 1000) || '',
        status: 'pending',
        steps_status: 'pending',
        error_message: 'N/A',
      }),
    });

    if (!insertRes.ok) {
      return NextResponse.json(
        { ok: false, allFailed: true, error: 'Unable to save appointment' },
        { status: 500 }
      );
    }

    const inserted = (await insertRes.json()) as Array<{ id: string }>;
    bookingId = inserted[0]?.id || '';
  } catch {
    return NextResponse.json(
      { ok: false, allFailed: true, error: 'Database connection failed' },
      { status: 500 }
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

  if (appsScriptUrl) {
    try {
      const scriptRes = await fetch(appsScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: appsScriptSecret || '',
          bookingId,
          patientName: body.patientName.trim().slice(0, 120),
          patientEmail: body.patientEmail.trim().slice(0, 160),
          patientPhone: body.patientPhone.trim().slice(0, 30),
          clinicName: body.clinicName.slice(0, 120),
          serviceName: body.serviceName.slice(0, 160),
          preferredDate: body.preferredDate,
          preferredTime: body.preferredTime.slice(0, 80),
          notes: body.notes?.trim().slice(0, 1000) || '',
        }),
      });

      if (scriptRes.ok) {
        scriptResult = (await scriptRes.json()) as AppsScriptResult;
      } else {
        scriptResult = {
          ok: false,
          allFailed: true,
          steps_status:
            'patient_email: failed | doctor_email: failed | calendar: failed | sheet: failed',
          error_message: `apps_script_http_${scriptRes.status}`,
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
      `${supabaseUrl}/rest/v1/appointments?id=eq.${encodeURIComponent(bookingId)}`,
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
    // Non-fatal
  }

  if (scriptResult.allFailed) {
    return NextResponse.json(
      { ok: false, allFailed: true, bookingId },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    allFailed: false,
    bookingId,
  });
}
