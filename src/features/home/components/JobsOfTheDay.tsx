
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  MapPin,
  Banknote,
  GraduationCap,
  BriefcaseBusiness,
  CalendarDays,
  Users,
  ArrowRight,
  Clock3,
  Building2,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  HeartPulse,
  BookOpen,
} from "lucide-react";
import { getJobsOfTheDay } from "../../../service/api/homeContentService";

interface Job {
  id: string;
  jobTitle: string;
  hospitalName: string;
  recruiterName?: string;
  location: string;
  salary: string;
  qualification: string;
  experience: string;
  jobType: string;
  gender: string;
  postedDays: string;
  hospitalLogo?: string;
  category: string;
}

const PAGE_SIZE = 6;

const JOB_CATEGORIES = [
  {
    name: "Healthcare Clinical Professionals",
    icon: Stethoscope,
  },
  {
    name: "Non Clinical Professionals",
    icon: BriefcaseBusiness,
  },
  {
    name: "Allied Healthcare Professionals",
    icon: HeartPulse,
  },
  {
    name: "Healthcare Academic Professionals",
    icon: BookOpen,
  },
];

const JobsOfTheDay = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Each category keeps its own current page.
  const [currentPages, setCurrentPages] = useState<Record<string, number>>({});

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getJobsOfTheDay();
        setJobs(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load vacancies:", err);
        setError("Unable to load vacancies right now. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Group vacancies by category.
  const groupedJobs = useMemo(() => {
    return JOB_CATEGORIES.map((category) => {
      const categoryJobs = jobs.filter(
        (job) =>
          job.category?.trim().toLowerCase() ===
          category.name.toLowerCase()
      );

      return {
        ...category,
        jobs: categoryJobs,
        totalPages: Math.ceil(categoryJobs.length / PAGE_SIZE),
      };
    });
  }, [jobs]);

  const changePage = (categoryName: string, page: number) => {
    setCurrentPages((previous) => ({
      ...previous,
      [categoryName]: page,
    }));
  };

  return (
    <section id="jobs" className="bg-[#F7FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main heading */}
        <div className="mb-14 text-center">
          <span className="mb-3 inline-flex rounded-full bg-[#E8F5F3] px-4 py-2 text-xs font-bold tracking-wider text-[#138B85]">
            FIND YOUR NEXT OPPORTUNITY
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-[#123B55] sm:text-4xl">
            Jobs of the Day
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
            Explore the latest career opportunities across clinical,
            non-clinical, allied healthcare and academic fields.
          </p>
        </div>

        {loading && (
          <div className="py-16 text-center text-sm text-[#64748B]">
            Loading job opportunities...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white p-8 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && jobs.length === 0 && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
            <BriefcaseBusiness
              className="mx-auto mb-3 text-[#19A7A0]"
              size={34}
            />
            <h3 className="font-semibold text-[#123B55]">
              No vacancies available
            </h3>
            <p className="mt-2 text-sm text-[#64748B]">
              New opportunities will appear here when they become available.
            </p>
          </div>
        )}

        {/* Category sections */}
        {!loading &&
          !error &&
          groupedJobs.map((category) => {
            // Hide categories that currently have no vacancies.
            if (category.jobs.length === 0) return null;

            const currentPage = currentPages[category.name] || 1;
            const startIndex = (currentPage - 1) * PAGE_SIZE;
            const visibleJobs = category.jobs.slice(
              startIndex,
              startIndex + PAGE_SIZE
            );

            const CategoryIcon = category.icon;

            return (
              <div key={category.name} className="mb-16 last:mb-0">

                {/* Category heading */}
                <div className="mb-7 flex justify-center">
                  <div className="inline-flex max-w-full items-center gap-2 rounded-xl bg-[#123B55] px-5 py-3 text-center text-white shadow-md sm:px-7">
                    <CategoryIcon size={19} className="shrink-0 text-[#75D7CE]" />
                    <h3 className="text-sm font-bold sm:text-base">
                      {category.name}
                    </h3>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold">
                      {category.jobs.length}
                    </span>
                  </div>
                </div>

                {/* Vacancy cards */}
                <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {visibleJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>

                {/* Independent category pagination */}
                {category.totalPages > 1 && (
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() =>
                        changePage(category.name, currentPage - 1)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#123B55] transition hover:border-[#19A7A0] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft size={15} />
                      Previous
                    </button>

                    {Array.from(
                      { length: category.totalPages },
                      (_, index) => index + 1
                    ).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => changePage(category.name, page)}
                        className={`h-9 min-w-9 rounded-lg border px-3 text-xs font-semibold transition ${
                          currentPage === page
                            ? "border-[#19A7A0] bg-[#19A7A0] text-white"
                            : "border-[#E2E8F0] bg-white text-[#123B55] hover:border-[#19A7A0]"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={currentPage === category.totalPages}
                      onClick={() =>
                        changePage(category.name, currentPage + 1)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#123B55] transition hover:border-[#19A7A0] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                      <ChevronRight size={15} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </section>
  );
};

const JobCard = ({ job }: { job: Job }) => {
  return (
    <article className="group flex h-full min-w-0 flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_5px_22px_rgba(18,59,85,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#19A7A0]/50 hover:shadow-[0_14px_30px_rgba(18,59,85,0.10)] sm:p-6">

      {/* Hospital and recruiter */}
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F4F8FA]">
          {job.hospitalLogo ? (
            <img
              src={job.hospitalLogo}
              alt={`${job.hospitalName} logo`}
              className="h-full w-full object-contain p-1.5"
            />
          ) : (
            <Building2 size={23} className="text-[#19A7A0]" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-[#94A3B8]">
            {job.recruiterName || "Recruiter Name – Not Disclosed"}
          </p>
          <h4 className="mt-1 line-clamp-2 text-sm font-semibold leading-5 text-[#123B55]">
            {job.hospitalName}
          </h4>
        </div>
      </div>

      {/* Position */}
      <h3 className="mt-5 min-h-12 text-base font-bold leading-6 text-[#123B55] transition-colors group-hover:text-[#138B85]">
        {job.jobTitle}
      </h3>

      {/* Job information */}
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5">
        <JobDetail
          icon={<MapPin />}
          label="Location"
          value={job.location}
        />
        <JobDetail
          icon={<Banknote />}
          label="Salary"
          value={job.salary}
        />
        <JobDetail
          icon={<GraduationCap />}
          label="Qualification"
          value={job.qualification}
        />
        <JobDetail
          icon={<Clock3 />}
          label="Experience"
          value={job.experience}
        />
        <JobDetail
          icon={<BriefcaseBusiness />}
          label="Job Type"
          value={job.jobType}
        />
        <JobDetail
          icon={<Users />}
          label="Gender"
          value={job.gender}
        />
      </div>

      {/* Apply section */}
      <div className="mt-auto pt-6">
        <div className="mb-4 flex items-center gap-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B]">
          <CalendarDays size={15} className="text-[#19A7A0]" />
          <span>Posted {job.postedDays}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            window.location.assign(`/jobs/${job.id}`);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#19A7A0] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#138B85]"
        >
          Apply Now
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
};

const JobDetail = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex min-w-0 items-start gap-2.5">
    <span className="mt-0.5 shrink-0 text-[#19A7A0] [&_svg]:h-[17px] [&_svg]:w-[17px]">
      {icon}
    </span>

    <div className="min-w-0">
      <p className="text-[11px] font-medium text-[#94A3B8]">{label}</p>
      <p className="mt-0.5 break-words text-xs font-medium leading-5 text-[#334155]">
        {value || "Not specified"}
      </p>
    </div>
  </div>
);

export default JobsOfTheDay;
