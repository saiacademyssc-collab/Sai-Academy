import type {
  AcademyOverviewResponse,
  CreateInquiryResponse,
  CreateReviewPayload,
  CreateReviewResponse,
  DomainsResponse,
  InquiryPayload,
  ReviewsResponse,
} from '../types/academy';

const RAW_API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').trim();

/**
 * In local development, default to `/api/v1` (proxied by Vite to http://127.0.0.1:5000).
 * In production builds (e.g., Cloudflare Pages), require an explicit VITE_API_BASE_URL
 * so static deployments never fire doomed `/api/v1/*` requests against index.html.
 */
export const HAS_REMOTE_API =
  RAW_API_BASE_URL.length > 0 || import.meta.env.DEV;

const API_BASE_URL = (
  RAW_API_BASE_URL.length > 0 ? RAW_API_BASE_URL : '/api/v1'
).replace(/\/$/, '');

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  if (!HAS_REMOTE_API) {
    throw new Error('Backend API URL is not configured.');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  const contentType = response.headers.get('content-type') || '';

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    if (contentType.includes('application/json')) {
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
    }
    throw new Error(message);
  }

  if (!contentType.includes('application/json')) {
    throw new Error('API returned a non-JSON response.');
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
