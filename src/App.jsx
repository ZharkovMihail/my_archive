import HeroSection from './components/HeroSection';
import ProblemsSection from './components/ProblemsSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';

export default function App() {
  return (
    <div className="w-full bg-[#faf9f7] overflow-x-hidden">
      <div className="max-w-[1056px] mx-auto">
        <HeroSection />
        <ProblemsSection />
        <ServicesSection />
        <ProcessSection />
      </div>
    </div>
  );
}
