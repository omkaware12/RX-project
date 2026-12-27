
import { memo, useEffect, useState } from "react";
import {
  HeartPulse,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#jobs", label: "Find Jobs" },
  { href: "#employers", label: "For Employers" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    initial: "IG",
    color: "hover:bg-pink-50 hover:text-pink-600",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    initial: "in",
    color: "hover:bg-blue-50 hover:text-blue-700",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    initial: "f",
    color: "hover:bg-blue-50 hover:text-blue-600",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    initial: "YT",
    color: "hover:bg-red-50 hover:text-red-600",
  },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setSocialOpen(false);
  };

  return (
    <header
      className={`
        fixed left-1/2 top-3 z-[1000]
        w-[calc(100%-24px)] max-w-[1380px]
        -translate-x-1/2
        rounded-2xl border
        transition-all duration-300 ease-in-out
        ${
          scrolled
            ? "border-slate-200/80 bg-white/95 shadow-[0_10px_35px_rgba(18,59,85,0.12)] backdrop-blur-xl"
            : "border-white/60 bg-white/90 shadow-[0_6px_25px_rgba(18,59,85,0.07)] backdrop-blur-lg"
        }
      `}
    >
      <div className="flex min-h-[68px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenus}
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="RxTalent Management home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/20 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <HeartPulse size={25} strokeWidth={2.2} />
          </span>

          <span className="flex flex-col leading-tight">
            <span className="text-[19px] font-extrabold tracking-tight text-primary sm:text-[21px]">
              RxTalent
            </span>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[2.1px] text-secondary sm:text-[10px]">
              Management
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap py-2 text-[13px] font-semibold text-slate-600 transition-colors duration-200 hover:text-secondary xl:text-sm"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-secondary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* Social Media Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setSocialOpen(true)}
            onMouseLeave={() => setSocialOpen(false)}
          >
            <button
              type="button"
              onClick={() => setSocialOpen((prev) => !prev)}
              aria-expanded={socialOpen}
              aria-haspopup="true"
              className="flex items-center gap-1.5 whitespace-nowrap py-2 text-[13px] font-semibold text-slate-600 transition-colors hover:text-secondary xl:text-sm"
            >
              Connect
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  socialOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {socialOpen && (
              <div className="absolute right-0 top-full w-56 pt-3">
                <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-[0_15px_45px_rgba(18,59,85,0.16)]">
                  <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
                    Follow RxTalent
                  </p>

                  {SOCIAL_LINKS.map((social) => {
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors ${social.color}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-5 w-5 items-center justify-center text-[10px] font-bold">
                            {social.initial}
                          </span>
                          {social.name}
                        </span>
                        <ArrowUpRight size={14} className="opacity-50" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Sign In */}
        <div className="hidden shrink-0 items-center md:flex">
          <a
            href="/signin"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lg"
          >
            Sign In
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-primary transition-colors hover:bg-mint md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-100 px-4 pb-4 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-mint hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Social Links */}
          <div className="mt-3 border-t border-slate-100 pt-4">
            <p className="mb-3 px-1 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
              Connect with us
            </p>

            <div className="grid grid-cols-4 gap-2">
              {SOCIAL_LINKS.map((social) => {
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-100 py-3 text-slate-600 transition-colors ${social.color}`}
                  >
                    <span className="flex h-[19px] items-center text-xs font-bold">
                      {social.initial}
                    </span>
                    <span className="text-[10px] font-semibold">
                      {social.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mobile Sign In */}
          <a
            href="/signin"
            onClick={closeMenus}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Sign In
            <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}

export default memo(Navbar);
