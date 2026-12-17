/* AI HJALP MED DETTE */
/* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 10/12/2026] */

import { NextResponse } from "next/server";
import { getCalendar } from "@/lib/calendar";

const OPEN_HOURS = { start: 8, end: 17 }; // faste åbningstider
const SLOT_MINUTES = 60;
const TIMEZONE = "Europe/Copenhagen";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date"); // fx "2026-12-15"
  if (!date) {
    return NextResponse.json(
      { error: "Missing date" },
      { status: 400 },
    );
  }

  const weekday = new Date(
    `${date}T12:00:00Z`,
  ).getUTCDay(); // 0=sø, 6=lø
  if (weekday === 0 || weekday === 6) {
    return NextResponse.json({ slots: [] });
  }

  const cal = getCalendar();
  const dayStart = new Date(
    `${date}T00:00:00+01:00`,
  );
  const dayEnd = new Date(
    `${date}T23:59:59+01:00`,
  );

  try {
    // 1. Hent alle events den dag (dine private aftale blokerer altså automatisk tider)
    const { data } = await cal.events.list({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      timeMin: dayStart.toISOString(),
      timeMax: dayEnd.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
    });

    const busy = (data.items ?? [])
      .filter((e) => e.start?.dateTime) // ignorer heldags-events, som fx ferie, hvis du vil
      .map((e) => ({
        start: new Date(e.start.dateTime),
        end: new Date(e.end.dateTime),
      }));

    // 2. Byg faste slots og frasortér dem der kolliderer
    const slots = [];
    for (
      let h = OPEN_HOURS.start;
      h < OPEN_HOURS.end;
      h++
    ) {
      const slotStart = new Date(
        `${date}T${String(h).padStart(2, "0")}:00:00+01:00`,
      );
      const slotEnd = new Date(
        slotStart.getTime() +
          SLOT_MINUTES * 60000,
      );

      if (slotStart < new Date()) continue; // fortid

      const conflict = busy.some(
        (b) =>
          slotStart < b.end && slotEnd > b.start,
      );
      if (!conflict)
        slots.push(slotStart.toISOString());
    }

    return NextResponse.json({ slots });
  } catch (err) {
    console.error(
      "availability error:",
      err.code,
      err.message,
    );
    return NextResponse.json(
      { error: "Could not get available times" },
      { status: 500 },
    );
  }
}
