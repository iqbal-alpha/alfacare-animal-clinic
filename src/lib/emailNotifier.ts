import { Resend } from 'resend';
import { AppointmentBooking } from '@/types';

const resendApiKey = process.env.RESEND_API_KEY?.trim();
const clinicEmail = process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'care@alfacare.co.id';

export async function sendBookingNotifications(booking: AppointmentBooking) {
  if (!resendApiKey) {
    console.info(
      `[Email Notifier (Simulation)] RESEND_API_KEY not configured. Simulated confirmation email dispatched for booking ${booking.bookingCode} to ${booking.owner.email}`
    );
    return { success: true, simulated: true };
  }

  const isEn = booking.owner.preferredLocale === 'en';

  try {
    const resend = new Resend(resendApiKey);

    const ownerEmailResult = await resend.emails.send({
      from: 'AlfaCare Animal Clinic <reservasi@alfacare.co.id>',
      to: [booking.owner.email],
      subject: isEn
        ? `Appointment Confirmation: ${booking.bookingCode} - AlfaCare Jakarta`
        : `Konfirmasi Reservasi Medis: ${booking.bookingCode} - AlfaCare Jakarta`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #EAE0D6; border-radius: 12px; color: #3D322C; background-color: #FBF9F6;">
          <div style="background-color: #FAF1E8; border: 1px solid #EAE0D6; padding: 20px; border-radius: 10px; text-align: center; margin-bottom: 24px;">
            <h1 style="color: #3D322C; margin: 0; font-size: 20px; letter-spacing: 0.3px;">AlfaCare Animal Clinic Jakarta</h1>
            <p style="color: #6B5E56; margin: 4px 0 0 0; font-size: 13px;">${
              isEn
                ? '24/7 Integrated Veterinary Hospital & Surgical Center'
                : 'Pusat Layanan Medis & Bedah Hewan Terpadu 24/7'
            }</p>
          </div>

          <h2 style="color: #3D322C; font-size: 18px; margin-top: 0;">${
            isEn ? `Hello, ${booking.owner.fullName}` : `Halo, ${booking.owner.fullName}`
          }</h2>
          <p style="font-size: 14px; line-height: 1.6; color: #6B5E56;">
            ${
              isEn
                ? 'Thank you for trusting AlfaCare with your companion animal’s care. Your consultation and clinical schedule request has been recorded.'
                : 'Terima kasih telah mempercayakan perawatan anabul Anda kepada AlfaCare. Reservasi jadwal konsultasi dan tindakan medis Anda telah kami terima dalam sistem.'
            }
          </p>

          <div style="background-color: #FAF1E8; border: 1px solid #D8C7B8; padding: 16px; border-radius: 10px; margin: 20px 0; text-align: center;">
            <div style="font-size: 12px; color: #7E432B; text-transform: uppercase; font-weight: bold;">${
              isEn ? 'BOOKING TICKET CODE' : 'KODE TIKET RESERVASI'
            }</div>
            <div style="font-size: 22px; font-weight: 800; color: #3D322C; letter-spacing: 1px; margin-top: 4px;">${booking.bookingCode}</div>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px; background-color: #FFFFFF; border: 1px solid #EAE0D6; border-radius: 8px;">
            <tr style="border-bottom: 1px solid #EAE0D6;">
              <td style="padding: 10px 12px; color: #6B5E56; width: 40%;">${isEn ? 'Pet Patient' : 'Nama Pasien Pet'}</td>
              <td style="padding: 10px 12px; font-weight: 600; color: #3D322C;">${booking.pet.name} (${booking.pet.species}, ${booking.pet.ageYears})</td>
            </tr>
            <tr style="border-bottom: 1px solid #EAE0D6;">
              <td style="padding: 10px 12px; color: #6B5E56;">${isEn ? 'Service' : 'Layanan'}</td>
              <td style="padding: 10px 12px; font-weight: 600; color: #3D322C;">${booking.serviceCategory}</td>
            </tr>
            <tr style="border-bottom: 1px solid #EAE0D6;">
              <td style="padding: 10px 12px; color: #6B5E56;">${isEn ? 'Urgency Level' : 'Tingkat Urgensi'}</td>
              <td style="padding: 10px 12px; font-weight: 600; color: ${booking.urgencyLevel === 'EMERGENCY' ? '#88342E' : '#3D322C'};">
                ${booking.urgencyLevel}
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #EAE0D6;">
              <td style="padding: 10px 12px; color: #6B5E56;">${isEn ? 'Preferred Date' : 'Jadwal Tanggal'}</td>
              <td style="padding: 10px 12px; font-weight: 600; color: #3D322C;">${booking.appointmentDate}</td>
            </tr>
            <tr style="border-bottom: 1px solid #EAE0D6;">
              <td style="padding: 10px 12px; color: #6B5E56;">${isEn ? 'Time Slot' : 'Waktu Kunjungan'}</td>
              <td style="padding: 10px 12px; font-weight: 600; color: #3D322C;">${booking.timeSlot}</td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; color: #6B5E56;">${isEn ? 'Preferred Vet' : 'Dokter Pilihan'}</td>
              <td style="padding: 10px 12px; font-weight: 600; color: #3D322C;">${booking.preferredDoctor}</td>
            </tr>
          </table>

          <div style="background-color: #F6E5DA; border: 1px solid #D8C7B8; border-radius: 8px; padding: 14px; margin: 24px 0; font-size: 13px; color: #7E432B;">
            <strong>${isEn ? 'Next Step:' : 'Langkah Selanjutnya:'}</strong> ${
              isEn
                ? `Our front-desk team will contact you via WhatsApp at <strong>${booking.owner.phoneWhatsApp}</strong> to confirm your slot and pre-visit instructions.`
                : `Tim front-desk AlfaCare akan menghubungi Anda melalui WhatsApp di nomor <strong>${booking.owner.phoneWhatsApp}</strong> untuk verifikasi kedatangan dan arahan pra-tindakan.`
            }
          </div>

          <p style="font-size: 12px; color: #6B5E56; text-align: center; margin-top: 32px; border-top: 1px solid #EAE0D6; padding-top: 16px;">
            AlfaCare Animal Clinic Jakarta &bull; Jl. Senopati Raya No. 88, Kebayoran Baru, ${
              isEn ? 'South Jakarta' : 'Jakarta Selatan'
            } 12190 &bull; Hotline: +62 21 5555 0199
          </p>
        </div>
      `,
    });

    if (clinicEmail && clinicEmail !== booking.owner.email) {
      await resend.emails.send({
        from: 'AlfaCare System <sistem@alfacare.co.id>',
        to: [clinicEmail],
        subject: `[LEAD BARU] Reservasi ${booking.bookingCode} - ${booking.pet.name} (${booking.urgencyLevel})`,
        text: `Lead baru masuk:\nKode: ${booking.bookingCode}\nOwner: ${booking.owner.fullName} (${booking.owner.phoneWhatsApp})\nPet: ${booking.pet.name} (${booking.pet.species})\nLayanan: ${booking.serviceCategory}\nJadwal: ${booking.appointmentDate} ${booking.timeSlot}\nCatatan: ${booking.symptomsNotes || '-'}`,
      });
    }

    return { success: true, ownerEmailResult };
  } catch (error) {
    console.error('[Email Notifier] Failed to send email via Resend:', error);
    return { success: false, error };
  }
}
