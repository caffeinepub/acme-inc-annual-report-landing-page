import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContent = () => {
    const overviewSection = document.getElementById("overview");
    overviewSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-bg">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-deep-blue to-dark-bg opacity-90" />

      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-accent-teal rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-light-accent rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div
        className={`relative z-10 container mx-auto px-6 lg:px-12 text-center transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Logo */}
        <div className="mb-14 lg:mb-16 flex justify-center">
          <img
            src="/assets/ACME Inc logo.png"
            alt="ACME Inc Logo"
            className="w-72 md:w-80 lg:w-96 h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-light-accent mb-6 lg:mb-8 tracking-tight leading-tight">
          ACME Inc. Annual Report
        </h1>
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-accent-teal mb-8 lg:mb-10">
          FY2025
        </div>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl md:text-3xl text-light-accent/90 font-light italic max-w-3xl mx-auto leading-relaxed">
          Surprisingly sturdy levers and gears
        </p>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={scrollToContent}
          className="absolute bottom-12 lg:bottom-16 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer group transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-bg rounded-full"
          aria-label="Scroll to content"
        >
          <div className="w-6 h-10 border-2 border-accent-teal rounded-full flex items-start justify-center p-2 group-hover:border-light-accent transition-colors duration-300">
            <ChevronDown className="w-4 h-4 text-accent-teal group-hover:text-light-accent transition-colors duration-300" />
          </div>
        </button>
      </div>
    </section>
  );
}
