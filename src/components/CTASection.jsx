import { ArrowUpRight } from "lucide-react";
import graduate from "../assets/Global Study Adventure Collage 1.png";
import arrow from "../assets/arrow 2.png";
import cap from "../assets/education cap 1.png";
import ellipse from "../assets/Ellipse 11.png";

function CTASection() {
  return (
    <section
  id="contact"
  className="relative z-20 -mb-[150px] bg-white px-5 pb-0 pt-16 sm:px-8 lg:px-[7%] lg:pt-20"
>
  <div className="relative z-10 mx-auto flex min-h-[340px] max-w-[1260px] items-center overflow-visible rounded-2xl bg-[#2045E8] px-7 py-10 text-white sm:px-12 lg:min-h-[380px] lg:px-16">
        {/* Background Decoration */}
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10 sm:h-64 sm:w-64" />

        {/* Graduation Cap */}
        <img
          src={cap}
          alt=""
          className="absolute -left-12 -top-24 z-30 w-[145px] rotate-[-19deg] sm:-left-20 sm:-top-28 sm:w-[190px] lg:-left-24 lg:-top-32 lg:w-[235px]"
        />

        {/* Content */}
        <div className="relative z-20 max-w-[480px]">

          <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#FFCB22]">
            Your Next Chapter Starts Here
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] sm:text-4xl lg:text-[48px]">
            Ready to
            <br />
            <span className="text-[#FFCB22]">Grow Smarter?</span>
          </h2>

          <p className="mt-4 max-w-[370px] text-xs leading-6 text-white/75 sm:text-sm">
            Simplify your agency management and take your study abroad
            operations to the next level with one powerful platform.
          </p>

          <a
            href="mailto:hello@example.com"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#FFCB22] px-6 py-3 text-xs font-bold text-[#202020] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
          >
            Book a Free Demo
            <ArrowUpRight size={16} />
          </a>
        </div>

{/* Illustration Area */}
<div className="absolute bottom-0 right-0 hidden h-full w-[58%] sm:block">

  {/* Half Circle Background */}
  <img
    src={ellipse}
    alt=""
    className="absolute bottom-[-.5px] right-[-.1px] z-0 w-[652px] max-w-none"
  />

  {/* Arrow - Starting Near Graduate's Head */}
  <img
    src={arrow}
    alt=""
    className="absolute right-[.2%] top-[10%] z-10 w-[230px] object-contain lg:w-[275px]"
  />

  {/* Graduate Collage */}
  <img
    src={graduate}
    alt="Global study abroad adventure"
    className="absolute bottom-0 right-0 z-20 h-full w-full object-contain object-bottom"
  />

        </div>

      </div>
    </section>
  );
}

export default CTASection;