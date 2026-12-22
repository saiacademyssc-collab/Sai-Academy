import { useEffect, useState } from 'react';
import { ClipboardList, Menu, Phone, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import type { PageRoute } from '../../hooks/useHashRoute';
import type { AcademyInfo } from '../../types/academy';
import { DISPLAY_MOBILE, RAW_MOBILE } from '../../utils/whatsapp';

interface NavbarProps {
  info: AcademyInfo;
  currentPage: PageRoute;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourses: (domainSlug?: string) => void;
  onOpenEnquiry: () => void;
}

export function Navbar({
  info,
  currentPage,
  onNavigateHome,
  onNavigateCourses,
  onOpenEnquiry,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems: Array<{
    label: string;
    active?: boolean;
    onClick: () => void;
  }> = [
    { label: 'Home', active: currentPage === 'home', onClick: () => onNavigateHome() },
    { label: 'About', onClick: () => onNavigateHome('about') },
    {
      label: 'Courses',
      active: currentPage === 'courses',
      onClick: () => onNavigateCourses('all'),
    },
    { label: 'Gallery', onClick: () => onNavigateHome('gallery') },
    { label: 'Schedule', onClick: () => onNavigateHome('schedule') },
    { label: 'Reviews', onClick: () => onNavigateHome('reviews') },
    { label: 'Contact', onClick: () => onNavigateHome('contact') },
  ];

  return (
    <>
      {/* Slim announcement strip */}
      <div className="bg-charcoal text-white text-xs sm:text-[13px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <p className="truncate font-medium">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 align-middle" />
            Since {info.foundedYear} &bull;{' '}
            {info.offers && info.offers.length > 0
              ? info.offers.slice(0, 2).join(' • ')
              : 'Admissions Open'}
          </p>
          <a
            href={`tel:+91${RAW_MOBILE}`}
            className="hidden sm:inline-flex items-center gap-1.5 shrink-0 font-semibold text-white/90 hover:text-orange-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-primary" />
            {info.mobileDisplay || DISPLAY_MOBILE}
          </a>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
          scrolled ? 'border-b border-line shadow-sm' : 'border-b border-line'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          <div onClick={() => onNavigateHome()} className="cursor-pointer">
            <Logo />
          </div>

          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`text-[14px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  item.active
                    ? 'text-primary font-semibold'
                    : 'text-charcoal hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white font-display font-semibold text-[14px] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" />
              Enquiry
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-line text-charcoal hover:bg-cream transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal/50"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-nav-drawer"
            className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white shadow-xl flex flex-col"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-5 h-[72px] border-b border-line">
              <Logo compact />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-line text-charcoal hover:bg-cream cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 px-5 py-6 flex flex-col gap-1 overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    item.onClick();
                  }}
                  className={`text-left px-3 py-3 rounded-md text-[15px] font-medium border-b border-line/60 last:border-b-0 transition-colors cursor-pointer ${
                    item.active
                      ? 'bg-cream text-primary-dark font-semibold'
                      : 'text-charcoal hover:bg-cream hover:text-primary-dark'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="p-5 border-t border-line bg-cream space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-primary hover:bg-primary-dark text-white font-display font-semibold text-sm transition-colors cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                Enquiry Form
              </button>
              <a
                href={`tel:+91${RAW_MOBILE}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-charcoal/20 bg-white text-charcoal font-display font-semibold text-sm hover:border-primary hover:text-primary-dark transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                Call {DISPLAY_MOBILE}
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
