import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import type { CourseDomain } from '../../types/academy';

interface CourseSelectorProps {
  idPrefix: string;
  domains: CourseDomain[];
  selectedDomainSlug: string;
  selectedCourseName: string;
  onChange: (domainSlug: string, courseName: string) => void;
}

export function CourseSelector({
  idPrefix,
  domains,
  selectedDomainSlug,
  selectedCourseName,
  onChange,
}: CourseSelectorProps) {
  const [courseOpen, setCourseOpen] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  const activeDomain = useMemo(
    () => domains.find((d) => d.slug === selectedDomainSlug) ?? domains[0],
    [domains, selectedDomainSlug]
  );

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!courseOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setCourseOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setCourseOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [courseOpen]);

  const handleDomainChange = (nextSlug: string) => {
    const nextDomain = domains.find((d) => d.slug === nextSlug);
    const firstCourse = nextDomain?.subdomains[0]?.courses[0]?.name ?? '';
    setCourseSearch('');
    onChange(nextSlug, firstCourse);
  };

  const filteredSubdomains = useMemo(() => {
    if (!activeDomain) return [];
    const q = courseSearch.trim().toLowerCase();
    if (!q) return activeDomain.subdomains;

    return activeDomain.subdomains
      .map((sd) => ({
        ...sd,
        courses: sd.courses.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            sd.name.toLowerCase().includes(q)
        ),
      }))
      .filter((sd) => sd.courses.length > 0);
  }, [activeDomain, courseSearch]);

  return (
    <div className="space-y-3" ref={wrapperRef}>
      {/* Step 1: Category / Domain */}
      <div>
        <label
          htmlFor={`${idPrefix}-domain`}
          className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
        >
          1. Course Domain *
        </label>
        <div className="relative">
          <select
            id={`${idPrefix}-domain`}
            value={activeDomain?.slug ?? ''}
            onChange={(e) => handleDomainChange(e.target.value)}
            className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-md border border-line bg-white text-sm font-medium text-charcoal focus:border-primary focus:outline-none cursor-pointer"
          >
            {domains.map((domain) => (
              <option key={domain.slug} value={domain.slug}>
                {domain.number}. {domain.name}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Step 2: Structured grouped course dropdown */}
      <div className="relative">
        <label
          htmlFor={`${idPrefix}-course-btn`}
          className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
        >
          2. Course or Service *
        </label>
        <button
          id={`${idPrefix}-course-btn`}
          type="button"
          onClick={() => setCourseOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={courseOpen}
          className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-md border text-left text-sm transition-colors cursor-pointer bg-white ${
            courseOpen
              ? 'border-primary ring-2 ring-primary/15'
              : 'border-line hover:border-charcoal/40'
          }`}
        >
          <span className="truncate font-medium text-charcoal">
            {selectedCourseName || 'Select a course...'}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-muted shrink-0 transition-transform duration-150 ${
              courseOpen ? 'rotate-180 text-primary' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {courseOpen && (
          <div className="absolute left-0 right-0 mt-1.5 z-40 rounded-lg border border-line bg-white shadow-lg overflow-hidden">
            {/* Search bar inside dropdown when domain has more than 4 courses */}
            {(activeDomain?.subdomains.reduce(
              (sum, sd) => sum + sd.courses.length,
              0
            ) ?? 0) > 4 && (
              <div className="p-2 border-b border-line bg-cream/40">
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={courseSearch}
                    onChange={(e) => setCourseSearch(e.target.value)}
                    placeholder={`Filter ${activeDomain?.shortName} courses...`}
                    aria-label="Filter courses"
                    className="w-full pl-8 pr-7 py-1.5 rounded border border-line bg-white text-xs text-charcoal placeholder:text-muted focus:border-primary focus:outline-none"
                    autoFocus
                  />
                  {courseSearch && (
                    <button
                      type="button"
                      onClick={() => setCourseSearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal cursor-pointer"
                      aria-label="Clear filter"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Grouped sub-domain options */}
            <div
              role="listbox"
              aria-label="Available courses"
              className="max-h-52 overflow-y-auto divide-y divide-line/60"
            >
              {filteredSubdomains.length > 0 ? (
                filteredSubdomains.map((sd) => (
                  <div key={sd.id} className="py-1">
                    <p className="px-3 py-1.5 text-[10.5px] font-display font-bold uppercase tracking-[0.1em] text-primary-dark bg-cream/70">
                      {sd.name}
                    </p>
                    {sd.courses.map((course) => {
                      const isSelected = selectedCourseName === course.name;
                      return (
                        <button
                          key={course.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            onChange(activeDomain.slug, course.name);
                            setCourseOpen(false);
                            setCourseSearch('');
                          }}
                          className={`w-full px-3 py-2 text-left text-[13.5px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-orange-50 text-primary-dark font-semibold'
                              : 'text-charcoal hover:bg-cream'
                          }`}
                        >
                          <span className="truncate">{course.name}</span>
                          {isSelected && (
                            <Check className="w-4 h-4 text-primary shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              ) : (
                <p className="px-3 py-4 text-xs text-muted text-center">
                  No courses match &ldquo;{courseSearch}&rdquo;
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
