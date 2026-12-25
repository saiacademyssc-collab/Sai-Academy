import { randomUUID } from 'node:crypto';
import {
  ACADEMY_INFO,
  COURSE_DOMAINS,
  DIVISIONS,
} from '../data/academy.seed.js';
import { AcademyStoreModel } from '../models/academy.model.js';
import type {
  AcademyInfo,
  CourseDomain,
  CourseItem,
  Division,
  StoreData,
  SubDomain,
} from '../types/academy.js';

const STORE_KEY = 'primary';
const CURRENT_CATALOG_VERSION = 2;

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `item-${randomUUID().slice(0, 6)}`
  );
}

export async function seedStoreIfEmpty(): Promise<void> {
  const existing = await AcademyStoreModel.findOne({ key: STORE_KEY }).lean();
  if (!existing) {
    await AcademyStoreModel.create({
      key: STORE_KEY,
      info: structuredClone(ACADEMY_INFO),
      divisions: structuredClone(DIVISIONS),
      domains: structuredClone(COURSE_DOMAINS),
      catalogVersion: CURRENT_CATALOG_VERSION,
      updatedAt: new Date(),
    });
    console.log('[mongodb] seeded initial academy_store document');
    return;
  }

  // One-time safe v2 catalog migration for existing MongoDB deployments:
  // - Removes Bachelor's & Master's degree courses
  // - Adds the 4 requested Diploma courses (Electrical/Electronics, Technical Training, Business Admin, Hotel Management)
  // - Updates tagline to "Sun Software College • Since 2001"
  if ((existing.catalogVersion ?? 1) < CURRENT_CATALOG_VERSION) {
    const domains = structuredClone(existing.domains || []);
    const info = structuredClone(existing.info);
    const divisions = structuredClone(existing.divisions || []);

    info.tagline = ACADEMY_INFO.tagline;
    if (info.about?.englishHighlights) {
      info.about.englishHighlights = info.about.englishHighlights.map((h) =>
        h.toLowerCase().includes('bachelor') || h.toLowerCase().includes('master')
          ? 'Wide pathway from foundational skills to career diplomas and PG diplomas'
          : h
      );
    }

    const firstDiv = divisions.find((d) => d.number === '01');
    if (firstDiv) {
      firstDiv.description = DIVISIONS[0].description;
    }

    // 1. Remove Bachelor's & Master's from Fire & Safety domain
    const safetyDomain = domains.find((d) => d.id === 'fire-safety' || d.slug === 'fire-safety');
    if (safetyDomain) {
      safetyDomain.description = COURSE_DOMAINS[0].description;
      safetyDomain.subdomains = safetyDomain.subdomains
        .filter(
          (sd) =>
            sd.id !== 'safety-degrees' &&
            !/bachelor|master/i.test(sd.name)
        )
        .map((sd) => ({
          ...sd,
          courses: sd.courses.filter(
            (c) =>
              c.id !== 'bachelor-afsm' &&
              c.id !== 'master-afsm' &&
              !/bachelor|master/i.test(c.name)
          ),
        }))
        .filter((sd) => sd.courses.length > 0);
    }

    // 2. Add Electrical/Electronics & Technical Training diplomas to Domain 05
    const techSeedDomain = COURSE_DOMAINS.find((d) => d.id === 'hardware-technical');
    const techDomain = domains.find((d) => d.id === 'hardware-technical' || d.slug === 'hardware-technical');
    if (techDomain && techSeedDomain) {
      const seedSub = techSeedDomain.subdomains.find((s) => s.id === 'tech-service');
      const targetSub = techDomain.subdomains.find((s) => s.id === 'tech-service');
      if (seedSub && targetSub) {
        targetSub.name = seedSub.name;
        targetSub.description = seedSub.description;
        for (const id of ['daee', 'dttc']) {
          const courseToAdd = seedSub.courses.find((c) => c.id === id);
          if (courseToAdd && !targetSub.courses.some((c) => c.id === id)) {
            targetSub.courses.unshift(structuredClone(courseToAdd));
          }
        }
      }
    }

    // 3. Add Applied Business Administration & Hotel Management diplomas to Domain 07
    const mgmtSeedDomain = COURSE_DOMAINS.find((d) => d.id === 'management-aviation');
    const mgmtDomain = domains.find((d) => d.id === 'management-aviation' || d.slug === 'management-aviation');
    if (mgmtDomain && mgmtSeedDomain) {
      mgmtDomain.name = mgmtSeedDomain.name;
      mgmtDomain.shortName = mgmtSeedDomain.shortName;
      mgmtDomain.tagline = mgmtSeedDomain.tagline;
      mgmtDomain.description = mgmtSeedDomain.description;
      const seedSub = mgmtSeedDomain.subdomains.find((s) => s.id === 'mgmt-streams');
      const targetSub = mgmtDomain.subdomains.find((s) => s.id === 'mgmt-streams');
      if (seedSub && targetSub) {
        targetSub.name = seedSub.name;
        targetSub.description = seedSub.description;
        for (const id of ['dhm', 'daba']) {
          const courseToAdd = seedSub.courses.find((c) => c.id === id);
          if (courseToAdd && !targetSub.courses.some((c) => c.id === id)) {
            targetSub.courses.unshift(structuredClone(courseToAdd));
          }
        }
      }
    }

    await AcademyStoreModel.findOneAndUpdate(
      { key: STORE_KEY },
      {
        $set: {
          info,
          divisions,
          domains,
          catalogVersion: CURRENT_CATALOG_VERSION,
          updatedAt: new Date(),
        },
      }
    );
    console.log('[mongodb] migrated academy_store to catalogVersion=2');
  }
}

export async function getStore(): Promise<StoreData> {
  let doc = await AcademyStoreModel.findOne({ key: STORE_KEY }).lean();
  if (!doc) {
    await seedStoreIfEmpty();
    doc = await AcademyStoreModel.findOne({ key: STORE_KEY }).lean();
  }
  if (!doc) {
    throw new Error('Failed to load academy store from MongoDB.');
  }
  // Ensure newly added siteContent keys always exist on legacy documents
  const mergedInfo: AcademyInfo = {
    ...doc.info,
    siteContent: {
      ...ACADEMY_INFO.siteContent!,
      ...(doc.info.siteContent ?? {}),
    },
  };
  return {
    info: mergedInfo,
    divisions: doc.divisions,
    domains: doc.domains,
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

export async function saveStore(data: StoreData): Promise<StoreData> {
  const updatedAt = new Date();
  const cleanInfo = structuredClone(data.info);
  const cleanDivisions = structuredClone(data.divisions);
  const cleanDomains = structuredClone(data.domains);

  await AcademyStoreModel.findOneAndUpdate(
    { key: STORE_KEY },
    {
      $set: {
        info: cleanInfo,
        divisions: cleanDivisions,
        domains: cleanDomains,
        updatedAt,
      },
    },
    { upsert: true, new: true }
  );
  return {
    info: cleanInfo,
    divisions: cleanDivisions,
    domains: cleanDomains,
    updatedAt: updatedAt.toISOString(),
  };
}

export async function updateAcademyInfo(
  patch: Partial<AcademyInfo>
): Promise<AcademyInfo> {
  const store = await getStore();
  store.info = {
    ...store.info,
    ...patch,
    about: patch.about
      ? { ...store.info.about, ...patch.about }
      : store.info.about,
    siteContent: patch.siteContent
      ? {
          ...ACADEMY_INFO.siteContent!,
          ...(store.info.siteContent ?? {}),
          ...patch.siteContent,
        }
      : store.info.siteContent,
  };
  await saveStore(store);
  return store.info;
}

export async function updateDivisions(
  divisions: Division[]
): Promise<Division[]> {
  const store = await getStore();
  store.divisions = divisions;
  await saveStore(store);
  return store.divisions;
}

export async function createDomain(
  input: Omit<CourseDomain, 'id' | 'slug' | 'subdomains'> & { slug?: string }
): Promise<CourseDomain> {
  const store = await getStore();
  const slug = slugify(input.slug || input.shortName || input.name);
  if (store.domains.some((d) => d.slug === slug)) {
    throw new Error(`A domain with slug "${slug}" already exists.`);
  }
  const domain: CourseDomain = {
    id: slug,
    slug,
    number: input.number || String(store.domains.length + 1).padStart(2, '0'),
    name: input.name,
    shortName: input.shortName || input.name,
    wing: input.wing || 'SAI Academy',
    tagline: input.tagline || '',
    description: input.description || '',
    bannerOffer: input.bannerOffer || undefined,
    imageKey: input.imageKey || 'hero',
    subdomains: [],
  };
  store.domains.push(domain);
  await saveStore(store);
  return domain;
}

export async function updateDomain(
  domainId: string,
  patch: Partial<Omit<CourseDomain, 'id' | 'subdomains'>>
): Promise<CourseDomain> {
  const store = await getStore();
  const domain = store.domains.find(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (!domain) throw new NotFoundError(`Domain "${domainId}" not found.`);

  Object.assign(domain, {
    ...patch,
    bannerOffer:
      patch.bannerOffer === ''
        ? undefined
        : patch.bannerOffer ?? domain.bannerOffer,
  });
  await saveStore(store);
  return domain;
}

export async function deleteDomain(domainId: string): Promise<void> {
  const store = await getStore();
  const idx = store.domains.findIndex(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (idx === -1) throw new NotFoundError(`Domain "${domainId}" not found.`);
  store.domains.splice(idx, 1);
  await saveStore(store);
}

export async function createSubdomain(
  domainId: string,
  input: { name: string; description?: string }
): Promise<SubDomain> {
  const store = await getStore();
  const domain = store.domains.find(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (!domain) throw new NotFoundError(`Domain "${domainId}" not found.`);

  const id = `${slugify(input.name)}-${randomUUID().slice(0, 4)}`;
  const subdomain: SubDomain = {
    id,
    name: input.name,
    description: input.description || '',
    courses: [],
  };
  domain.subdomains.push(subdomain);
  await saveStore(store);
  return subdomain;
}

export async function updateSubdomain(
  domainId: string,
  subdomainId: string,
  patch: { name?: string; description?: string }
): Promise<SubDomain> {
  const store = await getStore();
  const domain = store.domains.find(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (!domain) throw new NotFoundError(`Domain "${domainId}" not found.`);
  const sub = domain.subdomains.find((s) => s.id === subdomainId);
  if (!sub) throw new NotFoundError(`Sub-domain "${subdomainId}" not found.`);

  if (patch.name !== undefined) sub.name = patch.name;
  if (patch.description !== undefined) sub.description = patch.description;
  await saveStore(store);
  return sub;
}

export async function deleteSubdomain(
  domainId: string,
  subdomainId: string
): Promise<void> {
  const store = await getStore();
  const domain = store.domains.find(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (!domain) throw new NotFoundError(`Domain "${domainId}" not found.`);
  const idx = domain.subdomains.findIndex((s) => s.id === subdomainId);
  if (idx === -1)
    throw new NotFoundError(`Sub-domain "${subdomainId}" not found.`);
  domain.subdomains.splice(idx, 1);
  await saveStore(store);
}

export async function createCourse(
  domainId: string,
  subdomainId: string,
  input: Omit<CourseItem, 'id'>
): Promise<CourseItem> {
  const store = await getStore();
  const domain = store.domains.find(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (!domain) throw new NotFoundError(`Domain "${domainId}" not found.`);
  const sub = domain.subdomains.find((s) => s.id === subdomainId);
  if (!sub) throw new NotFoundError(`Sub-domain "${subdomainId}" not found.`);

  const course: CourseItem = {
    id: `${slugify(input.name)}-${randomUUID().slice(0, 4)}`,
    name: input.name,
    summary: input.summary || '',
    ...(input.duration ? { duration: input.duration } : {}),
    ...(input.badge ? { badge: input.badge } : {}),
    ...(input.offer ? { offer: input.offer } : {}),
    ...(input.isService ? { isService: true } : {}),
  };
  sub.courses.push(course);
  await saveStore(store);
  return course;
}

export async function updateCourse(
  domainId: string,
  subdomainId: string,
  courseId: string,
  patch: Partial<Omit<CourseItem, 'id'>>
): Promise<CourseItem> {
  const store = await getStore();
  const domain = store.domains.find(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (!domain) throw new NotFoundError(`Domain "${domainId}" not found.`);
  const sub = domain.subdomains.find((s) => s.id === subdomainId);
  if (!sub) throw new NotFoundError(`Sub-domain "${subdomainId}" not found.`);
  const course = sub.courses.find((c) => c.id === courseId);
  if (!course) throw new NotFoundError(`Course "${courseId}" not found.`);

  if (patch.name !== undefined) course.name = patch.name;
  if (patch.summary !== undefined) course.summary = patch.summary;
  if (patch.duration !== undefined) {
    if (patch.duration === '') delete course.duration;
    else course.duration = patch.duration;
  }
  if (patch.badge !== undefined) {
    if (patch.badge === '') delete course.badge;
    else course.badge = patch.badge;
  }
  if (patch.offer !== undefined) {
    if (patch.offer === '') delete course.offer;
    else course.offer = patch.offer;
  }
  if (patch.isService !== undefined) {
    if (patch.isService) course.isService = true;
    else delete course.isService;
  }

  await saveStore(store);
  return course;
}

export async function deleteCourse(
  domainId: string,
  subdomainId: string,
  courseId: string
): Promise<void> {
  const store = await getStore();
  const domain = store.domains.find(
    (d) => d.id === domainId || d.slug === domainId
  );
  if (!domain) throw new NotFoundError(`Domain "${domainId}" not found.`);
  const sub = domain.subdomains.find((s) => s.id === subdomainId);
  if (!sub) throw new NotFoundError(`Sub-domain "${subdomainId}" not found.`);
  const idx = sub.courses.findIndex((c) => c.id === courseId);
  if (idx === -1) throw new NotFoundError(`Course "${courseId}" not found.`);
  sub.courses.splice(idx, 1);
  await saveStore(store);
}
