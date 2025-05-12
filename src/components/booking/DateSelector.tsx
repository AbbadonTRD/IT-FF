"use client"

import type React from "react"
import { useEffect } from "react"
import { format, isToday, isSunday, addYears } from "date-fns"
import { de } from "date-fns/locale"
import { Calendar } from "@/components/ui/calendar"
import type { AvailableSlot } from "@/services/bookingService"

interface DateSelectorProps {
  date: Date | undefined
  onDateChange: (date: Date | undefined) => void
  availabilityData: AvailableSlot[]
  isLoading: boolean
}

const DateSelector: React.FC<DateSelectorProps> = ({ date, onDateChange, availabilityData, isLoading }) => {
  useEffect(() => {
    // Log to verify component mounts and props
    console.log("DateSelector rendered:", {
      availabilityDataLength: availabilityData.length,
      isLoading,
      selectedDate: date,
    })
  }, [availabilityData, isLoading, date])

  // Function to check if a day is fully booked
  const isFullyBooked = (date: Date): boolean => {
    const dateString = format(date, "yyyy-MM-dd")
    const slotData = availabilityData.find((slot) => slot.day === dateString)

    if (!slotData) return false

    return slotData.slots_18_00 <= 0 && slotData.slots_19_00 <= 0
  }

  // Calculate start date (today) and end date (2 years from now)
  const today = new Date()
  const twoYearsLater = addYears(today, 2)

  // Handle date selection
  const handleDateChange = (newDate: Date | undefined) => {
    console.log("Date selected in DateSelector:", newDate)
    onDateChange(newDate)
  }

  // Custom modifiers for the calendar
  const modifiers = {
    fullyBooked: (day: Date) => isFullyBooked(day),
    today: (day: Date) => isToday(day),
  }

  // Custom modifier styles
  const modifiersStyles = {
    fullyBooked: {
      backgroundColor: "rgb(254 202 202)", // bg-red-200
      color: "rgb(153 27 27)", // text-red-800
    },
    today: {
      border: "2px solid rgb(59 130 246)", // ring-2 ring-blue-500
      fontWeight: "bold",
    },
  }

  return (
    <div className="mb-6">
      <label className="block text-foreground font-medium mb-2">Datum wählen</label>

      <div className="calendar-container relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/40 rounded-md z-10">
            <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
        )}

        <div className="glassmorphism p-4 rounded-lg border border-blue-500/30 shadow-lg">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleDateChange}
            locale={de}
            disabled={(date) => {
              // Disable dates before today, after 2 years later, or Sundays
              return date < today || date > twoYearsLater || isSunday(date) || isFullyBooked(date)
            }}
            modifiers={modifiers}
            modifiersStyles={modifiersStyles}
            className="rounded-md w-full"
            showOutsideDays={true}
          />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-muted-foreground">
          <div className="flex items-center">
            <div className="h-3 w-3 rounded-full bg-red-200 dark:bg-red-800/30 mr-1.5"></div>
            <span>Ausgebucht</span>
          </div>
          <div className="flex items-center">
            <div className="h-3 w-3 rounded-full ring-2 ring-blue-500 mr-1.5"></div>
            <span>Heute</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DateSelector
