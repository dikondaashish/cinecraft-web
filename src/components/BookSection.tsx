import type { PhotoId } from "@/lib/photos";
import BookingForm from "./BookingForm";
import Img from "./Img";

/** The booking split: heading and form on the left, a photograph on the split line. */
export default function BookSection({ photo, alt }: { photo: PhotoId; alt: string }) {
  return (
    <section className="section" id="book" style={{ ["--hm" as string]: 2 }} aria-labelledby="book-h">
      <div className="wrap grid grid--top">
        <div className="span-6 stack-4">
          <h2 id="book-h">Book a shoot</h2>
          <p className="t-lead">
            Tell us what, when and where. WhatsApp opens with your request written out; tap Send and we reply with the date and a price.
          </p>
          <div className="book__card">
            <BookingForm />
          </div>
        </div>
        <div className="frame frame--photo frame--fill book__photo span-6 start-7">
          <Img id={photo} alt={alt} sizes="(min-width: 1440px) 628px, (min-width: 1024px) 44vw, calc(100vw - 48px)" className="frame__img" />
        </div>
      </div>
    </section>
  );
}
