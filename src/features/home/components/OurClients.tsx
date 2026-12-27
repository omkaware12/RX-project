
import { useEffect, useState } from "react";
import { Building2 } from "lucide-react";
import { getClientLogos } from "../../../service/api/homeContentService";

interface Client {
  id: string;
  fullName: string;
  hosLogo: string;
}

const OurClients = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        setLoading(true);
        setError(false);

        const data = await getClientLogos();

        setClients(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load healthcare partners:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  // Repeat the records enough times to fill the screen.
  // Both groups contain exactly the same logos.
  const repeatCount =
    clients.length > 0
      ? Math.max(2, Math.ceil(10 / clients.length))
      : 0;

  const partnerLogos = Array.from(
    { length: repeatCount },
    (_, index) => ({
      id: `group-${index}`,
      clients,
    })
  );

  return (
    <section className="overflow-hidden bg-white py-16 md:py-20">

      {/* Section heading */}
      <div className="mx-auto mb-12 max-w-7xl px-5 text-center">

        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#19A7A0] md:text-sm">
          Trusted Network
        </span>

        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#123B55] md:text-4xl">
          Our Healthcare Partners
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#64748B] md:text-base">
          Building strong relationships with healthcare organizations
          and connecting them with exceptional healthcare talent.
        </p>

        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#19A7A0]" />
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex gap-5 overflow-hidden px-5">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-28 w-52 shrink-0 animate-pulse rounded-2xl bg-[#F1F5F9]"
            />
          ))}
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="py-10 text-center text-sm text-red-500">
          Unable to load healthcare partners. Please try again later.
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && clients.length === 0 && (
        <div className="py-10 text-center text-[#64748B]">
          No healthcare partners available.
        </div>
      )}

      {/* Continuous logo carousel */}
      {!loading && !error && clients.length > 0 && (
        <div className="relative w-full overflow-hidden">

          {/* Left fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent md:w-28" />

          {/* Right fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent md:w-28" />

          {/* Animated track */}
          <div className="flex w-max animate-[partners-marquee_35s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">

            {/* Original and repeated groups */}
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1}
                className="flex shrink-0 items-center gap-5 pr-5 md:gap-7 md:pr-7"
              >
                {partnerLogos.map((logoGroup) =>
                  logoGroup.clients.map((client) => (
                    <div
                      key={`${group}-${logoGroup.id}-${client.id}`}
                      className="group flex h-28 w-48 shrink-0 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_5px_20px_rgba(18,59,85,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#19A7A0] hover:shadow-[0_12px_30px_rgba(18,59,85,0.10)] md:h-32 md:w-60"
                    >
                      <img
                        src={client.hosLogo}
                        alt={group === 0 ? client.fullName : ""}
                        loading="lazy"
                        className="max-h-20 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />

                      {/* Fallback if logo is unavailable */}
                      <noscript>
                        <span>{client.fullName}</span>
                      </noscript>
                    </div>
                  ))
                )}
              </div>
            ))}

          </div>
        </div>
      )}

      {/* Bottom note */}
      <div className="mt-9 text-center">
        <p className="text-xs font-medium tracking-wide text-[#94A3B8]">
          Growing together with healthcare organizations
        </p>
      </div>

    </section>
  );
};

export default OurClients;
