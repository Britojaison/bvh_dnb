import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/landing/HeroSection";
import ExploreProgrammesWheel from "@/components/landing/ExploreProgrammesWheel";
import PostgraduateEducationSection from "@/components/landing/PostgraduateEducationSection";
import StatsBand from "@/components/landing/StatsBand";
import AboutNbemsSection from "@/components/landing/AboutNbemsSection";
import ProgrammesTable from "@/components/landing/ProgrammesTable";
import WhyTrainSection from "@/components/landing/WhyTrainSection";
import EligibilitySection from "@/components/landing/EligibilitySection";
import AdmissionPathway from "@/components/landing/AdmissionPathway";
import ProgrammeDurationSection from "@/components/landing/ProgrammeDurationSection";
import AssessmentSection from "@/components/landing/AssessmentSection";
import ThesisResearchSection from "@/components/landing/ThesisResearchSection";
import StipendSection from "@/components/landing/StipendSection";
import FeesSection from "@/components/landing/FeesSection";
import ComplianceAccordion from "@/components/landing/ComplianceAccordion";
import ProgrammeOutcomesSection from "@/components/landing/ProgrammeOutcomesSection";
import VoicesSection from "@/components/landing/VoicesSection";
import LifeAtBvhSection from "@/components/landing/LifeAtBvhSection";
import HowToApplySection from "@/components/landing/HowToApplySection";
import DownloadsSection from "@/components/landing/DownloadsSection";
import FaqSection from "@/components/landing/FaqSection";

export default function EducationHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Persistent Academic Header */}
      <Header />

      <main className="flex-grow">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Explore the Programmes (Hub & Spoke Wheel) */}
        <ExploreProgrammesWheel />

        {/* 3. Postgraduate Medical Education at BVH (Â§2) */}
        <PostgraduateEducationSection />

        {/* 3. Why Train at BVH (Â§3 - 3-Column Icon Grid) */}
        <WhyTrainSection />

        {/* 4. Stats Band (Â§4 - Animated Counter Band) */}
        <StatsBand />

        {/* 5. Programmes at a Glance (Â§5 - Responsive Table) */}
        <ProgrammesTable />

        {/* 6. About NBEMS & Education at BVH (Â§6) */}
        <AboutNbemsSection />

        {/* 7. Eligibility (Â§7) */}
        <EligibilitySection />

        {/* 8. Admission & Counselling (Â§8 - 6-Step Infographic) */}
        <AdmissionPathway />

        {/* 9. Programme Duration & Training Structure (Â§9) */}
        <ProgrammeDurationSection />

        {/* 10. Assessment & Examinations (Â§10) */}
        <AssessmentSection />

        {/* 11. Thesis & Research (Â§11) */}
        <ThesisResearchSection />

        {/* 12. Stipend (Â§12) */}
        <StipendSection />

        {/* 13. Fees & Financial Transparency (Â§13) */}
        <FeesSection />

        {/* 14. Compliance, Resident Welfare & Support (Â§14 - Accordion) */}
        <ComplianceAccordion />

        {/* 15. Programme Outcomes (Â§15) */}
        <ProgrammeOutcomesSection />

        {/* 16. Resident & Faculty Voices (Â§16) */}
        <VoicesSection />

        {/* 17. Life at BVH (Â§17) */}
        <LifeAtBvhSection />

        {/* 18. How to Apply / Enquire (Â§18) */}
        <HowToApplySection />

        {/* 19. Downloads (Â§19) */}
        <DownloadsSection />

        {/* 20. Frequently Asked Questions (Â§20 - Accordion) */}
        <FaqSection />
      </main>

      {/* Footer with Accreditations & Mandatory Contacts */}
      <Footer />
    </div>
  );
}
