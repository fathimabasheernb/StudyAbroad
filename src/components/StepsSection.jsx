import {
  ArrowUpRight,
} from "lucide-react";

import businessIcon1 from "../assets/Business Growth Icon Set 1.png";
import businessIcon2 from "../assets/Business Growth Icon Set 2.png";
import businessIcon3 from "../assets/Business Growth Icon Set 2(1).png";
import businessIcon4 from "../assets/Business Growth Icon Set 2(2).png";
import decorativeArrow from "../assets/sdfw 1.png";

function StepsSection() {
  const steps = [
    {
      number: "01",
      title: "Set Up Your Agency",
      description:
        "Create your agency account and set up your team.",
      image: businessIcon1,
    },
    {
      number: "02",
      title: "Add Students",
      description:
        "Create student profiles and manage their inquiries.",
      image: businessIcon2,
    },
    {
      number: "03",
      title: "Manage Applications",
      description:
        "Track applications, documents and admission progress.",
      image: businessIcon3,
    },
    {
      number: "04",
      title: "Get Results",
      description:
        "Manage enrolments and grow your agency.",
      image: businessIcon4,
    },
  ];

  return (
    <section
      id="steps"
      className="relative bg-white px-5 pb-8 pt-10 sm:px-8 lg:px-[7%] lg:pt-12"
    >
      <div className="relative mx-auto min-h-[430px] max-w-[1150px]">

        {/* DARK BACKGROUND PANEL */}
        <div className="absolute inset-x-0 top-0 h-[300px] rounded-[24px] border-2 border-[#32B5F0] bg-[#222222] sm:h-[300px]" />

        {/* HEADER */}
        <div className="relative z-10 flex flex-col justify-between gap-6 px-6 pt-9 sm:px-10 md:flex-row md:items-start lg:px-16 lg:pt-10">

          {/* Heading */}
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#FFCB22]">
              How It Works
            </p>

            <h2 className="mt-2 text-3xl font-extrabold leading-[1.08] text-white sm:text-4xl">
              Get Started in
              <br />
              4 Simple Steps
            </h2>
          </div>

          {/* Description and Button */}
          <div className="max-w-[350px] md:pt-1">
            <p className="text-xs leading-6 text-white/55 sm:text-sm">
              Simplify your workflow with an easy step-by-step process,
              from agency setup to successful results.
            </p>

            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2045E8] px-5 py-2.5 text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#3158F5]"
            >
              Book a Free Demo
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* DOTTED CIRCULAR PATHS */}
        <div className="pointer-events-none absolute left-[12%] top-[125px] hidden h-[190px] w-[190px] rounded-full border border-dashed border-white/25 lg:block" />

        <div className="pointer-events-none absolute left-[52%] top-[125px] hidden h-[190px] w-[190px] rounded-full border border-dashed border-white/25 lg:block" />

        {/* STEP CARDS */}
        <div className="relative z-10 mx-auto mt-9 grid max-w-[1050px] grid-cols-1 gap-5 px-6 sm:grid-cols-2 lg:absolute lg:left-1/2 lg:top-[145px] lg:mt-0 lg:w-[92%] lg:-translate-x-1/2 lg:grid-cols-4 lg:gap-5 lg:px-0">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`flex min-h-[190px] flex-col items-center justify-center rounded-[10px] bg-[#FFB91E] px-5 py-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-2 ${
                index % 2 === 1 ? "lg:mt-10" : "lg:mt-0"
              }`}
            >

              {/* Illustration */}
              <img
                src={step.image}
                alt=""
                className="mb-3 h-[100px] w-[122px] object-contain"
              />

              {/* Title */}
              <h3 className="text-sm font-extrabold text-[#252525]">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-2 max-w-[200px] text-[11px] leading-[1.5] text-[#55401B]">
                {step.description}
              </p>

            </div>
          ))}
        </div>

        {/* DECORATIVE BLUE ARROW */}
        <img
          src={decorativeArrow}
          alt=""
          className="absolute bottom-0 left-5 z-20 w-[145px] object-contain sm:left-10 sm:w-[155px] lg:left-[-35px] lg:w-[160px]"
        />

      </div>
    </section>
  );
}

export default StepsSection;