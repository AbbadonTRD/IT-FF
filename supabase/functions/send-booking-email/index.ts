
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Email sending utility
async function sendEmail(to: string, subject: string, htmlContent: string) {
  // This is a placeholder. In production, you'd use a service like Resend, SendGrid, etc.
  // For now, we'll log the email details
  console.log(`Email would be sent to: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`Content: ${htmlContent}`);

  // Return success for demo purposes
  return { success: true };
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      name,
      email,
      phone,
      appointment_date,
      time_slot,
      problem_type,
      service_type,
      location,
      details
    } = await req.json();

    // Prepare the admin notification email
    const adminEmailContent = `
      <h1>New Booking Request</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Date:</strong> ${appointment_date}</p>
      <p><strong>Time:</strong> ${time_slot}</p>
      <p><strong>Problem:</strong> ${problem_type}</p>
      <p><strong>Service Type:</strong> ${service_type}</p>
      <p><strong>Location:</strong> ${location || 'Remote'}</p>
      <p><strong>Details:</strong> ${details || 'No additional details provided'}</p>
    `;

    // Prepare the customer confirmation email
    const customerEmailContent = `
      <h1>Your Booking Confirmation</h1>
      <p>Dear ${name},</p>
      <p>Thank you for booking with us. Your appointment has been scheduled for:</p>
      <p><strong>Date:</strong> ${appointment_date}</p>
      <p><strong>Time:</strong> ${time_slot}</p>
      <p><strong>Problem:</strong> ${problem_type}</p>
      <p><strong>Service Type:</strong> ${service_type === 'onsite' ? 'On-site Support' : 'Remote Support'}</p>
      <p>We'll be in touch shortly to confirm your appointment.</p>
      <p>Best regards,<br>IT Support Team</p>
    `;

    // Send email to admin
    await sendEmail(
      "Carvalho06cc@gmail.com", 
      `New Booking: ${name} - ${appointment_date}`,
      adminEmailContent
    );

    // Send confirmation email to customer
    await sendEmail(
      email,
      "Your IT Support Booking Confirmation",
      customerEmailContent
    );

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
