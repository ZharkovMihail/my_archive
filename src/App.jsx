import HeaderSection from './components/HeaderSection';
import HeroSection from './components/HeroSection';
import ProblemsSection from './components/ProblemsSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import RoleSection from './components/RoleSection';
import IndustriesSection from './components/IndustriesSection';
import BenefitsSection from './components/BenefitsSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import ContactSection from './components/ContactSection';
import FooterSection from './components/FooterSection';

export default function App() {
  return (
    <div className="w-full bg-[#faf9f7] overflow-x-hidden">
      <HeaderSection />
      <div className="max-w-[1056px] mx-auto">
        <HeroSection />
        <ProblemsSection />
        <ServicesSection />
        <ProcessSection />
        <RoleSection />
        <IndustriesSection />
        <BenefitsSection />
        <CaseStudiesSection />
      </div>
      <ContactSection />
      <FooterSection />
    </div>
  );
}
