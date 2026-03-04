import { CashUseBreakdown } from "./components/CashUseBreakdown";
import { FinancialPerformance } from "./components/FinancialPerformance";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { OperationalMetrics } from "./components/OperationalMetrics";
import { Overview } from "./components/Overview";

function App() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Hero />
      <Overview />
      <FinancialPerformance />
      <OperationalMetrics />
      <CashUseBreakdown />
      <Footer />
    </div>
  );
}

export default App;
