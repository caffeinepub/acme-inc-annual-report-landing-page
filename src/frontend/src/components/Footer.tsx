import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark-bg border-t border-accent-teal/20 py-12 md:py-16">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="flex items-center gap-2 text-light-accent/70 text-sm md:text-base">
            <span>© 2025. Built with</span>
            <Heart className="w-4 h-4 text-contrast-highlight fill-contrast-highlight transition-transform duration-300 hover:scale-125" />
            <span>using</span>
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-teal hover:text-light-accent transition-all duration-300 font-semibold hover:underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-bg rounded px-1"
            >
              caffeine.ai
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-8">
            <a
              href="mailto:contact@acmeinc.com"
              className="text-light-accent/70 hover:text-accent-teal transition-all duration-300 text-sm md:text-base hover:underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-bg rounded px-1"
            >
              Contact Us
            </a>
            <div className="text-light-accent/50 text-xs md:text-sm text-center sm:text-left">
              ACME Inc. | Surprisingly sturdy levers and gears
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
