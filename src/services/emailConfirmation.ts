// src/services/emailService.ts
import type { AppointmentData } from "@/services/bookingService"
import { format } from "date-fns"
import { de } from "date-fns/locale"

interface EmailData {
  to: string
  name: string
  appointmentDate: string
  timeSlot: string
  problemType: string
  serviceType: string
  location: string
  details?: string
}

export async function sendConfirmationEmail(appointmentData: AppointmentData, date: Date): Promise<boolean> {
  try {
    const formattedDate = format(date, "dd. MMMM yyyy", { locale: de })

    const emailData: EmailData = {
      to: appointmentData.email,
      name: appointmentData.name,
      appointmentDate: formattedDate,
      timeSlot: appointmentData.time_slot,
      problemType: appointmentData.problem_type,
      serviceType: appointmentData.service_type === "remote" ? "Remote-Support" : "Vor-Ort-Service",
      location: appointmentData.location,
      details: appointmentData.details,
    }

    // Make a request to your backend API
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/send-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailData),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Email sending failed:", errorData)
      return false
    }

    return true
  } catch (error) {
    console.error("Error sending confirmation email:", error)
    return false
  }
}
