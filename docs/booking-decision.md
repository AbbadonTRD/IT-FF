# Booking: decision note — drop Supabase, use meetergo

**Date:** 2026-06-28
**Decision:** Remove the custom Supabase-based booking system entirely and replace it
with an embedded meetergo scheduler.

## Background

The Booking page (`/booking`) was backed by a hand-rolled scheduler on Supabase:

- `src/integrations/supabase/*` — Supabase client + generated types
- `src/services/bookingService.ts` — `getAvailableSlots`, `createAppointment`, Swiss holidays
- `src/hooks/useAvailabilityData.ts` — polling hook for availability
- `src/components/BookingCalendar.tsx` + `src/components/booking/*` — the calendar/form UI
- `supabase/` — `config.toml` + edge functions `send-booking-email`, `decrement-slot`
- Tables: `appointments`, `available_slots`

## Why it was changed

1. **The backend was already dead.** The project host `bfggotgfoyezrgdcxgvh.supabase.co`
   no longer resolves (DNS NXDOMAIN — a deleted project, not a paused one). Every booking
   submission failed; availability silently returned empty. There was nothing to repair,
   only to rebuild from scratch.
2. **The custom system reinvented a solved problem, weakly.** Time slots were hardcoded to
   18:00/19:00, availability was hand-maintained as DB rows, the slot decrement was a
   non-transactional read-then-write (double-booking risk), and there was no calendar sync,
   reschedule, cancel, or reliable reminder email.
3. **Rebuilding meant ongoing ownership.** New project, schema, seed data, redeployed
   functions, an email provider, RLS policies, key rotation — then maintaining all of it.

## Why meetergo

- Purpose-built German/Swiss scheduling: DSGVO compliance, calendar sync, confirmation and
  reminder emails, reschedule/cancel — all handled.
- Frontend integration is a single embed (iframe / web component). Self-hosted instance or
  SaaS, the React side is identical.
- Lets us delete the entire custom data layer — far less code, no backend to keep alive.

## When Supabase would have made sense

Only if bookings had to live in our own database (e.g. feeding a CRM / custom workflows)
and we were willing to staff the maintenance. For a small IT-support booking page, neither
holds.

## What was removed

- `src/integrations/supabase/` (client + types)
- `src/services/bookingService.ts`
- `src/hooks/useAvailabilityData.ts`
- `src/components/BookingCalendar.tsx`
- `src/components/booking/` (CalendarSection, ContactForm, DateSelector, ProblemTypeSelector,
  RemoteSupportOptions, ServiceTypeSelection, TimeSlotSelector)
- `supabase/` (config + edge functions)
- `@supabase/supabase-js` dependency

## What replaced it

- `src/components/MeetergoEmbed.tsx` — the meetergo scheduler embed, rendered on `/booking`.

## TODO before go-live

- Set the real booking URL in `MeetergoEmbed.tsx` (`MEETERGO_BOOKING_URL`).
- Confirm the meetergo hosting (self-hosted instance vs. SaaS) and that the URL points at it.
