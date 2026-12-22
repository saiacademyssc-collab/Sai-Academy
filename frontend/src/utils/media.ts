import cadDesignImg from '../assets/cad-design.jpg';
import computerLabImg from '../assets/computer-lab.jpg';
import fireSafetyImg from '../assets/fire-safety.jpg';
import graphicsStudioImg from '../assets/graphics-studio.jpg';
import heroCampusImg from '../assets/hero-campus.jpg';
import type { CourseDomain } from '../types/academy';

export const DOMAIN_IMAGES: Record<CourseDomain['imageKey'], string> = {
  safety: fireSafetyImg,
  cad: cadDesignImg,
  computer: computerLabImg,
  graphics: graphicsStudioImg,
  hero: heroCampusImg,
};

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-classroom',
    src: heroCampusImg,
    title: 'Mentored Classroom Sessions',
    category: 'Campus Learning',
    alt: 'Students collaborating with faculty mentor at SAI Academy classroom',
  },
  {
    id: 'gal-safety',
    src: fireSafetyImg,
    title: 'Fire Extinguisher & Rescue Drills',
    category: 'Fire & Safety',
    alt: 'Practical outdoor fire extinguisher training session with safety gear',
  },
  {
    id: 'gal-cad',
    src: cadDesignImg,
    title: 'Civil, Mech & Architectural CAD Lab',
    category: 'CAD & 3D',
    alt: 'Indian engineering student drafting 2D floor plan and 3D building wireframe on desktop monitor',
  },
  {
    id: 'gal-computer',
    src: computerLabImg,
    title: 'Modern Computer & Accounting Lab',
    category: 'Sun Software College',
    alt: 'Students practicing programming and spreadsheet accounting in bright computer lab',
  },
  {
    id: 'gal-graphics',
    src: graphicsStudioImg,
    title: 'Print, Branding & Photo Studio',
    category: 'Design Studio',
    alt: 'Creative graphic designer desk with printed brochures, business cards, swatches, and DSLR camera',
  },
];
