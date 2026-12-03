import { ArrowUpRight, Mail, Phone } from "lucide-react";

import GooglePlay from "../assets/GooglePlay.png";
import AppStore from "../assets/AppStore.png";

function Footer() {
  return (
    <footer className="relative z-0 bg-[#202020] px-5 pb-8 pt-[225px] text-white sm:px-8 sm:pt-[235px] lg:px-[7%] lg:pb-10 lg:pt-[245px]">

      <div className="relative z-10 mx-auto max-w-[1260px]">

        {/* TOP SECTION */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-10 md:flex-row md:items-center">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-3xl font-extrabold tracking-tight"
            >
              StudyAbroad
            </a>

            <p className="mt-4 max-w-[500px] text-sm leading-7 text-white/50">
              Simplifying study abroad operations for agencies and
              counselling teams.
            </p>
          </div>

          {/* Partner and App Downloads */}
          <div className="flex flex-col gap-5 md:items-end">

            {/* Made by Lilac */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-white/40">Made by</span>

              <span className="text-3xl font-black tracking-tight text-white/50">
                ◢ Lilac
              </span>
            </div>

            {/* App Store Buttons */}
            <div className="flex items-center gap-3">

              <a href="#" aria-label="Google Play">
                <img
                  src={GooglePlay}
                  alt="Get it on Google Play"
                  className="h-10 w-auto object-contain transition hover:-translate-y-1"
                />
              </a>

              <a href="#" aria-label="App Store">
                <img
                  src={AppStore}
                  alt="Download on the App Store"
                  className="h-10 w-auto object-contain transition hover:-translate-y-1"
                />
              </a>

            </div>
          </div>

        </div>


        {/* BOTTOM INFORMATION SECTION */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr] lg:gap-16">

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold">Solutions</h3>

            <div className="mt-4 flex flex-col gap-3 text-xs text-white/45">
              <a href="#home" className="transition hover:text-[#FFCB22]">
                Home
              </a>

              <a href="#features" className="transition hover:text-[#FFCB22]">
                Features
              </a>

              <a href="#steps" className="transition hover:text-[#FFCB22]">
                How It Works
              </a>
            </div>
          </div>


          {/* Platform */}
          <div>
            <h3 className="text-sm font-semibold">Platform</h3>

            <div className="mt-4 flex flex-col gap-3 text-xs text-white/45">
              <a href="#features" className="transition hover:text-[#FFCB22]">
                About Us
              </a>

              <a href="#faq" className="transition hover:text-[#FFCB22]">
                FAQs
              </a>

              <a href="#contact" className="transition hover:text-[#FFCB22]">
                Contact Us
              </a>
            </div>
          </div>


          {/* Contact and Copyright */}
          <div className="flex flex-col gap-5 lg:items-end">

            <p className="text-right text-[11px] text-white/40">
              © 2026 StudyAbroad. All rights reserved.
              <span className="mx-2">|</span>
              <a href="#" className="hover:text-[#FFCB22]">
                Privacy Policy
              </a>
              <span className="mx-2">|</span>
              <a href="#" className="hover:text-[#FFCB22]">
                Terms & Conditions
              </a>
            </p>

            <div className="flex flex-wrap items-center gap-5">

              <a
                href="tel:+918360139952"
                className="flex items-center gap-3 text-sm transition hover:text-[#FFCB22]"
              >
                <Phone size={19} className="text-[#FFCB22]" />
                +91 83601 39952
              </a>

              <a
                href="mailto:info@lilacinfotech.com"
                className="flex items-center gap-3 text-sm transition hover:text-[#FFCB22]"
              >
                <Mail size={19} className="text-[#FFCB22]" />
                info@lilacinfotech.com
              </a>

            </div>

          </div>

        </div>

      </div>


      {/* LARGE OUTLINED BACKGROUND TEXT */}
      <div className="pointer-events-none relative mt-8 h-[110px] overflow-hidden sm:h-[150px] lg:h-[150px]">
        <p
          className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap text-[100px] font-black leading-none tracking-tight text-transparent sm:text-[150px] lg:text-[210px]"
          style={{
            WebkitTextStroke: "1px rgba(255, 203, 34, 0.22)",
          }}
        >
          STUDYABROAD
        </p>

      </div>

    </footer>
  );
}

export default Footer;