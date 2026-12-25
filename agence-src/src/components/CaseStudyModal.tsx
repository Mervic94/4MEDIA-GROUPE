import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectCaseStudy, ProjectCategory } from '../data/agencyData';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onStartSimilar: (category: ProjectCategory, title: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onStartSimilar,
}: CaseStudyModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#141416]/65 backdrop-blur-xs flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-3xl bg-[#FAF9F6] border border-black/10 rounded-xl overflow-hidden shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-black/8 bg-white sticky top-0 z-10">
              <div className="flex items-center gap-2 text-xs text-[#5A5955] min-w-0">
                <span className="font-mono tabular-nums text-[#D94E28] font-medium shrink-0">
                  {project.chapter}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums shrink-0">{project.duration}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer l’étude de cas"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#141416] hover:bg-[#F2F0EB] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!imgError ? (
              <div className="aspect-[16/9] w-full bg-[#EAE7DF] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] w-full bg-[#EAE7DF] flex items-center justify-center p-6">
                <p className="text-sm text-[#5A5955]">{project.title}</p>
              </div>
            )}

            <div className="p-6 md:p-10 space-y-8">
              <div>
                <p className="text-xs text-[#5A5955] mb-2">
                  {project.category} · {project.year}
                </p>
                <h2
                  id="modal-project-title"
                  className="text-2xl md:text-3xl font-semibold tracking-tight text-[#141416]"
                >
                  {project.title}
                </h2>
              </div>

              {/* Quantified Results Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-[#F2F0EB] rounded-lg border border-black/6">
                {project.results.map((item) => (
                  <div key={item.label}>
                    <p className="text-2xl font-semibold text-[#141416] font-mono tabular-nums">
                      {item.value}
                    </p>
                    <p className="text-xs text-[#5A5955] mt-1">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-[#141416] mb-2">
                    Enjeu initial
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5A5955]">
                    {project.context}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#141416] mb-2">
                    Dispositif &amp; production
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5A5955]">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#5A5955] mb-2">
                    Livrables produits
                  </p>
                  <p className="text-sm text-[#141416]">
                    {project.deliverables.join(' · ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartSimilar(project.category, project.title)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#D94E28] rounded-lg hover:bg-[#b83f1e] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
                >
                  <span>Lancer un projet similaire</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
