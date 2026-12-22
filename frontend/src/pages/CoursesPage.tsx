import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  FolderOpen,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import type { CourseDomain } from '../types/academy';
import { DOMAIN_IMAGES } from '../utils/media';
import {
  buildWhatsAppCourseUrl,
  buildWhatsAppServiceUrl,
  DISPLAY_MOBILE,
} from '../utils/whatsapp';

interface CoursesPageProps {
  domains: CourseDomain[];
  initialDomainSlug: string;
  onSelectDomain: (domainSlug: string) => void;
  onBackHome: (sectionId?: string) => void;
  onOpenEnquiry: () => void;
}

interface SearchSuggestion {
  key: string;
  type: 'domain' | 'subdomain' | 'course';
  label: string;
  meta: string;
  domainSlug: string;
  subdomainId?: string;
  queryText: string;
  score: number;
}

const POPULAR_TERMS = [
  'AutoCAD',
  'Python',
  'Tally Prime',
  'Fire & Safety',
  'Spoken English',
  'STAAD Pro',
  'CCTV',
  'Animation',
];

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-orange-100 text-primary-dark font-semibold rounded-[2px] px-0.5">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function CoursesPage({
  domains,
  initialDomainSlug,
  onSelectDomain,
  onBackHome,
  onOpenEnquiry,
}: CoursesPageProps) {
  const [activeDomainSlug, setActiveDomainSlug] = useState(initialDomainSlug || 'all');
  const [activeSubdomainId, setActiveSubdomainId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveDomainSlug(initialDomainSlug || 'all');
    setActiveSubdomainId('all');
  }, [initialDomainSlug]);

  useEffect(() => {
    if (!suggestOpen) return;
    const onOutsideClick = (event: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(event.target as Node)
      ) {
        setSuggestOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, [suggestOpen]);

  const activeDomainObj = useMemo(
    () =>
      activeDomainSlug === 'all'
        ? null
        : domains.find((d) => d.slug === activeDomainSlug) ?? null,
    [domains, activeDomainSlug]
  );

  // Build smart ranked autocomplete suggestions across all Domains, Sub-domains & Courses
  const suggestions = useMemo<SearchSuggestion[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const items: SearchSuggestion[] = [];
    const rankText = (text: string): number => {
      const lower = text.toLowerCase();
      if (lower.startsWith(q)) return 3;
      if (lower.split(/[\s/&()\-]+/).some((word) => word.startsWith(q))) return 2;
      if (lower.includes(q)) return 1;
      return 0;
    };

    for (const domain of domains) {
      const domainScore = rankText(domain.name) || rankText(domain.shortName);
      if (domainScore > 0) {
        items.push({
          key: `dom-${domain.id}`,
          type: 'domain',
          label: domain.name,
          meta: 'Domain',
          domainSlug: domain.slug,
          queryText: '',
          score: domainScore + 0.4,
        });
      }

      for (const sd of domain.subdomains) {
        const sdScore = rankText(sd.name);
        if (sdScore > 0) {
          items.push({
            key: `sub-${sd.id}`,
            type: 'subdomain',
            label: sd.name,
            meta: `${domain.shortName} · Sub-domain`,
            domainSlug: domain.slug,
            subdomainId: sd.id,
            queryText: '',
            score: sdScore + 0.2,
          });
        }

        for (const course of sd.courses) {
          const courseScore =
            rankText(course.name) || (course.badge ? rankText(course.badge) : 0);
          if (courseScore > 0) {
            items.push({
              key: `crs-${course.id}`,
              type: 'course',
              label: course.name,
              meta: `${domain.shortName} · ${course.isService ? 'Service' : 'Course'}`,
              domainSlug: domain.slug,
              subdomainId: sd.id,
              queryText: course.name,
              score: courseScore,
            });
          }
        }
      }
    }

    return items
      .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label))
      .slice(0, 8);
  }, [domains, searchQuery]);

  const filteredDomains = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return domains
      .filter(
        (domain) =>
          activeDomainSlug === 'all' || domain.slug === activeDomainSlug
      )
      .map((domain) => {
        const subdomains = domain.subdomains
          .filter(
            (sd) =>
              activeSubdomainId === 'all' || sd.id === activeSubdomainId
          )
          .map((sd) => {
            if (!query) return sd;
            const matchedCourses = sd.courses.filter(
              (c) =>
                c.name.toLowerCase().includes(query) ||
                c.summary.toLowerCase().includes(query) ||
                sd.name.toLowerCase().includes(query) ||
                domain.name.toLowerCase().includes(query) ||
                (c.badge?.toLowerCase().includes(query) ?? false) ||
                (c.offer?.toLowerCase().includes(query) ?? false)
            );
            return { ...sd, courses: matchedCourses };
          })
          .filter((sd) => sd.courses.length > 0);

        return { ...domain, subdomains };
      })
      .filter((domain) => domain.subdomains.length > 0);
  }, [domains, activeDomainSlug, activeSubdomainId, searchQuery]);

  const totals = useMemo(() => {
    let subdomainCount = 0;
    let courseCount = 0;
    for (const domain of filteredDomains) {
      subdomainCount += domain.subdomains.length;
      for (const sd of domain.subdomains) {
        courseCount += sd.courses.length;
      }
    }
    return { domainCount: filteredDomains.length, subdomainCount, courseCount };
  }, [filteredDomains]);

  const handleDomainClick = (slug: string) => {
    setActiveDomainSlug(slug);
    setActiveSubdomainId('all');
    onSelectDomain(slug);
  };

  const applySuggestion = (item: SearchSuggestion) => {
    if (item.type === 'domain') {
      setSearchQuery('');
      setActiveDomainSlug(item.domainSlug);
      setActiveSubdomainId('all');
      onSelectDomain(item.domainSlug);
    } else if (item.type === 'subdomain') {
      setSearchQuery('');
      setActiveDomainSlug(item.domainSlug);
      setActiveSubdomainId(item.subdomainId || 'all');
      onSelectDomain(item.domainSlug);
    } else {
      setActiveDomainSlug('all');
      setActiveSubdomainId('all');
      setSearchQuery(item.queryText);
    }
    setSuggestOpen(false);
    setHighlightedIdx(-1);
  };

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!suggestOpen) return;
    if (e.key === 'Escape') {
      setSuggestOpen(false);
      setHighlightedIdx(-1);
      return;
    }
    if (suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1
      );
    } else if (e.key === 'Enter' && highlightedIdx >= 0) {
      e.preventDefault();
      applySuggestion(suggestions[highlightedIdx]);
    }
  };

  return (
    <div className="bg-white min-h-[70vh] animate-fade-in">
      {/* Page header */}
      <section className="bg-charcoal text-white border-b border-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/70 mb-6">
            <button
              type="button"
              onClick={() => onBackHome()}
              className="inline-flex items-center gap-1.5 hover:text-orange-300 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-orange-300 font-semibold">Courses</span>
            {activeDomainObj && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <span className="text-white">{activeDomainObj.shortName}</span>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-orange-300">
                Complete Course Directory &middot; Domain &amp; Sub-Domain View
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-[-0.02em]">
                {activeDomainObj
                  ? activeDomainObj.name
                  : 'All Courses & Training Programs'}
              </h1>
              <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                {activeDomainObj
                  ? activeDomainObj.description
                  : 'Browse every course offered at SAI Academy & Sun Software College organized by career domain and sub-domain. Click any course to enquire directly on WhatsApp.'}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4 text-xs">
              <div className="px-4 py-3 rounded-lg bg-white/10 border border-white/10">
                <p className="font-display font-extrabold text-xl text-white tabular-nums">
                  {totals.domainCount}
                </p>
                <p className="text-white/70 mt-0.5">
                  {totals.domainCount === 1 ? 'Domain' : 'Domains'}
                </p>
              </div>
              <div className="px-4 py-3 rounded-lg bg-white/10 border border-white/10">
                <p className="font-display font-extrabold text-xl text-white tabular-nums">
                  {totals.subdomainCount}
                </p>
                <p className="text-white/70 mt-0.5">Sub-domains</p>
              </div>
              <div className="px-4 py-3 rounded-lg bg-primary text-white">
                <p className="font-display font-extrabold text-xl tabular-nums">
                  {totals.courseCount}
                </p>
                <p className="text-white/90 mt-0.5">Programs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-[72px] z-30 bg-white border-b border-line shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
            {/* Horizontal domain pills */}
            <div
              role="tablist"
              aria-label="Filter courses by domain"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDomainSlug === 'all'}
                onClick={() => handleDomainClick('all')}
                className={`shrink-0 px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-display font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeDomainSlug === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-cream text-charcoal hover:bg-orange-100 border border-line-warm'
                }`}
              >
                All Domains
              </button>
              {domains.map((domain) => {
                const isSelected = activeDomainSlug === domain.slug;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleDomainClick(domain.slug)}
                    className={`shrink-0 px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-display font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-primary text-white'
                        : 'bg-white text-charcoal-soft hover:bg-cream border border-line'
                    }`}
                  >
                    {domain.shortName}
                  </button>
                );
              })}
            </div>

            {/* Search input with smart autocomplete suggestions (single clean X button) */}
            <div ref={searchWrapRef} className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                role="combobox"
                aria-expanded={suggestOpen}
                aria-autocomplete="list"
                aria-controls="course-search-suggestions"
                value={searchQuery}
                onFocus={() => setSuggestOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSuggestOpen(true);
                  setHighlightedIdx(-1);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search AutoCAD, Python, Tally..."
                aria-label="Search courses across all domains"
                className="w-full pl-9 pr-9 py-2 rounded-md border border-line bg-white text-sm text-charcoal placeholder:text-muted focus:border-primary focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setHighlightedIdx(-1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal cursor-pointer p-0.5"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Autocomplete Suggestions Dropdown */}
              {suggestOpen && (
                <div
                  id="course-search-suggestions"
                  role="listbox"
                  className="absolute left-0 right-0 mt-1.5 z-50 rounded-lg border border-line bg-white shadow-xl overflow-hidden"
                >
                  {searchQuery.trim().length === 0 ? (
                    <div className="p-3 space-y-2">
                      <p className="text-[10.5px] font-display font-bold uppercase tracking-[0.12em] text-muted">
                        Popular Searches
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {POPULAR_TERMS.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setActiveDomainSlug('all');
                              setActiveSubdomainId('all');
                              setSearchQuery(term);
                              setSuggestOpen(false);
                            }}
                            className="px-2.5 py-1 rounded text-xs font-medium bg-cream border border-line-warm text-charcoal hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : suggestions.length > 0 ? (
                    <div className="max-h-72 overflow-y-auto divide-y divide-line/60">
                      <p className="px-3 py-1.5 text-[10.5px] font-display font-bold uppercase tracking-[0.12em] text-muted bg-cream/60">
                        Suggestions ({suggestions.length})
                      </p>
                      {suggestions.map((item, idx) => {
                        const isActive = idx === highlightedIdx;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setHighlightedIdx(idx)}
                            onClick={() => applySuggestion(item)}
                            className={`w-full px-3 py-2.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                              isActive ? 'bg-cream' : 'hover:bg-cream/70'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              {item.type === 'course' ? (
                                <Search className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                              ) : (
                                <FolderOpen className="w-3.5 h-3.5 text-charcoal-soft shrink-0 mt-0.5" />
                              )}
                              <div className="min-w-0">
                                <p className="text-[13.5px] text-charcoal truncate">
                                  {highlightMatch(item.label, searchQuery)}
                                </p>
                                <p className="text-[11px] text-muted truncate">
                                  {item.meta}
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-muted shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="px-3.5 py-4 text-xs text-muted">
                      No matching courses for &ldquo;{searchQuery}&rdquo;. Try AutoCAD, Python, Tally, or Safety.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sub-domain filter row when a single domain is selected */}
          {activeDomainObj && activeDomainObj.subdomains.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-line/70">
              <span className="text-[11px] font-display font-bold uppercase tracking-wider text-muted shrink-0 mr-1">
                Sub-domains:
              </span>
              <button
                type="button"
                onClick={() => setActiveSubdomainId('all')}
                className={`shrink-0 px-3 py-1 rounded text-xs font-display font-semibold cursor-pointer transition-colors ${
                  activeSubdomainId === 'all'
                    ? 'bg-charcoal text-white'
                    : 'bg-gray-100 text-charcoal-soft hover:bg-gray-200'
                }`}
              >
                All ({activeDomainObj.subdomains.reduce((s, sd) => s + sd.courses.length, 0)})
              </button>
              {activeDomainObj.subdomains.map((sd) => (
                <button
                  key={sd.id}
                  type="button"
                  onClick={() => setActiveSubdomainId(sd.id)}
                  className={`shrink-0 px-3 py-1 rounded text-xs font-display font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    activeSubdomainId === sd.id
                      ? 'bg-charcoal text-white'
                      : 'bg-gray-100 text-charcoal-soft hover:bg-gray-200'
                  }`}
                >
                  {sd.name} ({sd.courses.length})
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Grouped Domain -> Sub-domain -> Course List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {filteredDomains.length > 0 ? (
          filteredDomains.map((domain) => (
            <section
              key={domain.id}
              id={`domain-${domain.slug}`}
              className="space-y-8"
            >
              {/* Domain header plate */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-6 border-b-2 border-charcoal">
                <div className="lg:col-span-9 flex items-start gap-4 sm:gap-5">
                  <img
                    src={DOMAIN_IMAGES[domain.imageKey]}
                    alt={domain.name}
                    className="hidden sm:block w-24 h-20 rounded-lg object-cover border border-line shrink-0"
                    loading="lazy"
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display font-extrabold text-xs tracking-[0.14em] text-primary">
                        DOMAIN {domain.number}
                      </span>
                      <span className="text-xs text-muted">&middot;</span>
                      <span className="text-xs font-medium text-charcoal-soft">
                        {domain.wing}
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal tracking-[-0.02em]">
                      {domain.name}
                    </h2>
                    <p className="text-sm sm:text-[15px] text-charcoal-soft max-w-2xl leading-relaxed">
                      {domain.description}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  {domain.bannerOffer && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-cream border border-line-warm text-xs font-display font-bold text-primary-dark">
                      <Tag className="w-3.5 h-3.5 text-primary shrink-0" />
                      {domain.bannerOffer}
                    </span>
                  )}
                </div>
              </div>

              {/* Sub-domains inside this domain */}
              <div className="space-y-10">
                {domain.subdomains.map((subdomain) => (
                  <div key={subdomain.id} className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-charcoal flex items-center gap-2.5">
                          <span
                            className="w-2 h-2 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                          {subdomain.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted pl-4.5">
                          {subdomain.description}
                        </p>
                      </div>
                      <span className="text-xs font-display font-semibold text-muted shrink-0 pl-4.5 sm:pl-0">
                        {subdomain.courses.length}{' '}
                        {subdomain.courses.length === 1 ? 'program' : 'programs'}
                      </span>
                    </div>

                    {/* Hairline 2-column course grid (orphan-free rectangle on md+) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line rounded-sm overflow-hidden">
                      {subdomain.courses.map((course, idx) => {
                        const isOddLast =
                          subdomain.courses.length % 2 === 1 &&
                          idx === subdomain.courses.length - 1;
                        const whatsappUrl = course.isService
                          ? buildWhatsAppServiceUrl(course.name)
                          : buildWhatsAppCourseUrl(
                              course.name,
                              `${domain.shortName} - ${subdomain.name}`
                            );

                        return (
                          <div
                            key={course.id}
                            className={`p-5 sm:p-6 border-r border-b border-line bg-white hover:bg-cream transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                              isOddLast ? 'md:col-span-2' : ''
                            }`}
                          >
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="font-display font-bold text-[16px] text-charcoal leading-snug">
                                  {course.name}
                                </h4>
                                {course.duration && (
                                  <span className="text-[11px] font-display font-semibold px-2 py-0.5 rounded bg-gray-100 text-charcoal-soft">
                                    {course.duration}
                                  </span>
                                )}
                                {course.badge && (
                                  <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary text-white">
                                    {course.badge}
                                  </span>
                                )}
                                {course.offer && (
                                  <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cream border border-line-warm text-primary-dark">
                                    {course.offer}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-charcoal-soft leading-relaxed">
                                {course.summary}
                              </p>
                            </div>

                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sm:self-center shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md border border-primary text-primary-dark hover:bg-primary hover:text-white font-display font-semibold text-xs transition-colors whitespace-nowrap"
                              aria-label={`Enquire about ${course.name} on WhatsApp`}
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" />
                              {course.isService ? 'Order' : 'Enquire'}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="py-16 text-center rounded-xl border border-line bg-cream/60 space-y-3">
            <p className="font-display font-bold text-lg text-charcoal">
              No courses matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-charcoal-soft">
              Try another keyword or reset filters to browse all {domains.length} domains.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveDomainSlug('all');
                setActiveSubdomainId('all');
                onSelectDomain('all');
              }}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white font-display font-semibold text-sm cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        <div className="p-6 rounded-xl bg-cream border border-line-warm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm">
            <p className="font-display font-bold text-charcoal">
              Need help choosing the right course or batch timing?
            </p>
            <p className="text-charcoal-soft mt-0.5">
              Every Enquire button connects directly to WhatsApp ({DISPLAY_MOBILE}). Or submit the admission form for a callback.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-charcoal hover:bg-black text-white font-display font-semibold text-sm transition-colors cursor-pointer"
          >
            Open Enquiry Form
          </button>
        </div>
      </div>
    </div>
  );
}
