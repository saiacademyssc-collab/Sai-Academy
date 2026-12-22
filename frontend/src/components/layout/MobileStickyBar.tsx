import { ClipboardList, Phone } from 'lucide-react';
import { RAW_MOBILE } from '../../utils/whatsapp';

interface MobileStickyBarProps {
  onOpenEnquiry: () => void;
}

export function MobileStickyBar({ onOpenEnquiry }: MobileStickyBarProps) {
  return (
    <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white border-t border-line px-3 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`tel:+91${RAW_MOBILE}`}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-md border border-charcoal text-charcoal font-display font-semibold text-sm active:bg-cream"
        >
          <Phone className="w-4 h-4 text-primary" />
          Call Now
        </a>
        <button
          type="button"
          onClick={onOpenEnquiry}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-md bg-primary text-white font-display font-semibold text-sm active:bg-primary-dark cursor-pointer"
        >
          <ClipboardList className="w-4 h-4" />
          Enquiry
        </button>
      </div>
    </div>
  );
}
