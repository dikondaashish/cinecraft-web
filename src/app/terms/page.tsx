import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { site, fullAddress } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms | Cinecraft Media",
  description: "The terms for booking a shoot with Cinecraft Media in Hanmakonda.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <Prose title="Terms">
      <p>These terms apply to bookings with {site.name}, {fullAddress}. Your written quote comes first wherever the two differ.</p>
      <h2>Prices</h2>
      <p>Prices on this website are starting prices in Indian rupees. GST is added to the invoice. Your quote lists the people, the hours, the deliverables and the total.</p>
      <h2>Booking and advance</h2>
      <p>A date is held once the advance on your quote is paid. The balance is due on delivery unless the quote says otherwise.</p>
      <h2>Changes and cancellation</h2>
      <p>Tell us as early as you can if a date or venue changes. We move the booking to a new date if we are free; the terms for cancelling are written on your quote.</p>
      <h2>Travel</h2>
      <p>There is no travel charge inside Hanmakonda, Warangal and Kazipet. Travel and stay further away are added to the quote.</p>
      <h2>Drone</h2>
      <p>Drone shots depend on the airspace rules and the venue&apos;s permission on the day. If we cannot fly, we tell you as soon as we know.</p>
      <h2>Your photographs and films</h2>
      <p>You may use the delivered photographs and films for personal use and, for business shoots, in your own marketing. We may show selected work only with your permission.</p>
    </Prose>
  );
}
