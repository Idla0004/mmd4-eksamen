/* AI HJALP MED DETTE */
/* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 10/12/2026] */

const { google } = require("googleapis");

function normalizeKey(raw) {
  if (!raw)
    throw new Error("GOOGLE_PRIVATE_KEY mangler");
  let key = raw.trim();

  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }

  return key
    .replace(/\\+n/g, "\n")
    .replace(/\r\n?/g, "\n")
    .trim();
}

let cachedCalendar = null;

export function getCalendar() {
  if (cachedCalendar) return cachedCalendar;

  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_CLIENT_EMAIL,
    key: normalizeKey(
      process.env.GOOGLE_PRIVATE_KEY,
    ),
    scopes: [
      "https://www.googleapis.com/auth/calendar",
    ],
  });

  cachedCalendar = google.calendar({
    version: "v3",
    auth,
  });
  return cachedCalendar;
}
