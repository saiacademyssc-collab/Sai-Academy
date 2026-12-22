import type {
  AcademyOverviewResponse,
  CreateInquiryResponse,
  CreateReviewPayload,
  CreateReviewResponse,
  DomainsResponse,
  InquiryPayload,
  ReviewsResponse,
} from '../types/academy';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '/api/v1';

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      if (data?.error?.details?.length) {
        message = data.error.details.join(' ');
      } else if (data?.error?.message) {
        message = data.error.message;
      }
    } catch {
      // Keep default status message
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export const academyApi = {
  getOverview(): Promise<AcademyOverviewResponse> {
    return fetchJson<AcademyOverviewResponse>('/academy');
  },

  getDomains(params?: {
    domain?: string;
    subdomain?: string;
    query?: string;
  }): Promise<DomainsResponse> {
    const search = new URLSearchParams();
    if (params?.domain && params.domain !== 'all') {
      search.set('domain', params.domain);
    }
    if (params?.subdomain && params.subdomain !== 'all') {
      search.set('subdomain', params.subdomain);
    }
    if (params?.query && params.query.trim()) {
      search.set('q', params.query.trim());
    }
    const qs = search.toString();
    return fetchJson<DomainsResponse>(`/domains${qs ? `?${qs}` : ''}`);
  },

  getReviews(): Promise<ReviewsResponse> {
    return fetchJson<ReviewsResponse>('/reviews');
  },

  submitReview(payload: CreateReviewPayload): Promise<CreateReviewResponse> {
    return fetchJson<CreateReviewResponse>('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  submitInquiry(payload: InquiryPayload): Promise<CreateInquiryResponse> {
    return fetchJson<CreateInquiryResponse>('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
