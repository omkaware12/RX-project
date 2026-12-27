import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRoundPlus,
  ClipboardCheck,
  BellRing,
  BriefcaseBusiness,
  UsersRound,
  FileSearch,
  ArrowRight,
} from "lucide-react";

type Audience = "applicant" | "recruiter";

const steps = {
  applicant: [
    {
      number: "01",
      title: "Create Your Free Account",
      description:
        "Register as an applicant on RxTalent and create your personal account in just a few steps.",
      Icon: UserRoundPlus,
    },
    {
      number: "02",
      title: "Build Your Profile",
      description:
        "Add your qualifications, experience and skills, then upload your latest resume.",
      Icon: ClipboardCheck,
    },
    {
      number: "03",
      title: "Discover the Right Roles",
      description:
        "Get relevant job updates, explore opportunities and take the next step in your healthcare career.",
      Icon: BellRing,
    },
  ],
  recruiter: [
    {
      number: "01",
      title: "Connect With RxTalent",
      description:
        "Tell us about your hospital, organisation and the healthcare talent you are looking for.",
      Icon: BriefcaseBusiness,
    },
    {
      number: "02",
      title: "Share Your Requirements",
      description:
        "Provide role details, qualifications, experience and other hiring requirements.",
      Icon: FileSearch,
    },
    {
      number: "03",
      title: "Meet the Right Talent",
      description:
        "Our recruitment team helps you connect with suitable healthcare professionals for your team.",
      Icon: UsersRound,
    },
  ],
};

const HowItWorks = () => {
  const [audience, setAudience] = useState<Audience>("applicant");

  return (
    <section className="relative overflow-hidden bg-[#F5FAFA] px-4 py-16 sm:px-6 lg:py-20">
      <div className="pointer-events-none absolute -left-28 top-10 h-64 w-64 rounded-full bg-[#19A7A0]/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#123B55]/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center rounded-full border border-[#19A7A0]/20 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#138B85]">
            A simple journey
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#123B55] sm:text-4xl">
            How It <span className="text-[#19A7A0]">Works</span>
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Whether you are building your career or your team, getting started with RxTalent is simple.
          </p>

          <div
            className="mx-auto mt-7 inline-flex rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm"
            role="tablist"
            aria-label="Choose your journey"
          >
            <button
              type="button"
              role="tab"
              aria-selected={audience === "applicant"}
              onClick={() => setAudience("applicant")}
              className={`min-w-32 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 sm:min-w-40 ${
                audience === "applicant"
                  ? "bg-[#123B55] text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#123B55]"
              }`}
            >
              Applicant
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === "recruiter"}
              onClick={() => setAudience("recruiter")}
              className={`min-w-32 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 sm:min-w-40 ${
                audience === "recruiter"
                  ? "bg-[#123B55] text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#123B55]"
              }`}
            >
              Recruiter
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={audience}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
          >
            {steps[audience].map(({ number, title, description, Icon }, index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="group relative flex min-h-[280px] flex-col items-center rounded-2xl border border-slate-100 bg-white px-7 py-8 text-center shadow-[0_8px_30px_rgba(18,59,85,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(18,59,85,0.11)] sm:px-8"
              >
                <span className="absolute right-6 top-5 text-xs font-bold tracking-widest text-slate-300">
                  {number}
                </span>
                <div className="mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-2xl bg-[#E8F5F3] text-[#138B85] transition-all duration-300 group-hover:bg-[#19A7A0] group-hover:text-white">
                  <Icon size={34} strokeWidth={1.9} />
                </div>
                <h3 className="text-lg font-bold text-[#123B55] sm:text-xl">{title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500 sm:text-[15px]">
                  {description}
                </p>
                <div className="mt-auto pt-5 text-xs font-semibold uppercase tracking-wider text-[#19A7A0] opacity-0 transition-opacity group-hover:opacity-100">
                  Step {index + 1} <ArrowRight className="ml-1 inline" size={13} />
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default HowItWorks;
