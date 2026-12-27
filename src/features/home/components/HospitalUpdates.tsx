
import { useEffect, useState } from "react";
import { Newspaper } from "lucide-react";
import { getHospitalUpdates } from "../../../service/api/homeContentService";

interface NewsItem {
  id: string;
  name: string;
  categoryName?: string;
  createdAt?: string;
}

const HospitalUpdates = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await getHospitalUpdates();
        setNews(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load hospital updates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <section className="w-full overflow-hidden bg-white py-3">
      <div className="flex min-h-[76px] w-full overflow-hidden bg-[#123B55] shadow-lg">

        {/* Fixed branding */}
        <div className="relative z-10 flex w-[260px] shrink-0 items-center gap-3 bg-gradient-to-r from-[#123B55] to-[#19A7A0] px-5 py-3 max-md:w-[185px] max-sm:w-[145px] max-sm:gap-2 max-sm:px-2">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-white max-sm:h-9 max-sm:w-9">
            <Newspaper size={24} />
          </div>

          <div className="flex min-w-0 flex-col">
            <span className="text-lg font-extrabold leading-tight text-white max-sm:text-xs">
              The Hospital Update
            </span>
            <span className="mt-1 text-[9px] font-semibold tracking-wide text-white/80 max-sm:text-[6px]">
              STAY UPDATED | STAY INFORMED
            </span>
          </div>
        </div>

        {/* News ticker */}
        <div className="relative flex min-w-0 flex-1 items-center overflow-hidden bg-gradient-to-r from-[#25C4DF] to-[#24B8E8]">

          {loading ? (
            <p className="px-6 text-sm font-semibold text-[#092F43]">
              Loading healthcare updates...
            </p>
          ) : news.length === 0 ? (
            <p className="px-6 text-sm font-semibold text-[#092F43]">
              No healthcare updates available.
            </p>
          ) : (
            <div className="flex w-max shrink-0 animate-[news-marquee_45s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">

              {[0, 1].map((group) => (
                <div
                  key={group}
                  aria-hidden={group === 1}
                  className="flex w-max shrink-0 items-center"
                >
                  {news.map((item) => (
                    <div
                      key={`${group}-${item.id}`}
                      className="flex shrink-0 items-center gap-4 whitespace-nowrap px-7"
                    >
                      {item.categoryName && (
                        <span className="rounded-full border border-white/40 bg-[#123B55]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                          {item.categoryName}
                        </span>
                      )}

                      <span className="text-base font-semibold tracking-tight text-[#092F43] max-sm:text-sm">
                        {item.name}
                      </span>

                      <span className="h-2 w-2 shrink-0 rounded-full border-2 border-[#092F43]/70" />
                    </div>
                  ))}
                </div>
              ))}

            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HospitalUpdates;
