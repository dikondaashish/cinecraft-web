"use client";

import type { FormEvent } from "react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const labels: [string, string][] = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["service", "Shoot"],
  ["date", "Date"],
  ["venue", "Venue"],
  ["note", "Note"],
];

/**
 * The booking form (the kit's booking-form recipe), sent to the studio's WhatsApp. The kit checks
 * it on submit and shows each error under its field (system.js forms()); once every field is good,
 * this opens WhatsApp to the studio's number with the request written out, and the visitor taps
 * Send there. A copy also goes to /api/enquiry, which emails it or posts it to a sheet when the
 * owner has set that up (see README); without JavaScript the form posts there instead.
 */
export default function BookingForm({ preset }: { preset?: string }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    // the kit's own check ran first and stopped the send if a field is wrong
    if (e.defaultPrevented || !form.checkValidity() || !site.whatsapp) return;
    e.preventDefault();
    const data = new FormData(form);
    const lines = labels
      .map(([k, label]) => [label, String(data.get(k) || "").trim()])
      .filter(([, v]) => v)
      .map(([label, v]) => `${label}: ${v}`);
    const text = ["Hi Cinecraft Media, I'd like to book a shoot.", "", ...lines].join("\n");
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    try {
      navigator.sendBeacon?.("/api/enquiry", data);
    } catch {}
    const win = window.open(url, "_blank", "noopener");
    if (!win) window.location.href = url;
    const status = form.querySelector("[data-form-status]");
    if (status) status.textContent = "WhatsApp is opening with your request written out. Tap Send there and we will reply with the date and a price.";
  };
  return (
    <form className="form" action="/api/enquiry" method="post" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required maxLength={80} aria-describedby="f-name-err" />
        <p className="field__error" id="f-name-err" hidden>Write the name we should ask for.</p>
      </div>
      <div className="field">
        <label htmlFor="f-phone">Phone or WhatsApp</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern="[0-9+ ]{10,16}" aria-describedby="f-phone-err" />
        <p className="field__error" id="f-phone-err" hidden>Write a 10-digit mobile number, like 98765 43210.</p>
      </div>
      <div className="field">
        <label htmlFor="f-service">What to shoot</label>
        <select id="f-service" name="service" required defaultValue={preset || ""} aria-describedby="f-service-err">
          <option value="" disabled>Choose one</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>{s.name}</option>
          ))}
          <option value="Something else">Something else</option>
        </select>
        <p className="field__error" id="f-service-err" hidden>Choose what you want shot.</p>
      </div>
      <div className="field">
        <label htmlFor="f-date">Date of the shoot</label>
        <input id="f-date" name="date" type="text" autoComplete="off" required maxLength={60} aria-describedby="f-date-err" />
        <p className="field__error" id="f-date-err" hidden>Write the day, or the month if it is not fixed.</p>
      </div>
      <div className="field field--full">
        <label htmlFor="f-venue">Venue or town</label>
        <input id="f-venue" name="venue" type="text" autoComplete="off" required maxLength={120} aria-describedby="f-venue-err" />
        <p className="field__error" id="f-venue-err" hidden>Write the venue, or the town if the venue is not booked.</p>
      </div>
      <div className="field field--full">
        <label htmlFor="f-note">Anything else</label>
        <textarea id="f-note" name="note" maxLength={1200} rows={2}></textarea>
      </div>
      <div className="btn-row">
        <button className="btn btn--primary btn--wa" type="submit">
          <img src="/assets/icons/whatsapp.svg" alt="" width="18" height="18" />
          Book on WhatsApp
        </button>
      </div>
      <p className="form__status" role="status" data-form-status></p>
    </form>
  );
}
