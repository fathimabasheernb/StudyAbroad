import arrow from "../assets/arrow 1.png";
import whiteArrow from "../assets/arrow 1 1.png";
import cap from "../assets/education cap 1.png";
import airplane from "../assets/education cap 2.png";
import { ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[540px] items-center justify-center overflow-hidden px-5 py-20 text-center sm:min-h-[580px] lg:min-h-[620px]"
    >
      {/* Background Decorations */}
      <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3156EF]/40 blur-[100px] sm:h-[500px] sm:w-[500px]" />

      {/* Graduation Cap */}
      <img
        src={cap}
        alt=""
        aria-hidden="true"
        className="absolute left-[5%] top-[18%] z-10 w-14 object-contain sm:left-[10%] sm:top-[20%] sm:w-24 lg:left-[13%] lg:w-28"
      />

      {/* Airplane */}
      <img
        src={airplane}
        alt=""
        aria-hidden="true"
        className="absolute right-[5%] top-[38%] z-10 w-16 rotate-[-15deg] object-contain sm:right-[10%] sm:w-28 lg:right-[13%] lg:w-36"
      />

      {/* Yellow Arrow */}
      <img
        src={arrow}
        alt=""
        aria-hidden="true"
        className="absolute right-[5%] top-[7%] z-10 w-16 object-contain sm:right-[8%] sm:top-[8%] sm:w-28 lg:right-[12%] lg:w-32"
      />

      {/* White Arrow */}
      <img
        src={whiteArrow}
        alt=""
        aria-hidden="true"
        className="absolute bottom-[7%] left-[2%] z-10 w-20 object-contain sm:bottom-[8%] sm:left-[5%] sm:w-32 lg:left-[9%] lg:w-36"
      />

      {/* Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1000px]">

        <p className="mb-5 text-[9px] font-bold uppercase tracking-[3px] text-white/70 sm:text-xs">
          Study Abroad Agency Management Platform
        </p>

        <h1 className="text-[clamp(38px,6.5vw,78px)] font-black leading-[1.08] tracking-[-2px] text-white sm:tracking-[-3px]">
          Manage Smarter,
          <br />
          <span className="text-[#FFCB22]">Empower</span> Every Student
        </h1>

        <p className="mx-auto mt-6 max-w-[600px] text-xs leading-6 text-white/75 sm:text-sm sm:leading-7">
          Manage student inquiries, applications, university partnerships and
          your counselling team — all from one powerful platform.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#FFCB22] px-6 py-3 text-[10px] font-bold text-[#222222] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-white sm:text-xs"
          >
            Book a Free Demo
            <ArrowUpRight size={15} />
          </a>

          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-[10px] font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#2045E8] sm:text-xs"
          >
            Explore Features
            <ArrowUpRight size={15} />
          </a>

        </div>
      </div>
    </section>
  );
}

export default Hero;