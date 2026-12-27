
import {
  HeartPulse,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-16 lg:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary">
                <HeartPulse size={25} />
              </div>

              <div>
                <h3 className="text-xl font-extrabold">RxTalent</h3>
                <p className="text-[10px] font-semibold uppercase tracking-[2px] text-teal-300">
                  Management
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
              Connecting healthcare professionals with meaningful
              opportunities and helping healthcare organizations
              find the talent they need.
            </p>

            <div className="mt-6 flex gap-3">
              <a href="#contact" aria-label="Facebook" className="footer-social">
                <span aria-hidden="true" className="text-sm font-bold">f</span>
              </a>
              <a href="#contact" aria-label="LinkedIn" className="footer-social">
                <span aria-hidden="true" className="text-xs font-bold">in</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-bold">Quick Links</h3>
            <div className="flex flex-col gap-4 text-sm text-white/65">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#jobs" className="hover:text-white">Find Jobs</a>
              <a href="#about" className="hover:text-white">About Us</a>
              <a href="#employers" className="hover:text-white">For Employers</a>
            </div>
          </div>

          {/* Professionals */}
          <div>
            <h3 className="mb-6 text-base font-bold">For Professionals</h3>
            <div className="flex flex-col gap-4 text-sm text-white/65">
              <a href="/register" className="hover:text-white">Create Account</a>
              <a href="#jobs" className="hover:text-white">Explore Opportunities</a>
              <a href="/login" className="hover:text-white">Candidate Login</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-bold">Get In Touch</h3>

            <div className="flex flex-col gap-5 text-sm text-white/65">
              <div className="flex items-start gap-3">
                <Mail size={18} className="shrink-0 text-teal-300" />
                <span>Contact email to be configured</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="shrink-0 text-teal-300" />
                <span>Contact number to be configured</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 text-teal-300" />
                <span>Healthcare recruitment services</span>
              </div>
            </div>

            <a href="#home" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-white">
              Back to top <ArrowUp size={16} />
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-7 text-center text-xs text-white/50">
          © {new Date().getFullYear()} RxTalent Management. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
