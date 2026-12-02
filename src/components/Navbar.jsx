import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#steps" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="relative z-50 border-b border-white/10">
      <div className="mx-auto flex h-[75px] max-w-[1250px] items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-extrabold tracking-tight text-white sm:text-2xl"
        >
          Study<span className="text-[#FFCB22]">Abroad.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex lg:gap-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-xs font-medium text-white/80 transition duration-300 hover:text-[#FFCB22]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-[#FFCB22] px-5 py-3 text-xs font-bold text-[#222222] transition duration-300 hover:-translate-y-1 hover:bg-white sm:inline-flex"
        >
          Book a Free Demo
          <ArrowUpRight size={15} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="absolute left-4 right-4 top-[75px] flex flex-col gap-5 rounded-xl border border-white/10 bg-[#1939C5] p-6 shadow-2xl md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-white transition hover:text-[#FFCB22]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full bg-[#FFCB22] px-4 py-3 text-sm font-bold text-black transition hover:bg-white"
          >
            Book a Free Demo
            <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}

export default Navbar;