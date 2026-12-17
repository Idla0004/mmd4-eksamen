/* AI HJALP MED DETTE */
/* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 10/12/2026] */

require("dotenv").config({ path: ".env.local" });
const { google } = require("googleapis");

async function main() {
  if (
    !process.env.GOOGLE_CLIENT_EMAIL ||
    !process.env.GOOGLE_PRIVATE_KEY
  ) {
    console.error(
      "❌ GOOGLE_CLIENT_EMAIL eller GOOGLE_PRIVATE_KEY mangler i .env.local",
    );
    process.exit(1);
  }
  if (!process.env.GOOGLE_CALENDAR_ID) {
    console.error(
      "❌ GOOGLE_CALENDAR_ID mangler i .env.local",
    );
    process.exit(1);
  }
  console.log("✅ Miljøvariabler fundet");

  const {
    createPrivateKey,
  } = require("node:crypto");

  const key =
    process.env.GOOGLE_PRIVATE_KEY?.replace(
      /\\n/g,
      "\n",
    ).trim();

  console.log({
    hasBeginMarker: key.startsWith(
      "-----BEGIN PRIVATE KEY-----",
    ),
    hasEndMarker: key.endsWith(
      "-----END PRIVATE KEY-----",
    ),
    lineCount: key.split("\n").length,
    stillHasLiteralSlashN: key.includes("\\n"),
  });

  createPrivateKey(key);
  console.log("Private key format is valid");

  // 2. Opret klienten (husk at erstatte \n i private key'en)
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_CLIENT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY.replace(
      /\\n/g,
      "\n",
    ),
    scopes: [
      "https://www.googleapis.com/auth/calendar",
    ],
  });
  const cal = google.calendar({
    version: "v3",
    auth,
  });

  // 3. List events
  const timeMin = new Date(
    Date.now() - 7 * 24 * 60 * 60 * 1000,
  ).toISOString(); // 7 dage tilbage
  const timeMax = new Date(
    Date.now() + 30 * 24 * 60 * 60 * 1000,
  ).toISOString(); // 30 dage frem

  try {
    const { data } = await cal.events.list({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      timeMin,
      timeMax,
      singleEvents: true,
      orderBy: "startTime",
      maxResults: 25,
    });

    const items = data.items ?? [];
    console.log(
      `Forbindelse virker! Fandt ${items.length} events:\n`,
    );
    for (const e of items) {
      console.log(
        `${e.summary ?? "(uden titel)"} — ${e.start?.dateTime ?? e.start?.date}`,
      );
    }

    // 4. Bonus: skriv en test-event for at bekræfte skriverettigheder
    const test = await cal.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      requestBody: {
        summary: "TEST - kan slettes",
        description:
          "Test af booking-systemets adgang",
        start: {
          dateTime: new Date(
            Date.now() + 24 * 60 * 60 * 1000,
          ).toISOString(),
          timeZone: "Europe/Copenhagen",
        },
        end: {
          dateTime: new Date(
            Date.now() +
              24 * 60 * 60 * 1000 +
              15 * 60000,
          ).toISOString(),
          timeZone: "Europe/Copenhagen",
        },
      },
    });
    console.log(
      `\n✅ Test-event oprettet: ${test.data.htmlLink}`,
    );
  } catch (err) {
    console.error(
      "❌ Fejl:",
      err.code,
      err.message,
    );
    if (err.code === 404) {
      console.error(
        "👉 Kalenderen er sandsynligvis IKKE delt med service accounten.",
      );
      console.error(
        "   Gå til Google Calendar → Indstillinger → Del med specifikke personer",
      );
      console.error(
        `   og tilføj: ${process.env.GOOGLE_CLIENT_EMAIL}`,
      );
    }
    if (err.code === 401 || err.code === 403) {
      console.error(
        "👉 Tjek at Google Calendar API er aktiveret i dit Cloud-projekt,",
      );
      console.error(
        "   og at private key'en er korrekt kopieret (med \\n intakt).",
      );
    }
    process.exit(1);
  }
}

main();
