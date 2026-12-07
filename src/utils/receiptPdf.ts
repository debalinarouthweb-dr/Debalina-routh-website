import { jsPDF } from 'jspdf';

export interface ReceiptData {
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  modality: string;
  clinicName: string;
  clinicAddress: string;
  serviceTitle: string;
  preferredDateLabel: string;
  timeSlotLabel: string;
  notes?: string;
  bookedAt?: string;
}

export function downloadReceiptPdf(data: ReceiptData): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });

  // Header bar
  doc.setFillColor(30, 71, 64); // #1E4740
  doc.rect(0, 0, 595, 92, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('Appointment Confirmation Receipt', 40, 45);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`Reference: ${data.referenceCode}`, 40, 68);

  // Body
  let y = 130;
  doc.setTextColor(23, 28, 26); // #171C1A
  doc.setFontSize(12);

  const rows: Array<[string, string]> = [
    ['Patient Name', data.fullName],
    ['Email', data.email],
    ['Telephone', data.phone],
    ['Consultation Type', data.modality === 'in-person' ? 'In-Person Clinic Visit' : 'Telepsychiatry Video Consultation'],
    ['Clinic', data.clinicName],
    ['Address', data.modality === 'in-person' ? data.clinicAddress : 'Online Video Consultation'],
    ['Service / Focus', data.serviceTitle],
    ['Date', data.preferredDateLabel],
    ['Time Slot', data.timeSlotLabel],
    ['Notes', data.notes?.trim() ? data.notes.trim() : 'None'],
  ];

  rows.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(110, 123, 118); // #6E7B76
    doc.text(label, 40, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(23, 28, 26);
    const wrapped = doc.splitTextToSize(value, 340);
    doc.text(wrapped, 200, y);
    y += Math.max(24, wrapped.length * 16 + 8);
  });

  // Footer
  doc.setDrawColor(226, 231, 228);
  doc.line(40, y + 10, 555, y + 10);
  doc.setFontSize(10);
  doc.setTextColor(83, 96, 91);
  doc.text(
    'Please keep this receipt for your records. For rescheduling, contact us via WhatsApp or email.',
    40,
    y + 32
  );

  doc.save(`Appointment-Receipt-${data.referenceCode}.pdf`);
}
