import { useEffect, useMemo, useState } from "react";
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
} from "lucide-react";
import {
  getVacancyHomepageData,
  type MasterOption,
  type Vacancy,
} from "../../../service/api/vacancyService";

const PAGE_SIZE = 6;

const activeOptions = (items: MasterOption[]) =>
  items.filter((item) => item.isActive !== false);

const JobsOfTheDay = () => {
  const [categories, setCategories] = useState<MasterOption[]>([]);
  const [departments, setDepartments] = useState<MasterOption[]>([]);
  const [locations, setLocations] = useState<MasterOption[]>([]);
  const [salaryTypes, setSalaryTypes] = useState<MasterOption[]>([]);
  const [workTypes, setWorkTypes] = useState<MasterOption[]>([]);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPages, setCurrentPages] = useState<Record<string, number>>({});

  useEffect(() => {
    let isMounted = true;

    const loadHomepageData = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getVacancyHomepageData();

        if (!isMounted) return;
        setCategories(activeOptions(data.categories).sort(
          (a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999)
        ));
        setDepartments(activeOptions(data.departments));
        setLocations(activeOptions(data.locations));
        setSalaryTypes(activeOptions(data.salaryTypes));
        setWorkTypes(activeOptions(data.workTypes));
        setVacancies(data.vacancies);
      } catch (err) {
        console.error("Failed to load homepage vacancies:", err);
        if (isMounted) setError("Unable to load vacancies right now. Please try again later.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadHomepageData();
    return () => { isMounted = false; };
  }, []);

  const optionName = (options: MasterOption[], id?: string) =>
    options.find((option) => option.id === id)?.name;

  const groupedCategories = useMemo(() => {
    const publishedVacancies = vacancies.filter((vacancy) =>
      vacancy.status?.toUpperCase() === "PUBLISHED" && vacancy.isActive !== false
    );

    return categories
      .map((category) => {
        const categoryVacancies = publishedVacancies
          .filter((vacancy) => vacancy.categoryId === category.id)
          .sort((a, b) =>
            new Date(b.createdAt || b.postedAt || 0).getTime() -
            new Date(a.createdAt || a.postedAt || 0).getTime()
          );

        return {
          category,
          vacancies: categoryVacancies,
          totalPages: Math.ceil(categoryVacancies.length / PAGE_SIZE),
        };
      })
      .filter((group) => group.vacancies.length > 0);
  }, [categories, vacancies]);

  const changePage = (categoryId: string, page: number) => {
    setCurrentPages((previous) => ({ ...previous, [categoryId]: page }));
  };

  const formatPostedDate = (value?: string) => {
    if (!value) return "Recently";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <section id="jobs" className="bg-[#F7FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-flex rounded-full bg-[#E8F5F3] px-4 py-2 text-xs font-bold tracking-wider text-[#138B85]">
            FIND YOUR NEXT OPPORTUNITY
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-[#123B55] sm:text-4xl">
            Jobs of the Day
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
            Explore the latest healthcare career opportunities posted by recruiters.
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

        {!loading && !error && groupedCategories.length === 0 && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
            <BriefcaseBusiness className="mx-auto mb-3 text-[#19A7A0]" size={34} />
            <h3 className="font-semibold text-[#123B55]">No vacancies available</h3>
            <p className="mt-2 text-sm text-[#64748B]">
              New published opportunities will appear here when recruiters post them.
            </p>
          </div>
        )}

        {!loading && !error && groupedCategories.map(({ category, vacancies: categoryVacancies, totalPages }) => {
          const currentPage = Math.min(currentPages[category.id] || 1, totalPages);
          const visibleVacancies = categoryVacancies.slice(
            (currentPage - 1) * PAGE_SIZE,
            currentPage * PAGE_SIZE
          );

          return (
            <section key={category.id} className="mb-16 last:mb-0" aria-label={category.name}>
              <div className="mb-7 flex justify-center">
                <div className="inline-flex max-w-full items-center gap-2 rounded-xl bg-[#123B55] px-5 py-3 text-center text-white shadow-md sm:px-7">
                  <Stethoscope size={19} className="shrink-0 text-[#75D7CE]" />
                  <h3 className="text-sm font-bold sm:text-base">{category.name}</h3>
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold">
                    {categoryVacancies.length}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visibleVacancies.map((vacancy) => (
                  <JobCard
                    key={vacancy.id}
                    job={vacancy}
                    department={optionName(departments, vacancy.departmentId)}
                    location={optionName(locations, vacancy.locationId) || vacancy.location}
                    salaryType={optionName(salaryTypes, vacancy.salaryTypeId)}
                    workType={optionName(workTypes, vacancy.workTypeId)}
                    postedDate={formatPostedDate(vacancy.createdAt || vacancy.postedAt)}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                  <button type="button" disabled={currentPage === 1}
                    onClick={() => changePage(category.id, currentPage - 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#123B55] transition hover:border-[#19A7A0] disabled:cursor-not-allowed disabled:opacity-40">
                    <ChevronLeft size={15} /> Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button key={page} type="button" onClick={() => changePage(category.id, page)}
                      className={`h-9 min-w-9 rounded-lg border px-3 text-xs font-semibold transition ${currentPage === page
                        ? "border-[#19A7A0] bg-[#19A7A0] text-white"
                        : "border-[#E2E8F0] bg-white text-[#123B55] hover:border-[#19A7A0]"}`}>
                      {page}
                    </button>
                  ))}
                  <button type="button" disabled={currentPage === totalPages}
                    onClick={() => changePage(category.id, currentPage + 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#123B55] transition hover:border-[#19A7A0] disabled:cursor-not-allowed disabled:opacity-40">
                    Next <ChevronRight size={15} />
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
};

const JobCard = ({
  job, department, location, salaryType, workType, postedDate,
}: {
  job: Vacancy;
  department?: string;
  location?: string;
  salaryType?: string;
  workType?: string;
  postedDate: string;
}) => {
  const salaryLabel = [job.salary, job.salaryRange, salaryType]
    .filter(Boolean).join(" · ") || "Not disclosed";

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_5px_22px_rgba(18,59,85,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#19A7A0]/50 hover:shadow-[0_14px_30px_rgba(18,59,85,0.10)] sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F4F8FA]">
          {job.hospitalLogo ? (
            <img src={job.hospitalLogo} alt={`${job.hospitalName} logo`} className="h-full w-full object-contain p-1.5" />
          ) : <Building2 size={23} className="text-[#19A7A0]" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-[#94A3B8]">{job.recruiterName || "Recruiter"}</p>
          <h4 className="mt-1 line-clamp-2 text-sm font-semibold leading-5 text-[#123B55]">{job.hospitalName}</h4>
        </div>
      </div>

      <h3 className="mt-5 min-h-12 text-base font-bold leading-6 text-[#123B55] transition-colors group-hover:text-[#138B85]">
        {job.jobTitle}
      </h3>

      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5">
        <JobDetail icon={<MapPin />} label="Location" value={location || "Not specified"} />
        <JobDetail icon={<Banknote />} label="Salary" value={salaryLabel} />
        <JobDetail icon={<GraduationCap />} label="Qualification" value={job.qualification || "Not specified"} />
        <JobDetail icon={<Clock3 />} label="Experience" value={job.experience || "Not specified"} />
        <JobDetail icon={<BriefcaseBusiness />} label="Department / Work type" value={[department, workType].filter(Boolean).join(" · ") || "Not specified"} />
        <JobDetail icon={<Users />} label="Gender" value={job.gender || "Not specified"} />
      </div>

      <div className="mt-auto pt-6">
        <div className="mb-4 flex items-center gap-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B]">
          <CalendarDays size={15} className="text-[#19A7A0]" />
          <span>Posted {postedDate}</span>
        </div>
        <button type="button" onClick={() => window.location.assign(`/jobs/${job.id}`)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#19A7A0] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#138B85]">
          Apply Now <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
};

const JobDetail = ({ icon, label, value }: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex min-w-0 items-start gap-2.5">
    <span className="mt-0.5 shrink-0 text-[#19A7A0] [&_svg]:h-[17px] [&_svg]:w-[17px]">{icon}</span>
    <div className="min-w-0">
      <p className="text-[11px] font-medium text-[#94A3B8]">{label}</p>
      <p className="mt-0.5 break-words text-xs font-medium leading-5 text-[#334155]">{value}</p>
    </div>
  </div>
);

export default JobsOfTheDay;
