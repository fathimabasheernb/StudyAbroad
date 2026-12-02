import { ArrowUpRight } from "lucide-react";
import graduate from "../assets/Global Study Adventure Collage 1.png";

function CTASection() {
  return (
    <section
      id="contact"
      className="relative z-20 -mb-16 bg-[#FCFBF9] px-5 pb-0 pt-12 sm:px-8 lg:px-[7%] lg:pt-16"
    >
      <div className="relative mx-auto flex min-h-[300px] max-w-[1150px] items-center overflow-hidden rounded-2xl bg-[#2045E8] px-7 py-10 text-white sm:px-12 lg:min-h-[340px] lg:px-16">

        {/* Background Decoration */}
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10 sm:h-64 sm:w-64" />

        <div className="absolute -bottom-28 right-[15%] h-64 w-64 rounded-full bg-white/5" />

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

        {/* Global Study Adventure Collage */}
        <div className="absolute bottom-0 right-0 hidden h-full w-[50%] items-end justify-center sm:flex">
          <img
            src={graduate}
            alt="Global study abroad adventure"
            className="relative z-10 h-full w-full object-contain object-bottom"
          />
        </div>

      </div>
    </section>
  );
}

export default CTASection;