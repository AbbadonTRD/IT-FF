// supabase/functions/send-booking-email/index.ts
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { Resend } from 'npm:resend';

serve(async (req) => {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      location,
      details,
      appointment_date,
      time_slot,
      problem_type,
      service_type
    } = body;

    const resend = new Resend(Deno.env.get('RESEND_API_KEY'));

    const { error } = await resend.emails.send({
      from: 'Your Company <you@yourdomain.com>',
      to: email,
      subject: 'Buchungsbestätigung',
      html: `
        <h1>Hallo ${name},</h1>
        <p>Vielen Dank für Ihre Buchung.</p>
        <p><strong>Details:</strong></p>
        <ul>
          <li><strong>Datum:</strong> ${appointment_date}</li>
          <li><strong>Uhrzeit:</strong> ${time_slot}</li>
          <li><strong>Problem:</strong> ${problem_type}</li>
          <li><strong>Service:</strong> ${service_type}</li>
          <li><strong>Ort:</strong> ${location}</li>
          <li><strong>Telefon:</strong> ${phone}</li>
        </ul>
        <p>${details}</p>
        <p>Wir kontaktieren Sie in Kürze.</p>
      `,
    });

    if (error) {
      console.error(error);
      return new Response(JSON.stringify({ success: false, error }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }));
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ success: false, error: err.message }), { status: 500 });
  }
});
