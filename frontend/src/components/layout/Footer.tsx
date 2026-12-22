import { ClipboardList, Mail, MapPin, Phone } from 'lucide-react';
import type { AcademyInfo } from '../../types/academy';
import {
  DISPLAY_LANDLINE,
  DISPLAY_MOBILE,
  RAW_LANDLINE,
  RAW_MOBILE,
} from '../../utils/whatsapp';
import { Logo } from '../common/Logo';

interface FooterProps {
  info: AcademyInfo;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourses: (domainSlug?: string) => void;
  onOpenEnquiry: () => void;
}

export function Footer({
  info,
  onNavigateHome,
  onNavigateCourses,
  onOpenEnquiry,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <div onClick={() => onNavigateHome()} className="cursor-pointer inline-block">
              <Logo variant="light" />
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {info.tamilSubtitle} &mdash; Unit of Sun Software College (Since{' '}
              {info.foundedYear}), promoted by {info.founder}. {info.certification}.
            </p>
            <p className="text-xs font-display font-semibold tracking-wider text-orange-300 uppercase">
              {info.pillars.join('  |  ')}
            </p>
          </div>

          {/* Course domain quick links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-white/60">
              Domains
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCourses('fire-safety')}
                  className="hover:text-orange-300 transition-colors cursor-pointer"
                >
                  Fire &amp; Safety
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCourses('cad-engineering')}
                  className="hover:text-orange-300 transition-colors cursor-pointer"
                >
                  CAD &amp; 3D Modeling
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCourses('computer-software')}
                  className="hover:text-orange-300 transition-colors cursor-pointer"
                >
                  Computer &amp; IT
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCourses('accounting-business')}
                  className="hover:text-orange-300 transition-colors cursor-pointer"
                >
                  Accounting &amp; Tally
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCourses('animation-multimedia')}
                  className="hover:text-orange-300 transition-colors cursor-pointer"
                >
                  Animation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCourses('graphics-design')}
                  className="hover:text-orange-300 transition-colors cursor-pointer"
                >
                  Design Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Emails & phone */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-white/60">
              Contact &amp; Email
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a
                    href={`tel:+91${RAW_MOBILE}`}
                    className="block hover:text-orange-300 transition-colors font-medium"
                  >
                    {DISPLAY_MOBILE}
                  </a>
                  <a
                    href={`tel:${RAW_LANDLINE}`}
                    className="block hover:text-orange-300 transition-colors text-white/75"
                  >
                    {DISPLAY_LANDLINE}
                  </a>
                </div>
              </li>
              {info.emails.map((item) => (
                <li key={item.address} className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-white/55">
                      {item.label}
                    </span>
                    <a
                      href={`mailto:${item.address}`}
                      className="break-all hover:text-orange-300 transition-colors text-[13px]"
                    >
                      {item.address}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-white/60">
              Campus Location
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-white/85">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {info.addressLine1}
                <br />
                {info.addressLine2}
                <br />
                {info.districtLine}
                <br />
                {info.state}
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                Enquiry Form
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            &copy; {year} SAI Academy &amp; Sun Software College, Mayiladuthurai. All rights reserved.
          </p>
          <p>Empowering Minds, Transforming Futures &middot; Est. {info.foundedYear}</p>
        </div>
      </div>
    </footer>
  );
}
