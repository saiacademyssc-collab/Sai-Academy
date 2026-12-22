import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ACADEMY_INFO,
  COURSE_DOMAINS,
  DIVISIONS,
  SEED_REVIEWS,
} from '../data/fallbackData';
import { academyApi, HAS_REMOTE_API } from '../services/api';
import type {
  AcademyInfo,
  CourseDomain,
  Division,
  PublicReview,
} from '../types/academy';

export interface AcademyState {
  info: AcademyInfo;
  divisions: Division[];
  domains: CourseDomain[];
  reviews: PublicReview[];
  averageRating: number;
  totalVotes: number;
  inquiryOptions: string[];
  apiConnected: boolean;
  refresh: () => Promise<void>;
  addReviewLocal: (review: PublicReview, avg: number, total: number) => void;
}

export function useAcademyData(): AcademyState {
  const [info, setInfo] = useState<AcademyInfo>(ACADEMY_INFO);
  const [divisions, setDivisions] = useState<Division[]>(DIVISIONS);
  const [domains, setDomains] = useState<CourseDomain[]>(COURSE_DOMAINS);
  const [reviews, setReviews] = useState<PublicReview[]>(SEED_REVIEWS);
  const [averageRating, setAverageRating] = useState<number>(4.0);
  const [totalVotes, setTotalVotes] = useState<number>(SEED_REVIEWS.length);
  const [apiConnected, setApiConnected] = useState(false);

  const refresh = useCallback(async () => {
    if (!HAS_REMOTE_API) {
      return;
    }

    try {
      const [overview, domainsRes, reviewsRes] = await Promise.all([
        academyApi.getOverview(),
        academyApi.getDomains(),
        academyApi.getReviews(),
      ]);
      setInfo(overview.info);
      setDivisions(overview.divisions);
      setDomains(domainsRes.domains);
      setReviews(reviewsRes.reviews);
      setAverageRating(reviewsRes.averageRating);
      setTotalVotes(reviewsRes.totalVotes);
      setApiConnected(true);
    } catch {
      setApiConnected(false);
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Re-sync automatically when visitor returns to tab (so Admin changes appear right away!)
  useEffect(() => {
    if (!HAS_REMOTE_API) return;

    const onFocus = () => {
      void refresh();
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void refresh();
      }
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [refresh]);

  const addReviewLocal = useCallback(
    (review: PublicReview, avg: number, total: number) => {
      setReviews((prev) => [review, ...prev]);
      setAverageRating(avg);
      setTotalVotes(total);
    },
    []
  );

  const inquiryOptions = useMemo(() => {
    const items: string[] = [];
    for (const domain of domains) {
      for (const subdomain of domain.subdomains) {
        for (const course of subdomain.courses) {
          items.push(`${course.name} (${domain.shortName})`);
        }
      }
    }
    return items;
  }, [domains]);

  return {
    info,
    divisions,
    domains,
    reviews,
    averageRating,
    totalVotes,
    inquiryOptions,
    apiConnected,
    refresh,
    addReviewLocal,
  };
}
