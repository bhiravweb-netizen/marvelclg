import PageHero from '../components/PageHero';
import CoursesSection from '../components/CoursesSection';
import ContactSection from '../components/ContactSection';

export default function CoursesPage() {
  return (
    <>
      <PageHero
        title="Courses Offered"
        subtitle="Explore dedicated pages for Intermediate MEC & CEC, CA, CMA, and B.Com/BBA/M.Com/MBA Specialized Accounting & Taxation."
        breadcrumb="Courses"
        bgImage="/images/page-bg-library.jpg"
      />
      <main>
        <CoursesSection />
        <ContactSection />
      </main>
    </>
  );
}
