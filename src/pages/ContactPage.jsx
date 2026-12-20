import { useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  const { state } = useLocation();
  const preselectedCourse = state?.course || '';

  return (
    <>
      <PageHero
        title="Contact & Admissions"
        subtitle="Visit Setharam Nilayam, Sankara Matam Road, Visakhapatnam or submit an admission enquiry online."
        breadcrumb="Contact"
        bgImage="/images/hero-bg-3.jpg"
      />
      <main>
        <ContactSection preselectedCourse={preselectedCourse} />
      </main>
    </>
  );
}
