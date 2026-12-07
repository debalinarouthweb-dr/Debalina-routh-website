/**
 * Google Apps Script Web App for Psychiatrist Doctor Website
 * Handles:
 *  1. Patient confirmation email
 *  2. Doctor notification email
 *  3. Doctor Google Calendar event creation
 *  4. Google Sheet logging (with steps_status & error_message)
 *
 * Script Properties required (Project Settings -> Script Properties):
 *  - APPS_SCRIPT_SECRET : Shared secret matching Cloudflare env var
 *  - DOCTOR_EMAIL       : Doctor's email address
 *  - CALENDAR_ID        : Doctor's Google Calendar ID (or 'primary')
 *  - SHEET_ID           : Google Sheet ID for logging appointments
 */

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents || '{}');
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty('APPS_SCRIPT_SECRET');

    if (expectedSecret && payload.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: 'Unauthorized' }, 401);
    }

    var doctorEmail = props.getProperty('DOCTOR_EMAIL') || '';
    var calendarId = props.getProperty('CALENDAR_ID') || 'primary';
    var sheetId = props.getProperty('SHEET_ID') || '';

    var statusMap = {
      patient_email: 'failed',
      doctor_email: 'failed',
      calendar: 'failed',
      sheet: 'failed',
    };
    var errorMap = {
      patient_email: 'N/A',
      doctor_email: 'N/A',
      calendar: 'N/A',
      sheet: 'N/A',
    };

    // 1. Patient Confirmation Email
    try {
      if (!payload.patientEmail) throw new Error('Missing patientEmail');
      var patientSubject = 'Appointment Confirmation - ' + (payload.serviceName || 'Consultation');
      var patientBody =
        'Dear ' + (payload.patientName || 'Patient') + ',\n\n' +
        'Your appointment request has been received.\n\n' +
        'Details:\n' +
        '- Booking ID: ' + (payload.bookingId || '') + '\n' +
        '- Service: ' + (payload.serviceName || '') + '\n' +
        '- Clinic: ' + (payload.clinicName || '') + '\n' +
        '- Date: ' + (payload.preferredDate || '') + '\n' +
        '- Time: ' + (payload.preferredTime || '') + '\n\n' +
        'If you need to reschedule, please reply to this email or contact us on WhatsApp.\n\n' +
        'Warm regards,\nClinic Team';
      MailApp.sendEmail(payload.patientEmail, patientSubject, patientBody);
      statusMap.patient_email = 'passed';
    } catch (err) {
      statusMap.patient_email = 'failed';
      errorMap.patient_email = String(err && err.message ? err.message : err);
    }

    // 2. Doctor Notification Email
    try {
      if (!doctorEmail) throw new Error('DOCTOR_EMAIL script property not set');
      var doctorSubject = 'New Appointment: ' + (payload.patientName || 'Patient') + ' (' + (payload.preferredDate || '') + ')';
      var doctorBody =
        'New appointment booked:\n\n' +
        '- Booking ID: ' + (payload.bookingId || '') + '\n' +
        '- Patient: ' + (payload.patientName || '') + '\n' +
        '- Email: ' + (payload.patientEmail || '') + '\n' +
        '- Phone: ' + (payload.patientPhone || '') + '\n' +
        '- Service: ' + (payload.serviceName || '') + '\n' +
        '- Clinic: ' + (payload.clinicName || '') + '\n' +
        '- Date: ' + (payload.preferredDate || '') + '\n' +
        '- Time: ' + (payload.preferredTime || '') + '\n' +
        '- Notes: ' + (payload.notes || 'None') + '\n';
      MailApp.sendEmail(doctorEmail, doctorSubject, doctorBody);
      statusMap.doctor_email = 'passed';
    } catch (err) {
      statusMap.doctor_email = 'failed';
      errorMap.doctor_email = String(err && err.message ? err.message : err);
    }

    // 3. Doctor Google Calendar Event
    try {
      var cal = CalendarApp.getCalendarById(calendarId) || CalendarApp.getDefaultCalendar();
      var startEnd = buildEventDates(payload.preferredDate, payload.preferredTime);
      var title = 'Appointment: ' + (payload.patientName || 'Patient') + ' - ' + (payload.serviceName || '');
      var description =
        'Booking ID: ' + (payload.bookingId || '') + '\n' +
        'Phone: ' + (payload.patientPhone || '') + '\n' +
        'Email: ' + (payload.patientEmail || '') + '\n' +
        'Notes: ' + (payload.notes || '');
      cal.createEvent(title, startEnd.start, startEnd.end, {
        location: payload.clinicName || '',
        description: description,
      });
      statusMap.calendar = 'passed';
    } catch (err) {
      statusMap.calendar = 'failed';
      errorMap.calendar = String(err && err.message ? err.message : err);
    }

    // 4. Google Sheet Logging (always runs last so steps_status & error_message include steps 1-3)
    try {
      if (!sheetId) throw new Error('SHEET_ID script property not set');
      var ss = SpreadsheetApp.openById(sheetId);
      var bookingDate = payload.preferredDate ? new Date(payload.preferredDate + 'T12:00:00') : new Date();
      if (isNaN(bookingDate.getTime())) bookingDate = new Date();
      var tabName = Utilities.formatDate(bookingDate, Session.getScriptTimeZone(), 'MMM yyyy');
      var sheet = ss.getSheetByName(tabName);
      if (!sheet) {
        sheet = ss.insertSheet(tabName);
      }
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          'Timestamp',
          'Booking ID',
          'Patient Name',
          'Patient Email',
          'Patient Phone',
          'Clinic',
          'Service',
          'Preferred Date',
          'Preferred Time',
          'Notes',
          'steps_status',
          'error_message',
        ]);
      }
      statusMap.sheet = 'passed';
      var stepsStatusStr = formatStepsStatus(statusMap);
      var errorMessageStr = formatErrorMessages(errorMap);

      sheet.appendRow([
        new Date().toISOString(),
        sanitizeCell(payload.bookingId || ''),
        sanitizeCell(payload.patientName || ''),
        sanitizeCell(payload.patientEmail || ''),
        sanitizeCell(payload.patientPhone || ''),
        sanitizeCell(payload.clinicName || ''),
        sanitizeCell(payload.serviceName || ''),
        sanitizeCell(payload.preferredDate || ''),
        sanitizeCell(payload.preferredTime || ''),
        sanitizeCell(payload.notes || ''),
        stepsStatusStr,
        errorMessageStr,
      ]);
    } catch (err) {
      statusMap.sheet = 'failed';
      errorMap.sheet = String(err && err.message ? err.message : err);
    }

    var finalStepsStatus = formatStepsStatus(statusMap);
    var finalErrorMessage = formatErrorMessages(errorMap);
    var allFailed =
      statusMap.patient_email === 'failed' &&
      statusMap.doctor_email === 'failed' &&
      statusMap.calendar === 'failed' &&
      statusMap.sheet === 'failed';

    return jsonResponse({
      ok: !allFailed,
      allFailed: allFailed,
      steps_status: finalStepsStatus,
      error_message: finalErrorMessage,
      steps: statusMap,
    });
  } catch (fatalErr) {
    return jsonResponse({
      ok: false,
      allFailed: true,
      steps_status: 'patient_email: failed | doctor_email: failed | calendar: failed | sheet: failed',
      error_message: 'fatal: ' + String(fatalErr && fatalErr.message ? fatalErr.message : fatalErr),
    }, 500);
  }
}

function formatStepsStatus(statusMap) {
  return (
    'patient_email: ' + statusMap.patient_email +
    ' | doctor_email: ' + statusMap.doctor_email +
    ' | calendar: ' + statusMap.calendar +
    ' | sheet: ' + statusMap.sheet
  );
}

function formatErrorMessages(errorMap) {
  return (
    'patient_email: ' + errorMap.patient_email + '\n' +
    'doctor_email: ' + errorMap.doctor_email + '\n' +
    'calendar: ' + errorMap.calendar + '\n' +
    'sheet: ' + errorMap.sheet
  );
}

function buildEventDates(dateStr, timeStr) {
  // Expected dateStr: YYYY-MM-DD, timeStr: e.g. "Morning (09:00 – 10:30)"
  var start = dateStr ? new Date(dateStr + 'T09:00:00') : new Date();
  if (isNaN(start.getTime())) start = new Date();
  var end = new Date(start.getTime() + 45 * 60 * 1000);

  if (timeStr) {
    var matches = String(timeStr).match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/gi);
    if (matches && matches.length >= 1) {
      var applyTime = function(baseDate, token) {
        var m = token.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
        if (!m) return baseDate;
        var h = parseInt(m[1], 10);
        var min = parseInt(m[2], 10);
        var mer = m[3] ? m[3].toUpperCase() : null;
        if (mer === 'PM' && h < 12) h += 12;
        if (mer === 'AM' && h === 12) h = 0;
        var d = new Date(baseDate.getTime());
        d.setHours(h, min, 0, 0);
        return d;
      };
      start = applyTime(start, matches[0]);
      if (matches.length >= 2) {
        end = applyTime(start, matches[1]);
      } else {
        end = new Date(start.getTime() + 45 * 60 * 1000);
      }
    }
  }
  return { start: start, end: end };
}

function sanitizeCell(value) {
  var str = String(value == null ? '' : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
