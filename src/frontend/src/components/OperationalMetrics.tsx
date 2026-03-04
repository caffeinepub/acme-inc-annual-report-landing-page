import { Card } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";

export function OperationalMetrics() {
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
    <section
      ref={sectionRef}
      className="py-20 md:py-28 lg:py-32 bg-gradient-to-b from-deep-blue to-dark-bg"
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div
          className={`transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-light-accent mb-5 lg:mb-6 text-center">
            Operational Metrics
          </h2>
          <p className="text-lg md:text-xl text-light-accent/80 text-center mb-16 md:mb-20 lg:mb-24 max-w-3xl mx-auto leading-relaxed">
            Strategic investments in R&D and streamlined onboarding processes
          </p>

          <Card className="bg-deep-blue/50 border-accent-teal/30 p-7 md:p-10 lg:p-14 backdrop-blur-sm transition-all duration-300 hover:bg-deep-blue/60 hover:border-accent-teal/50 hover:shadow-2xl hover:shadow-accent-teal/10">
            <div className="mb-10 lg:mb-12 overflow-hidden rounded-lg">
              <img
                src="/assets/Operational-Progress.png"
                alt="Operational Progress Chart"
                className="w-full h-auto rounded-lg shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            <div className="mt-10 lg:mt-12 space-y-8 lg:space-y-10">
              <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                <div className="bg-dark-bg/50 p-6 lg:p-7 rounded-lg border border-[#E8A03C]/30 transition-all duration-300 hover:bg-dark-bg/70 hover:border-[#E8A03C]/50 hover:shadow-lg hover:shadow-[#E8A03C]/10 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-4 h-4 rounded-full bg-[#E8A03C] transition-transform duration-300 hover:scale-125" />
                    <h4 className="text-lg md:text-xl font-semibold text-light-accent">
                      Onboarding
                    </h4>
                  </div>
                  <p className="text-light-accent/80 text-sm md:text-base leading-relaxed">
                    Reduced onboarding time from 18 days in Q1 to 9 days in Q4,
                    improving time-to-productivity for new hires.
                  </p>
                </div>

                <div className="bg-dark-bg/50 p-6 lg:p-7 rounded-lg border border-[#5B9BD5]/30 transition-all duration-300 hover:bg-dark-bg/70 hover:border-[#5B9BD5]/50 hover:shadow-lg hover:shadow-[#5B9BD5]/10 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-4 h-4 rounded-full bg-[#5B9BD5] transition-transform duration-300 hover:scale-125" />
                    <h4 className="text-lg md:text-xl font-semibold text-light-accent">
                      Support Hours
                    </h4>
                  </div>
                  <p className="text-light-accent/80 text-sm md:text-base leading-relaxed">
                    Maintained efficient support operations at 3-4 hours per
                    quarter, demonstrating operational excellence.
                  </p>
                </div>

                <div className="bg-dark-bg/50 p-6 lg:p-7 rounded-lg border border-accent-teal/30 transition-all duration-300 hover:bg-dark-bg/70 hover:border-accent-teal/50 hover:shadow-lg hover:shadow-accent-teal/10 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-4 h-4 rounded-full bg-accent-teal transition-transform duration-300 hover:scale-125" />
                    <h4 className="text-lg md:text-xl font-semibold text-light-accent">
                      R&D Headcount
                    </h4>
                  </div>
                  <p className="text-light-accent/80 text-sm md:text-base leading-relaxed">
                    Strategic R&D expansion with headcount peaking at 90 in Q2,
                    supporting innovation initiatives.
                  </p>
                </div>
              </div>

              <Card className="bg-gradient-to-r from-accent-teal/10 to-transparent border-l-4 border-accent-teal p-6 lg:p-8 transition-all duration-300 hover:from-accent-teal/20 hover:border-l-8 hover:shadow-lg hover:shadow-accent-teal/10">
                <h3 className="text-xl md:text-2xl font-semibold text-accent-teal mb-4 lg:mb-5">
                  Key Insight
                </h3>
                <p className="text-light-accent/90 text-base md:text-lg leading-relaxed">
                  R&D expansion and faster onboarding processes significantly
                  improved overall productivity. The strategic investment in
                  research and development, combined with streamlined hiring
                  practices, has created a more agile and innovative
                  organization capable of rapid response to market
                  opportunities.
                </p>
              </Card>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
