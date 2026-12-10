import Prose from "@/components/Prose";

export default function NotFound() {
  return (
    <Prose title="This page is not here">
      <p>The link may be old or mistyped. These pages are:</p>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/pricing">Pricing</a></li>
        <li><a href="/contact">Book a shoot</a></li>
      </ul>
    </Prose>
  );
}
