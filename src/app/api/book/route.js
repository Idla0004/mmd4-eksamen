/* AI HJALP MED DETTE */
/* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 10/12/2026] */

import { NextResponse } from "next/server";
import { getCalendar } from "@/lib/calendar";

const SLOT_MINUTES = 45;
const TIMEZONE = "Europe/Copenhagen";

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const { firstName, lastName, email, start } =
    body;
  if (
    !firstName ||
    !lastName ||
    !email ||
    !start
  ) {
    return NextResponse.json(
      {
        error:
          "Missing first name, last name, email or start time",
      },
      { status: 400 },
    );
  }

  const startAt = new Date(start);
  if (isNaN(startAt.getTime())) {
    return NextResponse.json(
      { error: "Unavailable starttime" },
      { status: 400 },
    );
  }
  const endAt = new Date(
    startAt.getTime() + SLOT_MINUTES * 60000,
  );

  const bookingWeekday = new Date(
    `${startAt.toISOString().slice(0, 10)}T12:00:00Z`,
  ).getUTCDay();
  if (
    bookingWeekday === 0 ||
    bookingWeekday === 6
  ) {
    return NextResponse.json(
      {
        error:
          "I am not open for readings on Saturdays and Sundays",
      },
      { status: 400 },
    );
  }

  const cal = getCalendar();

  // Pre-flight: tjek konflikten lige igen, inden vi skriver
  try {
    const check = await cal.events.list({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      timeMin: startAt.toISOString(),
      timeMax: endAt.toISOString(),
      singleEvents: true,
    });
    const hasConflict = (
      check.data.items ?? []
    ).some(
      (e) =>
        startAt <
          new Date(
            e.end?.dateTime ?? e.end?.date,
          ) &&
        endAt >
          new Date(
            e.start?.dateTime ?? e.start?.date,
          ),
    );
    if (hasConflict) {
      return NextResponse.json(
        { error: "Time no longer available" },
        { status: 409 },
      );
    }
  } catch (err) {
    console.error(
      "preflight error:",
      err.code,
      err.message,
    );
  }

  // Opret eventet
  try {
    const event = await cal.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      requestBody: {
        summary: `Booking: ${firstName}`,
        description: `Booked by ${firstName} (${email})`,
        start: {
          dateTime: startAt.toISOString(),
          timeZone: TIMEZONE,
        },
        end: {
          dateTime: endAt.toISOString(),
          timeZone: TIMEZONE,
        },
        // attendees: [{ email }],
      },
    });
    return NextResponse.json({
      ok: true,
      link: event.data.htmlLink,
    });
  } catch (err) {
    if (err.code === 409) {
      return NextResponse.json(
        {
          error:
            "Time just got booked by someone else",
        },
        { status: 409 },
      );
    }
    console.error(
      "booking error:",
      err.code,
      err.message,
    );
    return NextResponse.json(
      { error: "Could not submit booking" },
      { status: 500 },
    );
  }
}
