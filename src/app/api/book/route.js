/* AI HJALP MED DETTE */
/* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 10/12/2026] */

import { NextResponse } from "next/server";
import { getCalendar } from "@/lib/calendar";

const SLOT_MINUTES = 60;
const TIMEZONE = "Europe/Copenhagen";

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Ugyldigt JSON" },
      { status: 400 },
    );
  }

  const { name, email, start } = body;
  if (!name || !email || !start) {
    return NextResponse.json(
      {
        error: "Mangler name, email eller start",
      },
      { status: 400 },
    );
  }

  const startAt = new Date(start);
  if (isNaN(startAt.getTime())) {
    return NextResponse.json(
      { error: "Ugyldig starttid" },
      { status: 400 },
    );
  }
  const endAt = new Date(
    startAt.getTime() + SLOT_MINUTES * 60000,
  );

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
        { error: "Tiden er ikke længere ledig" },
        { status: 409 },
      );
    }
  } catch (err) {
    console.error(
      "preflight fejl:",
      err.code,
      err.message,
    );
  }

  // Opret eventet
  try {
    const event = await cal.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      requestBody: {
        summary: `Booking: ${name}`,
        description: `Booked by ${name} (${email})`,
        start: {
          dateTime: startAt.toISOString(),
          timeZone: TIMEZONE,
        },
        end: {
          dateTime: endAt.toISOString(),
          timeZone: TIMEZONE,
        },
        attendees: [{ email }],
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
            "Tiden blev lige booket af en anden",
        },
        { status: 409 },
      );
    }
    console.error(
      "book fejl:",
      err.code,
      err.message,
    );
    return NextResponse.json(
      { error: "Kunne ikke oprette booking" },
      { status: 500 },
    );
  }
}
