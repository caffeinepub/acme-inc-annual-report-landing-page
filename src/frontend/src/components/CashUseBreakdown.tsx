import { Card } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";

export function CashUseBreakdown() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 lg:py-32 bg-dark-bg">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div
          className={`transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-light-accent mb-5 lg:mb-6 text-center">
            Cash Use Breakdown
          </h2>
          <p className="text-lg md:text-xl text-light-accent/80 text-center mb-16 md:mb-20 lg:mb-24 max-w-3xl mx-auto leading-relaxed">
            Strategic allocation of $124M across operations, capital
            expenditure, and M&A reserves
          </p>

          <Card className="bg-deep-blue/50 border-accent-teal/30 p-7 md:p-10 lg:p-14 backdrop-blur-sm transition-all duration-300 hover:bg-deep-blue/60 hover:border-accent-teal/50 hover:shadow-2xl hover:shadow-accent-teal/10">
            <div className="flex justify-center mb-14 lg:mb-16 overflow-hidden rounded-lg">
              <img
                src="/assets/Cash-Use-Breakdown.png"
                alt="Cash Use Breakdown Chart"
                className="max-w-3xl w-full h-auto rounded-lg shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-14 lg:mb-16">
              <Card className="bg-gradient-to-br from-[#E8A03C]/20 to-transparent border-[#E8A03C]/50 p-6 lg:p-8 transition-all duration-300 hover:from-[#E8A03C]/30 hover:border-[#E8A03C]/70 hover:shadow-xl hover:shadow-[#E8A03C]/10 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-5 lg:mb-6">
                  <div className="w-6 h-6 rounded-full bg-[#E8A03C] transition-transform duration-300 hover:scale-125" />
                  <h3 className="text-2xl md:text-3xl font-bold text-light-accent">
                    60%
                  </h3>
                </div>
                <h4 className="text-xl md:text-2xl font-semibold text-accent-teal mb-4">
                  Operations
                </h4>
                <p className="text-light-accent/90 text-sm md:text-base leading-relaxed">
                  $74.4M allocated to day-to-day operations, ensuring smooth
                  business continuity and supporting our growing workforce.
                </p>
              </Card>

              <Card className="bg-gradient-to-br from-[#5B9BD5]/20 to-transparent border-[#5B9BD5]/50 p-6 lg:p-8 transition-all duration-300 hover:from-[#5B9BD5]/30 hover:border-[#5B9BD5]/70 hover:shadow-xl hover:shadow-[#5B9BD5]/10 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-5 lg:mb-6">
                  <div className="w-6 h-6 rounded-full bg-[#5B9BD5] transition-transform duration-300 hover:scale-125" />
                  <h3 className="text-2xl md:text-3xl font-bold text-light-accent">
                    25%
                  </h3>
                </div>
                <h4 className="text-xl md:text-2xl font-semibold text-accent-teal mb-4">
                  CapEx
                </h4>
                <p className="text-light-accent/90 text-sm md:text-base leading-relaxed">
                  $31M invested in capital expenditures, modernizing
                  infrastructure and expanding production capabilities.
                </p>
              </Card>

              <Card className="bg-gradient-to-br from-accent-teal/20 to-transparent border-accent-teal/50 p-6 lg:p-8 transition-all duration-300 hover:from-accent-teal/30 hover:border-accent-teal/70 hover:shadow-xl hover:shadow-accent-teal/10 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-5 lg:mb-6">
                  <div className="w-6 h-6 rounded-full bg-accent-teal transition-transform duration-300 hover:scale-125" />
                  <h3 className="text-2xl md:text-3xl font-bold text-light-accent">
                    15%
                  </h3>
                </div>
                <h4 className="text-xl md:text-2xl font-semibold text-accent-teal mb-4">
                  M&A Reserve
                </h4>
                <p className="text-light-accent/90 text-sm md:text-base leading-relaxed">
                  $18.6M reserved for strategic mergers and acquisitions,
                  positioning for future growth opportunities.
                </p>
              </Card>
            </div>

            <div className="text-center">
              <div className="inline-block bg-gradient-to-r from-accent-teal/20 to-contrast-highlight/20 border border-accent-teal/50 rounded-lg px-10 lg:px-12 py-6 lg:py-8 transition-all duration-300 hover:from-accent-teal/30 hover:to-contrast-highlight/30 hover:border-accent-teal/70 hover:shadow-xl hover:shadow-accent-teal/10 hover:scale-105">
                <div className="text-xs md:text-sm text-light-accent/70 uppercase tracking-wider mb-3 lg:mb-4">
                  Total Cash Deployed
                </div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent-teal">
                  $124M
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
