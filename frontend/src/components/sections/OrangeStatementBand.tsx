import { ClipboardList, Phone } from 'lucide-react';
import type { AcademyInfo } from '../../types/academy';
import {
  DISPLAY_LANDLINE,
  DISPLAY_MOBILE,
  RAW_LANDLINE,
  RAW_MOBILE,
} from '../../utils/whatsapp';
import { Reveal } from '../common/Reveal';

interface OrangeStatementBandProps {
  info: AcademyInfo;
  onOpenEnquiry: () => void;
}

export function OrangeStatementBand({
  info,
  onOpenEnquiry,
}: OrangeStatementBandProps) {
  return (
    <section className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <Reveal variant="fade" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-display font-bold uppercase tracking-[0.16em] text-white/85">
              {info.siteContent?.offerBandEyebrow || 'Exclusive Offers • Limited Seats'}
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.18] tracking-[-0.02em]">
              {info.siteContent?.offerBandHeadline ||
                '35% discount on Safety diplomas & 50% off Spoken English with free study materials.'}
            </h2>
            <p className="text-sm sm:text-[15px] text-white/90">
              {info.siteContent?.offerBandSubtext ||
                'Be a Safety Professional. Be a Life Saver. Build a Better Future at SAI Academy.'}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-charcoal hover:bg-black text-white font-display font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" />
              Enquiry
            </button>
            <div className="flex flex-col gap-2">
              <a
                href={`tel:+91${RAW_MOBILE}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-white text-primary-dark hover:bg-cream font-display font-bold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                {info.mobileDisplay || DISPLAY_MOBILE}
              </a>
              <a
                href={`tel:${RAW_LANDLINE}`}
                className="text-center text-xs font-medium text-white/90 hover:text-white underline-offset-2 hover:underline"
              >
                Office Landline: {info.landlineDisplay || DISPLAY_LANDLINE}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
