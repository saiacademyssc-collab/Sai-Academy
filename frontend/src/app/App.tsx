import { useEffect, useState } from 'react';
import { EnquiryModal } from '../components/common/EnquiryModal';
import { Footer } from '../components/layout/Footer';
import { MobileStickyBar } from '../components/layout/MobileStickyBar';
import { Navbar } from '../components/layout/Navbar';
import { AboutSection } from '../components/sections/AboutSection';
import { AdmissionsCta } from '../components/sections/AdmissionsCta';
import { DivisionsBand } from '../components/sections/DivisionsBand';
import { DomainsOverviewSection } from '../components/sections/DomainsOverviewSection';
import { GallerySection } from '../components/sections/GallerySection';
import { HeroSection } from '../components/sections/HeroSection';
import { OrangeStatementBand } from '../components/sections/OrangeStatementBand';
import { ScheduleAndReviewsSection } from '../components/sections/ScheduleAndReviewsSection';
import { useAcademyData } from '../hooks/useAcademyData';
import { useHashRoute } from '../hooks/useHashRoute';
import { CoursesPage } from '../pages/CoursesPage';

const ENTRANCE_POPUP_KEY = 'sai_academy_enquiry_popup_shown';

export function App() {
  const academy = useAcademyData();
  const route = useHashRoute();
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  // Show the Enquiry popup once automatically when a visitor enters the site
  useEffect(() => {
    const alreadyShown = sessionStorage.getItem(ENTRANCE_POPUP_KEY);
    if (alreadyShown) return;

    const timer = window.setTimeout(() => {
      setEnquiryOpen(true);
      sessionStorage.setItem(ENTRANCE_POPUP_KEY, '1');
    }, 700);

    return () => window.clearTimeout(timer);
  }, []);

  // Re-fetch latest live data when switching between Home and Courses pages
  useEffect(() => {
    void academy.refresh();
  }, [route.page, academy.refresh]);

  const totalCourses = academy.domains.reduce(
    (sum, d) =>
      sum + d.subdomains.reduce((inner, sd) => inner + sd.courses.length, 0),
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-charcoal focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      <Navbar
        info={academy.info}
        currentPage={route.page}
        onNavigateHome={route.navigateHome}
        onNavigateCourses={route.navigateCourses}
        onOpenEnquiry={() => setEnquiryOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {route.page === 'courses' ? (
          <CoursesPage
            domains={academy.domains}
            initialDomainSlug={route.domainSlug}
            onSelectDomain={(slug) => route.navigateCourses(slug)}
            onBackHome={route.navigateHome}
            onOpenEnquiry={() => setEnquiryOpen(true)}
          />
        ) : (
          <>
            <HeroSection
              info={academy.info}
              onExploreCourses={route.navigateCourses}
              onOpenEnquiry={() => setEnquiryOpen(true)}
            />
            <DivisionsBand info={academy.info} divisions={academy.divisions} />
            <AboutSection
              info={academy.info}
              averageRating={academy.averageRating}
              totalVotes={academy.totalVotes}
              totalDomains={academy.domains.length}
              totalCourses={totalCourses}
            />
            <DomainsOverviewSection
              domains={academy.domains}
              onOpenCourses={route.navigateCourses}
            />
            <OrangeStatementBand
              info={academy.info}
              onOpenEnquiry={() => setEnquiryOpen(true)}
            />
            <GallerySection />
            <ScheduleAndReviewsSection
              schedule={academy.info.schedule}
              reviews={academy.reviews}
              averageRating={academy.averageRating}
              totalVotes={academy.totalVotes}
              onReviewAdded={academy.addReviewLocal}
            />
            <AdmissionsCta
              info={academy.info}
              domains={academy.domains}
            />
          </>
        )}
      </main>

      <Footer
        info={academy.info}
        domains={academy.domains}
        onNavigateHome={route.navigateHome}
        onNavigateCourses={route.navigateCourses}
        onOpenEnquiry={() => setEnquiryOpen(true)}
      />
      <MobileStickyBar onOpenEnquiry={() => setEnquiryOpen(true)} />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        info={academy.info}
        domains={academy.domains}
      />
    </div>
  );
}

export default App;
