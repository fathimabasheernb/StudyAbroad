import { Mail, Phone, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="relative z-0 bg-[#202020] px-5 pb-10 pt-28 text-white sm:px-8 sm:pt-32 lg:px-[7%] lg:pb-12 lg:pt-36">

      <div className="mx-auto max-w-[1150px]">

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr] lg:gap-14">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight"
            >
              Study<span className="text-[#FFCB22]">Abroad.</span>
            </a>

            <p className="mt-5 max-w-[260px] text-xs leading-7 text-white/50">
              A smarter way to manage your study abroad agency and student
              journeys. Simplify your work and grow your business with confidence.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#FFCB22] transition-all duration-300 hover:gap-3"
            >
              Get Started <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold">Quick Links</h3>

            <div className="mt-6 flex flex-col gap-5 text-xs text-white/50">
              <a href="#home" className="transition hover:text-[#FFCB22]">
                Home
              </a>
              <a href="#features" className="transition hover:text-[#FFCB22]">
                Features
              </a>
              <a href="#steps" className="transition hover:text-[#FFCB22]">
                How It Works
              </a>
              <a href="#contact" className="transition hover:text-[#FFCB22]">
                Contact
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-bold">Our Platform</h3>

            <div className="mt-6 flex flex-col gap-5 text-xs text-white/50">
              <a href="#features" className="transition hover:text-[#FFCB22]">
                Student Management
              </a>
              <a href="#features" className="transition hover:text-[#FFCB22]">
                Application Tracking
              </a>
              <a href="#features" className="transition hover:text-[#FFCB22]">
                University Management
              </a>
              <a href="#features" className="transition hover:text-[#FFCB22]">
                Reports & Insights
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold">Contact Us</h3>

            <div className="mt-6 flex flex-col gap-5 text-xs text-white/50">

              <a
                href="mailto:hello@example.com"
                className="flex items-center gap-3 transition hover:text-[#FFCB22]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFCB22]">
                  <Mail size={16} />
                </span>
                hello@example.com
              </a>

              <a
                href="tel:+910000000000"
                className="flex items-center gap-3 transition hover:text-[#FFCB22]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFCB22]">
                  <Phone size={16} />
                </span>
                +91 00000 00000
              </a>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-[10px] text-white/40 sm:flex-row sm:items-center">

          <p>© 2026 StudyAbroad. All rights reserved.</p>

          <p>Designed for smarter agency management.</p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;