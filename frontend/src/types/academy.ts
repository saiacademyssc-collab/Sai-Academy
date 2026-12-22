export interface CourseItem {
  id: string;
  name: string;
  summary: string;
  duration?: string;
  badge?: string;
  offer?: string;
  isService?: boolean;
}

export interface SubDomain {
  id: string;
  name: string;
  description: string;
  courses: CourseItem[];
}

export interface CourseDomain {
  id: string;
  slug: string;
  number: string;
  name: string;
  shortName: string;
  wing: string;
  tagline: string;
  description: string;
  bannerOffer?: string;
  imageKey: 'safety' | 'cad' | 'computer' | 'hero' | 'graphics';
  subdomains: SubDomain[];
}

export interface Division {
  number: string;
  name: string;
  subtitle: string;
  description: string;
}

export interface AcademyEmail {
  label: string;
  address: string;
}

export interface ScheduleDay {
  day: string;
  open: string;
  close: string;
  lunch: string;
  isClosed?: boolean;
}

export interface AcademyAbout {
  headline: string;
  unitOf: string;
  foundedYear: number;
  founder: string;
  englishSummary: string;
  englishHighlights: string[];
  tamilSummary: string;
  viewsCount: number;
}

export interface SiteContent {
  announcementText: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroOfferTitle: string;
  heroOfferSubtitle: string;
  offerBandEyebrow: string;
  offerBandHeadline: string;
  offerBandSubtext: string;
  enquiryModalTitle: string;
  enquiryModalOffer: string;
  contactEyebrow: string;
  contactHeadline: string;
  contactSubtext: string;
}

export interface AcademyInfo {
  name: string;
  tagline: string;
  pillars: string[];
  tamilSubtitle: string;
  certification: string;
  foundedYear: number;
  founder: string;
  addressLine1: string;
  addressLine2: string;
  districtLine: string;
  state: string;
  fullAddress: string;
  mapsUrl: string;
  mobile: string;
  mobileDisplay: string;
  landline: string;
  landlineDisplay: string;
  whatsappNumber: string;
  emails: AcademyEmail[];
  offers: string[];
  siteContent?: SiteContent;
  about: AcademyAbout;
  schedule: ScheduleDay[];
}

export interface AcademyOverviewResponse {
  info: AcademyInfo;
  divisions: Division[];
}

export interface DomainsResponse {
  domains: CourseDomain[];
  totalDomains: number;
  totalSubdomains: number;
  totalCourses: number;
}

export interface PublicReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  postedOn: string;
}

export interface ReviewsResponse {
  reviews: PublicReview[];
  averageRating: number;
  totalVotes: number;
}

export interface CreateReviewPayload {
  name: string;
  phone: string;
  rating: number;
  comment: string;
}

export interface CreateReviewResponse {
  review: PublicReview;
  averageRating: number;
  totalVotes: number;
}

export interface InquiryPayload {
  name: string;
  phone: string;
  course: string;
  note?: string;
}

export interface InquiryRecord extends InquiryPayload {
  id: string;
  createdAt: string;
  source: 'website';
}

export interface CreateInquiryResponse {
  inquiry: InquiryRecord;
  whatsappUrl: string;
}
