import { getStore } from './store.service.js';
import type {
  AcademyOverviewResponse,
  CourseDomain,
  CourseItem,
  DomainsResponse,
} from '../types/academy.js';

export async function getAcademyOverview(): Promise<AcademyOverviewResponse> {
  const store = await getStore();
  return {
    info: store.info,
    divisions: store.divisions,
  };
}

export async function getDomains(filters?: {
  domain?: string;
  subdomain?: string;
  query?: string;
}): Promise<DomainsResponse> {
  const store = await getStore();
  const domainFilter = filters?.domain?.trim().toLowerCase() ?? '';
  const subdomainFilter = filters?.subdomain?.trim().toLowerCase() ?? '';
  const query = filters?.query?.trim().toLowerCase() ?? '';

  let filtered: CourseDomain[] = store.domains;

  if (domainFilter && domainFilter !== 'all') {
    filtered = filtered.filter(
      (d) =>
        d.slug.toLowerCase() === domainFilter ||
        d.id.toLowerCase() === domainFilter
    );
  }

  filtered = filtered
    .map((domain) => {
      let subdomains = domain.subdomains;

      if (subdomainFilter && subdomainFilter !== 'all') {
        subdomains = subdomains.filter(
          (sd) =>
            sd.id.toLowerCase() === subdomainFilter ||
            sd.name.toLowerCase() === subdomainFilter
        );
      }

      if (query.length > 0) {
        subdomains = subdomains
          .map((sd) => ({
            ...sd,
            courses: sd.courses.filter(
              (c) =>
                c.name.toLowerCase().includes(query) ||
                c.summary.toLowerCase().includes(query) ||
                sd.name.toLowerCase().includes(query) ||
                domain.name.toLowerCase().includes(query) ||
                (c.badge?.toLowerCase().includes(query) ?? false)
            ),
          }))
          .filter((sd) => sd.courses.length > 0);
      }

      return { ...domain, subdomains };
    })
    .filter((domain) => domain.subdomains.length > 0);

  const totalSubdomains = filtered.reduce(
    (sum, d) => sum + d.subdomains.length,
    0
  );
  const totalCourses = filtered.reduce(
    (sum, d) =>
      sum + d.subdomains.reduce((inner, sd) => inner + sd.courses.length, 0),
    0
  );

  return {
    domains: filtered,
    totalDomains: filtered.length,
    totalSubdomains,
    totalCourses,
  };
}

export async function getDesignServices(): Promise<CourseItem[]> {
  const store = await getStore();
  const graphicsDomain = store.domains.find((d) => d.id === 'graphics-design');
  if (!graphicsDomain) return [];
  return graphicsDomain.subdomains.flatMap((sd) => sd.courses);
}
