import { Star } from "lucide-react";
import testimonialImage from "../assets/Frame 75.png";

function Testimonials() {
  return (
    <section className="rounded-t-[30px] bg-[#222222] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-[7%]">
      <div className="mx-auto max-w-[1150px]">

        {/* Heading and Rating */}
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFCB22]">
              TESTIMONIALS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Trusted by
              <br />
              <span className="text-[#FFCB22]">
                Study Abroad Agencies
              </span>
            </h2>

            <p className="mt-3 max-w-[420px] text-xs leading-6 text-white/55 sm:text-sm">
              See how our platform helps agencies simplify their daily work
              and manage student journeys more efficiently.
            </p>
          </div>

          {/* Overall Rating */}
          <div className="sm:text-right">
            <p className="text-3xl font-extrabold text-[#FFCB22]">
              4.8 <span className="text-base text-white">/ 5</span>
            </p>

            <div className="mt-2 flex gap-1 text-[#FFCB22] sm:justify-end">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={16}
                  fill="currentColor"
                />
              ))}
            </div>

            <p className="mt-2 text-[10px] text-white/45">
              Customer satisfaction
            </p>
          </div>
        </div>

        {/* Customer Reviews Image */}
        <div className="mt-12 flex justify-center">
          <img
            src={testimonialImage}
            alt="Customer reviews"
            className="h-auto w-full max-w-[1000px] object-contain"
          />
        </div>

      </div>
    </section>
  );
}

export default Testimonials;