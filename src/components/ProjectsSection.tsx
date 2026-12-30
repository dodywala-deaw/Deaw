import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/deawContent';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
  onViewDocument: (project: ProjectItem) => void;
  onRequestAccess: (project: ProjectItem) => void;
}

function splitFeaturedSummary(summary: string): { lead: string; rest: string | null } {
  if (summary.length <= 320) return { lead: summary, rest: null };
  const firstPeriod = summary.indexOf('. ');
  if (firstPeriod === -1 || firstPeriod < 60) return { lead: summary, rest: null };
  return {
    lead: summary.slice(0, firstPeriod + 1),
    rest: summary.slice(firstPeriod + 2).trim(),
  };
}

export function ProjectsSection({
  onOpenProject,
  onViewDocument,
  onRequestAccess,
}: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const featuredProjects = PROJECTS.filter((p) => p.featured && p.status !== 'Live');
  const demoLiveProjects = PROJECTS.filter((p) => p.featured && p.status === 'Live');
  const conceptProjects = PROJECTS.filter((p) => !p.featured);

  const renderFeaturedCard = (featuredProject: ProjectItem) => {
    const isDocumentPreview = Boolean(
      featuredProject.liveUrl &&
      (featuredProject.previewImage || featuredProject.liveUrl.toLowerCase().endsWith('.pdf')),
    );
    const hasExternalLiveUrl = Boolean(featuredProject.liveUrl && !isDocumentPreview);
    const hasNoticeBlock = Boolean(featuredProject.notice && featuredProject.noticeDetail);
    const { lead: summaryLead, rest: summaryRest } = hasNoticeBlock
      ? { lead: '', rest: featuredProject.summary }
      : splitFeaturedSummary(featuredProject.summary);

    const imageMedia = !failedImages[featuredProject.id] ? (
      <img
        src={featuredProject.image}
        alt={featuredProject.imageAlt}
        referrerPolicy="no-referrer"
        onError={() =>
          setFailedImages((prev) => ({ ...prev, [featuredProject.id]: true }))
        }
        className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    ) : (
      <div className="flex h-full w-full flex-col items-start justify-end bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] p-8">
        <Layers className="mb-3 h-5 w-5 text-cyan-text" aria-hidden="true" />
        <p className="text-[12px] font-medium text-cyan-text">
          {featuredProject.eyebrow}
        </p>
        <p className="mt-1 font-display text-[24px] font-bold tracking-[-0.02em] text-ink">
          {featuredProject.headline}
        </p>
      </div>
    );

    return (
      <article
        key={featuredProject.id}
        className="group overflow-hidden rounded-xl border border-line bg-surface text-left transition-colors duration-150 hover:border-cyan-accent/45"
      >
        <div className="grid w-full grid-cols-1 lg:grid-cols-12">
          {hasExternalLiveUrl ? (
            <a
              href={featuredProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${featuredProject.title}`}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-band text-left lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
            >
              {imageMedia}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenProject(featuredProject)}
              aria-label={`Open overview for ${featuredProject.title}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-band text-left lg:col-span-7 lg:aspect-auto lg:min-h-[380px] cursor-pointer"
            >
              {imageMedia}
            </button>
          )}

          <div className="flex flex-col justify-between border-t border-line p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-9">
            <div>
              <p className="text-[12px] font-medium text-ink-subtle">
                {featuredProject.eyebrow}
                {featuredProject.status && (
                  <>
                    <span className="mx-1.5 text-line-strong" aria-hidden="true">·</span>
                    <span className="text-cyan-text">{featuredProject.status}</span>
                  </>
                )}
              </p>

              <h3 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">
                {hasExternalLiveUrl ? (
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-left transition-colors hover:text-cyan-text"
                  >
                    {featuredProject.title}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenProject(featuredProject)}
                    className="text-left transition-colors hover:text-cyan-text cursor-pointer"
                  >
                    {featuredProject.title}
                  </button>
                )}
              </h3>

              {featuredProject.notice && (
                <div className="mt-2.5">
                  <p className="font-display text-[clamp(0.875rem,1.3vw,1.075rem)] font-bold leading-[1.25] tracking-[-0.015em] text-crimson">
                    {featuredProject.notice}
                  </p>
                  {featuredProject.noticeDetail && (
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">
                      {featuredProject.noticeDetail}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => onRequestAccess(featuredProject)}
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-md bg-crimson px-4 py-2 text-[13px] font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-crimson-hover cursor-pointer"
                  >
                    <span>Request access</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              {summaryLead && (
                <p className="mt-4 text-[14px] leading-[1.68] text-ink-muted sm:text-[15px]">
                  {summaryLead}
                </p>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-4">
              <span className="text-[13px] text-ink-subtle">{featuredProject.meta}</span>
              {featuredProject.liveUrl && (featuredProject.previewImage || featuredProject.liveUrl.toLowerCase().endsWith('.pdf')) ? (
                <button
                  type="button"
                  onClick={() => onViewDocument(featuredProject)}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-cyan-text whitespace-nowrap shrink-0 transition-colors hover:text-ink cursor-pointer"
                >
                  <span>View details</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              ) : featuredProject.liveUrl ? (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-cyan-text whitespace-nowrap shrink-0 transition-colors hover:text-ink"
                >
                  <span>View details</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenProject(featuredProject)}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-cyan-text whitespace-nowrap shrink-0 transition-colors hover:text-ink cursor-pointer"
                >
                  <span>View details</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </div>
        </div>

        {(summaryRest || (featuredProject.highlights && featuredProject.highlights.length > 0)) && (
          <div className="border-t border-line bg-band/50 px-6 py-6 sm:px-8 lg:px-10">
            {summaryRest && (
              <p className={`${featuredProject.highlights?.length ? 'mb-5 border-b border-line/70 pb-5' : ''} text-[14px] leading-[1.68] text-ink-muted`}>
                {summaryRest}
              </p>
            )}
            {featuredProject.highlights && featuredProject.highlights.length > 0 && (
              <ul className="grid grid-cols-1 gap-x-8 gap-y-3 text-[13.5px] leading-[1.6] text-ink-muted md:grid-cols-2">
                {featuredProject.highlights.map((item, idx) => (
                  <li
                    key={item.title}
                    className={`flex items-start gap-2.5 ${
                      idx === featuredProject.highlights!.length - 1 &&
                      featuredProject.highlights!.length % 2 === 1
                        ? 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-accent" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-ink">{item.title}</strong>{' '}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <section
      id="work"
      className="mx-auto max-w-[1160px] scroll-mt-20 px-6 py-10 md:px-8 md:py-12"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-[600px]">
          <p className="text-[13px] font-medium text-cyan-text">Selected Work</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink text-balance">
            Projects.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted md:text-[16px]">
            Ongoing client and studio work alongside concept projects demonstrating website
            design, AI integration, and workflow capabilities. Select any project to explore the
            approach.
          </p>
        </div>
      </div>

      {featuredProjects.length > 0 && (
        <div className="mt-12 space-y-6 lg:space-y-8">
          {featuredProjects.map(renderFeaturedCard)}
        </div>
      )}

      {demoLiveProjects.length > 0 && (
        <div className="mt-14 lg:mt-16">
          <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-crimson text-balance">
            DEMO-LIVE
          </h2>
          <div className="mt-6 space-y-6 lg:mt-8 lg:space-y-8">
            {demoLiveProjects.map(renderFeaturedCard)}
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-8 lg:gap-8">
        {conceptProjects.map((project) => {
          const isFailed = failedImages[project.id];
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project)}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface text-left transition-colors duration-150 hover:border-line-strong cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-band">
                {!isFailed ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-start justify-end bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] p-8">
                    <Layers className="mb-3 h-5 w-5 text-cyan-text" aria-hidden="true" />
                    <p className="text-[12px] font-medium text-cyan-text">{project.eyebrow}</p>
                    <p className="mt-1 font-display text-[22px] font-bold tracking-[-0.02em] text-ink">
                      {project.headline}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[12px] font-medium text-ink-subtle">
                    {project.eyebrow}
                    {project.status && (
                      <>
                        <span className="mx-1.5 text-line-strong" aria-hidden="true">·</span>
                        <span className="text-cyan-text">{project.status}</span>
                      </>
                    )}
                  </p>
                  <div className="mt-1.5 flex items-start justify-between gap-4">
                    <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-ink-subtle transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-text"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-[13px] text-ink-muted">{project.meta}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
