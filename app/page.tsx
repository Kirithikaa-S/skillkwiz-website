import LetterCarousel from "@/components/letter-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <div className="pt-[78px]">
        <LetterCarousel />
      </div>
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
