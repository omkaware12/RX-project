
import {
  Stethoscope,
  HeartPulse,
  Activity,
  Microscope,
  Pill,
  Brain,
  Ambulance,
  ClipboardList,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Doctors & Specialists",
    description: "Explore opportunities across medical specialties.",
    icon: Stethoscope,
    color: "bg-[#E8F5F3]",
  },
  {
    title: "Nursing",
    description: "Find nursing roles across healthcare organizations.",
    icon: HeartPulse,
    color: "bg-[#FFF3EA]",
  },
  {
    title: "Diagnostics & Labs",
    description: "Discover careers in diagnostics and laboratory services.",
    icon: Microscope,
    color: "bg-[#EEF2FF]",
  },
  {
    title: "Pharmacy",
    description: "Explore opportunities in pharmaceutical services.",
    icon: Pill,
    color: "bg-[#FDF2F8]",
  },
  {
    title: "Allied Healthcare",
    description: "Find roles across allied healthcare professions.",
    icon: Activity,
    color: "bg-[#ECFDF5]",
  },
  {
    title: "Mental Healthcare",
    description: "Discover opportunities in mental health services.",
    icon: Brain,
    color: "bg-[#F5F3FF]",
  },
  {
    title: "Emergency Care",
    description: "Explore careers in emergency and critical care.",
    icon: Ambulance,
    color: "bg-[#FEF2F2]",
  },
  {
    title: "Healthcare Administration",
    description: "Find opportunities in healthcare operations and management.",
    icon: ClipboardList,
    color: "bg-[#F0F9FF]",
  },
];

const HealthcareCategories = () => {
  return (
    <section className="bg-[#F4F8FA] py-20" id="categories">
      <div className="mx-auto max-w-7xl px-5">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#19A7A0]">
            Explore opportunities
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#123B55] md:text-4xl">
            Find Your Place in Healthcare
          </h2>

          <p className="mt-4 text-base leading-7 text-[#64748B]">
            Explore career opportunities across different healthcare
            sectors and discover the right path for your professional growth.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#19A7A0] hover:shadow-[0_16px_35px_rgba(18,59,85,0.10)]"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={27} className="text-[#123B55]" />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#123B55]">
                  {category.title}
                </h3>

                <p className="mt-3 min-h-[52px] text-sm leading-6 text-[#64748B]">
                  {category.description}
                </p>

                <a
                  href="/jobs"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#138B85] transition-all group-hover:gap-3"
                >
                  Explore Jobs
                  <ArrowRight size={16} />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HealthcareCategories;
