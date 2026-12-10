/* AI HJALP MED DETTE */
/* Reference: Deep AI, Inc, 2025. Deep AI (baseret på Claude Haiku 5.5) [Lokaliseret 08/12/2026] */
"use client";
import { useEffect, useState } from "react";
import { DayPicker } from "react-day-picker";
import { enGB } from "date-fns/locale";
import { format, startOfDay } from "date-fns";

function localDateString(date) {
  // Brug lokal kalenderdato — ikke toISOString(), som kan skifte dato
  // afhængigt af brugerens tidszone.
  const year = date.getFullYear();
  const month = String(
    date.getMonth() + 1,
  ).padStart(2, "0");
  const day = String(date.getDate()).padStart(
    2,
    "0",
  );
  return `${year}-${month}-${day}`;
}

function formatTime(isoString) {
  return new Intl.DateTimeFormat("da-DK", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Copenhagen",
  }).format(new Date(isoString));
}

export default function BookingCalendar() {
  const [selectedDate, setSelectedDate] =
    useState();
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] =
    useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loadingSlots, setLoadingSlots] =
    useState(false);
  const [submitting, setSubmitting] =
    useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!selectedDate) {
      setSlots([]);
      return;
    }

    const controller = new AbortController();

    async function loadSlots() {
      setLoadingSlots(true);
      setSelectedSlot("");
      setMessage("");

      try {
        const date =
          localDateString(selectedDate);
        const response = await fetch(
          `/api/availability?date=${encodeURIComponent(date)}`,
          { signal: controller.signal },
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error ||
              "Could not get available appointments.",
          );
        }

        setSlots(data.slots || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          setSlots([]);
          setMessage(
            error.message || "An error occured.",
          );
        }
      } finally {
        if (!controller.signal.aborted)
          setLoadingSlots(false);
      }
    }

    loadSlots();
    return () => controller.abort();
  }, [selectedDate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!selectedSlot) {
      setMessage("Pick an available time first.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          start: selectedSlot,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Tiden kan være booket siden listen blev hentet. Hent den igen.
        if (
          response.status === 409 &&
          selectedDate
        ) {
          const date =
            localDateString(selectedDate);
          const availabilityResponse =
            await fetch(
              `/api/availability?date=${encodeURIComponent(date)}`,
            );
          const availabilityData =
            await availabilityResponse.json();
          setSlots(availabilityData.slots || []);
          setSelectedSlot("");
        }

        throw new Error(
          data.error ||
            "The booking could not be completed.",
        );
      }

      setMessage(
        "Thank you! Your appointment have been booket. You will receive a confirmation",
      );
      setFirstName("");
      setLastName("");
      setEmail("");
      setSelectedSlot("");

      // Fjern den bookede tid fra visningen.
      setSlots((current) =>
        current.filter(
          (slot) => slot !== selectedSlot,
        ),
      );
    } catch (error) {
      setMessage(
        error.message || "An error occured.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="booking">
      <div className="booking-intro">
        <h1>Book an appointment</h1>
        <p>
          Pick a date and then an available
          appointment.
        </p>
      </div>

      <div className="booking-layout">
        <div className="booking-calendar">
          <h2>Pick a date</h2>
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              setSelectedDate(date);
              setSelectedSlot("");
              setMessage("");
            }}
            disabled={{
              before: startOfDay(new Date()),
            }}
            locale={enGB}
            weekStartsOn={1}
            aria-label="Pick a date"
          />
        </div>

        <div className="booking-details">
          <h2>
            {selectedDate
              ? `Available times · ${format(
                  selectedDate,
                  "d. MMMM yyyy",
                  {
                    locale: enGB,
                  },
                )}`
              : "Pick a date first"}
          </h2>

          {!selectedDate && (
            <p>
              Pick a date in the calendar to see
              available appointments.
            </p>
          )}

          {selectedDate && loadingSlots && (
            <p>
              Getting available appointments...
            </p>
          )}

          {selectedDate &&
            !loadingSlots &&
            slots.length === 0 && (
              <p>
                There are no available appointment
                times for this day.
              </p>
            )}

          {selectedDate &&
            !loadingSlots &&
            slots.length > 0 && (
              <div
                className="booking-slots"
                aria-label="Available times"
              >
                {slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`booking-slot ${
                      selectedSlot === slot
                        ? "is-selected"
                        : ""
                    }`}
                    aria-pressed={
                      selectedSlot === slot
                    }
                    onClick={() =>
                      setSelectedSlot(slot)
                    }
                  >
                    {formatTime(slot)}
                  </button>
                ))}
              </div>
            )}

          {selectedSlot && (
            <form
              className="booking-form"
              onSubmit={handleSubmit}
            >
              <h3>Your information</h3>

              <label>
                First Name
                <input
                  name="first name"
                  autoComplete="first name"
                  required
                  value={firstName}
                  onChange={(event) =>
                    setFirstName(
                      event.target.value,
                    )
                  }
                />
              </label>
              <label>
                Last name
                <input
                  name="last name"
                  autoComplete="last name"
                  required
                  value={lastName}
                  onChange={(event) =>
                    setLastName(
                      event.target.value,
                    )
                  }
                />
              </label>
              <label>
                E-mail
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Booking…"
                  : "Confirm booking"}
              </button>
            </form>
          )}

          {message && (
            <p
              className="booking-message"
              role="status"
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
