import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Search,
  MapPin,
  BriefcaseMedical,
  ShieldCheck,
  Users,
} from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background"
    >
      <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-mint opacity-70 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-6 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-white px-4 py-2 text-xs font-semibold text-primary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            YOUR PARTNER IN HEALTHCARE CAREERS
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-primary sm:text-5xl lg:text-[58px]">
            Building Careers.
            <br />
            <span className="text-secondary">
              Strengthening
            </span>
            <br />
            Healthcare.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Discover meaningful healthcare opportunities and connect
            with organizations that value your skills, passion and
            dedication to making a difference.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#jobs"
              className="inline-flex items-center gap-2 rounded-button bg-primary px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/15 transition hover:-translate-y-1 hover:bg-primary-dark"
            >
              Explore Opportunities
              <ArrowRight size={18} />
            </a>

            <a
              href="#employers"
              className="inline-flex items-center gap-2 rounded-button border border-border bg-white px-6 py-4 text-sm font-semibold text-primary transition hover:border-secondary hover:text-secondary"
            >
              Hire Talent
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 border-t border-border pt-7">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-secondary" size={20} />
              <span className="text-xs font-medium text-body">
                Trusted Recruitment
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Users className="text-secondary" size={20} />
              <span className="text-xs font-medium text-body">
                Career Focused
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -left-5 top-12 h-28 w-28 rounded-full bg-secondary/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-[28px] border-[8px] border-white shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professional"
              className="h-[420px] w-full object-cover object-center sm:h-[520px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-card sm:-left-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-secondary">
              <BriefcaseMedical size={25} />
            </div>

            <div>
              <p className="text-sm font-bold text-primary">
                Your Next Opportunity
              </p>
              <p className="text-xs text-muted">
                Starts with the right connection
              </p>
            </div>
          </div>

          <div className="absolute -right-2 top-8 rounded-xl bg-white px-4 py-3 shadow-card sm:-right-6">
            <div className="flex items-center gap-2">
              <Activity className="text-secondary" size={18} />
              <span className="text-xs font-bold text-primary">
                Healthcare First
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <div
        id="jobs"
        className="relative mx-auto max-w-[1100px] px-5 pb-12 lg:px-6"
      >
        <div className="rounded-2xl border border-border bg-white p-5 shadow-card sm:p-7">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-primary">
              Find Your Next Healthcare Opportunity
            </h2>
            <p className="mt-1 text-sm text-muted">
              Search for roles that match your career goals.
            </p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
            }}
            className="grid gap-3 md:grid-cols-[1fr_1fr_auto]"
          >
            <div className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 focus-within:border-secondary">
              <Search size={19} className="shrink-0 text-muted" />
              <input
                type="text"
                placeholder="Job title or specialization"
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 focus-within:border-secondary">
              <MapPin size={19} className="shrink-0 text-muted" />
              <input
                type="text"
                placeholder="City or location"
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-secondary px-8 py-3 text-sm font-semibold text-white transition hover:bg-secondary-dark"
            >
              Search Jobs
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;