import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import VisionSection from '../components/VisionSection';
import CoursesSection from '../components/CoursesSection';
import WhyMarvelSection from '../components/WhyMarvelSection';
import FacultySection from '../components/FacultySection';
import CareersSection from '../components/CareersSection';
import ContactSection from '../components/ContactSection';
import SeoHead from '../components/SeoHead';

export default function HomePage() {
  return (
    <>
      <SeoHead
        path="/"
        description="Marvel College of Commerce & Finance, Visakhapatnam — Intermediate MEC & CEC (Regular & Integrated CA/CMA/IPMAT/CLAT), CA, CMA, B.Com, BBA, M.Com & MBA coaching by Prof. Bhuvan Vijay & Prof. Raghu Ram."
      />
      <Hero />
      <main>
        <StatsBar />
        <VisionSection />
        <CoursesSection />
        <WhyMarvelSection />
        <FacultySection />
        <CareersSection />
        <ContactSection />
      </main>
    </>
  );
}
