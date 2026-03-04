import { Card } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";

export function FinancialPerformance() {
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
    <section ref={sectionRef} className="py-20 md:py-28 lg:py-32 bg-deep-blue">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div
          className={`transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-light-accent mb-5 lg:mb-6 text-center">
            Financial Performance
          </h2>
          <p className="text-lg md:text-xl text-light-accent/80 text-center mb-16 md:mb-20 lg:mb-24 max-w-3xl mx-auto leading-relaxed">
            Consistent revenue growth and strong profitability throughout FY2025
          </p>

          <Card className="bg-dark-bg/50 border-accent-teal/30 p-7 md:p-10 lg:p-14 backdrop-blur-sm transition-all duration-300 hover:bg-dark-bg/60 hover:border-accent-teal/50 hover:shadow-2xl hover:shadow-accent-teal/10">
            <div className="mb-10 lg:mb-12 overflow-hidden rounded-lg">
              <img
                src="/assets/Revenue-and-Net-Income.png"
                alt="Revenue and Net Income Chart"
                className="w-full h-auto rounded-lg shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mt-10 lg:mt-12">
              <div className="space-y-4 lg:space-y-5 p-6 lg:p-7 rounded-lg bg-dark-bg/30 border border-[#E8A03C]/20 transition-all duration-300 hover:bg-dark-bg/50 hover:border-[#E8A03C]/40 hover:shadow-lg hover:shadow-[#E8A03C]/5">
                <h3 className="text-xl md:text-2xl font-semibold text-accent-teal flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#E8A03C] transition-transform duration-300 hover:scale-125" />
                  Revenue Trend
                </h3>
                <p className="text-light-accent/90 text-base md:text-lg leading-relaxed">
                  Revenue grew steadily from $325M in Q1 to $413M in Q4,
                  demonstrating strong market demand and effective sales
                  execution. The consistent upward trajectory reflects our
                  expanding customer base and successful product launches.
                </p>
              </div>

              <div className="space-y-4 lg:space-y-5 p-6 lg:p-7 rounded-lg bg-dark-bg/30 border border-[#5B9BD5]/20 transition-all duration-300 hover:bg-dark-bg/50 hover:border-[#5B9BD5]/40 hover:shadow-lg hover:shadow-[#5B9BD5]/5">
                <h3 className="text-xl md:text-2xl font-semibold text-accent-teal flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#5B9BD5] transition-transform duration-300 hover:scale-125" />
                  Net Income Trend
                </h3>
                <p className="text-light-accent/90 text-base md:text-lg leading-relaxed">
                  Net income maintained stability around $30-42M per quarter,
                  with Q4 showing strong performance at $42M. This demonstrates
                  our ability to scale operations efficiently while maintaining
                  healthy profit margins.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
