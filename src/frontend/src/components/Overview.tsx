import { Card } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";

export function Overview() {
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
      id="overview"
      ref={sectionRef}
      className="py-20 md:py-28 lg:py-32 bg-gradient-to-b from-dark-bg to-deep-blue scroll-mt-20"
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div
          className={`transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-light-accent mb-16 md:mb-20 lg:mb-24 text-center">
            FY2025 Overview
          </h2>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left column - Summary text */}
            <div className="space-y-8 lg:space-y-10">
              <Card className="bg-deep-blue/50 border-accent-teal/30 p-7 lg:p-9 backdrop-blur-sm transition-all duration-300 hover:bg-deep-blue/60 hover:border-accent-teal/50 hover:shadow-xl hover:shadow-accent-teal/10 hover:-translate-y-1">
                <h3 className="text-xl md:text-2xl font-semibold text-accent-teal mb-4 lg:mb-5">
                  Strong Financial Performance
                </h3>
                <p className="text-light-accent/90 text-base md:text-lg leading-relaxed">
                  ACME Inc. delivered exceptional results in FY2025, with
                  revenue reaching $413M, representing consistent
                  quarter-over-quarter growth. Our focus on operational
                  excellence and strategic investments in R&D has positioned us
                  for continued success.
                </p>
              </Card>

              <Card className="bg-deep-blue/50 border-accent-teal/30 p-7 lg:p-9 backdrop-blur-sm transition-all duration-300 hover:bg-deep-blue/60 hover:border-accent-teal/50 hover:shadow-xl hover:shadow-accent-teal/10 hover:-translate-y-1">
                <h3 className="text-xl md:text-2xl font-semibold text-accent-teal mb-4 lg:mb-5">
                  Operational Excellence
                </h3>
                <p className="text-light-accent/90 text-base md:text-lg leading-relaxed">
                  Through strategic R&D expansion and improved onboarding
                  processes, we've significantly enhanced productivity across
                  all departments. Our R&D headcount grew to support innovation
                  while maintaining efficient support operations.
                </p>
              </Card>
            </div>

            {/* Right column - Key highlights */}
            <div className="space-y-8 lg:space-y-10">
              <Card className="bg-gradient-to-br from-accent-teal/20 to-deep-blue/50 border-accent-teal/50 p-7 lg:p-9 backdrop-blur-sm transition-all duration-300 hover:from-accent-teal/30 hover:to-deep-blue/60 hover:border-accent-teal/70 hover:shadow-xl hover:shadow-accent-teal/10 hover:-translate-y-1">
                <h3 className="text-xl md:text-2xl font-semibold text-light-accent mb-7 lg:mb-9">
                  Key Highlights
                </h3>
                <div className="space-y-7 lg:space-y-8">
                  <div className="border-l-4 border-accent-teal pl-5 lg:pl-6 transition-all duration-300 hover:border-l-8 hover:pl-4 lg:hover:pl-5">
                    <div className="text-4xl md:text-5xl font-bold text-accent-teal mb-2">
                      $413M
                    </div>
                    <div className="text-light-accent/80 text-base md:text-lg">
                      Total Revenue
                    </div>
                  </div>
                  <div className="border-l-4 border-contrast-highlight pl-5 lg:pl-6 transition-all duration-300 hover:border-l-8 hover:pl-4 lg:hover:pl-5">
                    <div className="text-4xl md:text-5xl font-bold text-contrast-highlight mb-2">
                      $42M
                    </div>
                    <div className="text-light-accent/80 text-base md:text-lg">
                      Net Income
                    </div>
                  </div>
                  <div className="border-l-4 border-light-accent pl-5 lg:pl-6 transition-all duration-300 hover:border-l-8 hover:pl-4 lg:hover:pl-5">
                    <div className="text-4xl md:text-5xl font-bold text-light-accent mb-2">
                      $124M
                    </div>
                    <div className="text-light-accent/80 text-base md:text-lg">
                      Cash Deployed
                    </div>
                  </div>
                  <div className="border-l-4 border-accent-teal/60 pl-5 lg:pl-6 transition-all duration-300 hover:border-l-8 hover:pl-4 lg:hover:pl-5">
                    <div className="text-4xl md:text-5xl font-bold text-accent-teal/90 mb-2">
                      27%
                    </div>
                    <div className="text-light-accent/80 text-base md:text-lg">
                      YoY Growth
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
