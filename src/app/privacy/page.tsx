import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { site, fullAddress } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy | Cinecraft Media",
  description: "What Cinecraft Media does with the details you send through the booking form.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <Prose title="Privacy">
      <p>This page explains what happens to the details you send us through this website.</p>
      <h2>What we collect</h2>
      <p>When you send the booking form we receive your name, phone number, the service, the date, the venue and anything you write in the last box. We use them only to reply to you and to prepare your quote.</p>
      <h2>Where it goes</h2>
      <p>The form opens WhatsApp with your details written out, and they reach us when you tap Send. A copy may also come to our email. We do not sell or share your details with anyone else, and we do not add you to a mailing list.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiries only as long as we need them to reply and to keep a record of your booking. Ask us and we delete yours.</p>
      <h2>Cookies</h2>
      <p>This website sets no advertising or tracking cookies.</p>
      <h2>Photographs of you</h2>
      <p>We only publish photographs or films from your shoot on our website or social media with your permission. Ask us and we take any down.</p>
      <h2>Contact</h2>
      <p>{site.name}, {fullAddress}.</p>
    </Prose>
  );
}
