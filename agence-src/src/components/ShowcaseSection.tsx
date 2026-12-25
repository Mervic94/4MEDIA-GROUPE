import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Film } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/agencyData';

interface ShowcaseSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const FILTERS: Array<'Tous' | ProjectCategory> = [
  'Tous',
  'Audiovisuel',
  'Branding',
  'Campagne 360°',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ProjectMedia({
  src,
  alt,
  title,
  aspectClass,
}: {
  src: string;
  alt: string;
  title: string;
  aspectClass: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} w-full bg-[#EAE7DF] flex flex-col items-center justify-center p-6 text-center`}
      >
        <Film className="w-8 h-8 text-[#5A5955] mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[#141416] max-w-xs">{title}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#EAE7DF]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function ShowcaseSection({ onSelectProject }: ShowcaseSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'Tous' | ProjectCategory>('Tous');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'Tous'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const featuredProject = filteredProjects[0];
  const secondaryProjects = filteredProjects.slice(1);

  return (
    <section
      id="realisations"
      aria-labelledby="showcase-heading"
      className="py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Section Header + Interactive Filter Segmented Control */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#5A5955] mb-3">
              Sélection de réalisations
            </p>
            <h2
              id="showcase-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-[#141416] leading-[1.15]"
            >
              Des récits visuels pensés pour marquer durablement votre marché
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les réalisations par discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F0EB] rounded-lg border border-black/6 self-start lg:self-auto"
          >
            {FILTERS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28] ${
                    isSelected
                      ? 'text-[#141416]'
                      : 'text-[#5A5955] hover:text-[#141416]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="showcase-filter-indicator"
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 bg-white rounded-md shadow-xs border border-black/5"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Story Chapter (Lead Showcase) */}
        {featuredProject && (
          <motion.article
            key={featuredProject.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="group mb-12 bg-white border border-black/8 rounded-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 overflow-hidden">
                <ProjectMedia
                  src={featuredProject.image}
                  alt={featuredProject.imageAlt}
                  title={featuredProject.title}
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                />
              </div>

              <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5955] mb-4">
                    <span className="font-mono tabular-nums text-[#D94E28] font-medium">
                      {featuredProject.chapter}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{featuredProject.year}</span>
                  </div>

                  <h3 className="text-2xl md:text-[28px] font-semibold tracking-tight text-[#141416] leading-snug mb-3">
                    {featuredProject.title}
                  </h3>

                  <p className="text-sm font-medium text-[#141416]/80 mb-4">
                    {featuredProject.client}
                  </p>

                  <p className="text-[15px] leading-relaxed text-[#5A5955]">
                    {featuredProject.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#5A5955]">Impact mesuré</p>
                    <p className="text-sm font-semibold text-[#141416] font-mono tabular-nums mt-0.5">
                      {featuredProject.headlineMetric}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(featuredProject)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#141416] rounded-lg hover:bg-[#D94E28] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
                  >
                    <span>Lire l’étude de cas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Staggered Editorial Grid */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.09,
                  ease: EASE_OUT_EXPO,
                }}
                className="group bg-white border border-black/8 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ProjectMedia
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                    aspectClass="aspect-[4/3]"
                  />

                  <div className="p-6 md:p-7">
                    <div className="flex items-center gap-2 text-xs text-[#5A5955] mb-3">
                      <span className="font-mono tabular-nums text-[#D94E28] font-medium">
                        {project.chapter}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-[#141416] leading-snug mb-2">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#5A5955] leading-relaxed">
                      {project.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 md:px-7 pb-6 pt-4 border-t border-black/6 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#141416] font-mono tabular-nums truncate">
                    {project.headlineMetric}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141416] hover:text-[#D94E28] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
                  >
                    <span>Explorer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
