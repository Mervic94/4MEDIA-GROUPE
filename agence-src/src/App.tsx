import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Menu, X } from 'lucide-react';
import {
  CAPABILITIES,
  HERO_MEDIA,
  IMPACT_METRICS,
  TESTIMONIALS,
  type ProjectCaseStudy,
  type ProjectCategory,
} from './data/agencyData';
import { ShowcaseSection } from './components/ShowcaseSection';
import { CaseStudyModal } from './components/CaseStudyModal';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface BriefFormState {
  fullName: string;
  email: string;
  company: string;
  discipline: ProjectCategory | 'Conseil Global';
  budget: string;
  message: string;
}

const INITIAL_FORM: BriefFormState = {
  fullName: '',
  email: '',
  company: '',
  discipline: 'Audiovisuel',
  budget: '25k € – 60k €',
  message: '',
};

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const [formState, setFormState] = useState<BriefFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleStartSimilar = (category: ProjectCategory, title: string) => {
    setSelectedProject(null);
    setFormState((prev) => ({
      ...prev,
      discipline: category,
      message: `Bonjour, nous souhaitons échanger au sujet d’un projet dans l’esprit de « ${title} ».`,
    }));
    setSubmittedRef(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!formState.fullName.trim()) {
      setFormError('Veuillez renseigner votre nom complet.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email.trim())) {
      setFormError('Veuillez saisir une adresse e-mail professionnelle valide.');
      return;
    }

    if (formState.message.trim().length < 15) {
      setFormError('Décrivez brièvement votre projet ou vos objectifs (minimum 15 caractères).');
      return;
    }

    const refCode = `4M-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141416]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-black/8">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#accueil"
            className="font-display text-lg font-bold tracking-tight text-[#141416] whitespace-nowrap shrink-0"
          >
            4MEDIA GROUPE
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A5955]"
          >
            <a
              href="#expertises"
              className="hover:text-[#141416] transition-colors whitespace-nowrap shrink-0"
            >
              Expertises
            </a>
            <a
              href="#realisations"
              className="hover:text-[#141416] transition-colors whitespace-nowrap shrink-0"
            >
              Réalisations
            </a>
            <a
              href="#impact"
              className="hover:text-[#141416] transition-colors whitespace-nowrap shrink-0"
            >
              Impact
            </a>
            <a
              href="#contact"
              className="hover:text-[#141416] transition-colors whitespace-nowrap shrink-0"
            >
              Studio
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-[#141416] rounded-lg hover:bg-[#D94E28] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
            >
              Démarrer un projet
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#141416] hover:bg-[#F2F0EB] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="md:hidden border-t border-black/8 bg-[#FAF9F6] px-6 py-4 flex flex-col gap-3 text-sm font-medium"
          >
            <a
              href="#expertises"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[#141416]"
            >
              Expertises
            </a>
            <a
              href="#realisations"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[#141416]"
            >
              Réalisations
            </a>
            <a
              href="#impact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[#141416]"
            >
              Impact
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center px-4 py-2.5 text-xs font-medium text-white bg-[#141416] rounded-lg"
            >
              Démarrer un projet
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="accueil" className="pt-14 pb-20 md:pt-20 md:pb-24">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium text-[#5A5955] mb-4">
                  Paris · Bruxelles · Abidjan — Studio de production &amp; stratégie média
                </p>
                <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] font-semibold tracking-tight text-[#141416] leading-[1.06]">
                  Nous façonnons les récits audiovisuels et les marques qui durent.
                </h1>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start gap-6">
                <p className="text-[15px] md:text-base leading-relaxed text-[#5A5955]">
                  4MEDIA GROUPE réunit réalisation cinéma, direction artistique et
                  diffusion média sous un même toit pour transformer votre prise de
                  parole en avantage mesurable.
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="#realisations"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#D94E28] rounded-lg hover:bg-[#b83f1e] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
                  >
                    <span>Explorer les réalisations</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="#expertises"
                    className="text-xs font-medium text-[#141416] underline underline-offset-4 decoration-black/25 hover:decoration-[#141416] transition-colors whitespace-nowrap shrink-0"
                  >
                    Découvrir nos métiers
                  </a>
                </div>
              </div>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="rounded-xl overflow-hidden border border-black/8 bg-[#EAE7DF]"
            >
              {!heroImgError ? (
                <img
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full aspect-[16/9] max-h-[600px] object-cover"
                />
              ) : (
                <div className="w-full aspect-[16/9] max-h-[600px] flex items-center justify-center bg-[#EAE7DF] p-8">
                  <p className="text-sm font-medium text-[#5A5955]">
                    4MEDIA GROUPE — Studio de Production &amp; Direction Artistique
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Capabilities / Expertises Bento Section */}
        <section
          id="expertises"
          aria-labelledby="expertises-heading"
          className="py-20 md:py-24 border-t border-black/8"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium text-[#5A5955] mb-3">
                Pôles d’expertise intégrés
              </p>
              <h2
                id="expertises-heading"
                className="text-3xl md:text-4xl font-semibold tracking-tight text-[#141416] leading-[1.15]"
              >
                De l’intention créative à la diffusion mesurée
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CAPABILITIES.map((cap, idx) => (
                <motion.div
                  key={cap.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : idx * 0.07,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`${
                    cap.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                  } p-7 md:p-8 bg-[#F2F0EB] rounded-xl border border-black/7 flex flex-col justify-between gap-8`}
                >
                  <div>
                    <p className="text-xs font-mono tabular-nums text-[#D94E28] font-medium mb-4">
                      {cap.index}
                    </p>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#141416] mb-3">
                      {cap.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#5A5955] max-w-xl">
                      {cap.summary}
                    </p>
                  </div>

                  <p className="pt-5 border-t border-black/8 text-xs text-[#141416]/80">
                    {cap.deliverables.join(' · ')}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Showcase Sections with Framer Motion Entrance Animations */}
        <ShowcaseSection onSelectProject={setSelectedProject} />

        {/* Proof & Client Impact Band (Adjacent to Showcase) */}
        <section
          id="impact"
          aria-labelledby="impact-heading"
          className="py-20 md:py-24 bg-[#141416] text-[#FAF9F6]"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium text-[#FAF9F6]/65 tracking-wide mb-3">
                Preuves &amp; résultats clients
              </p>
              <h2
                id="impact-heading"
                className="text-3xl md:text-4xl font-semibold tracking-tight text-white leading-[1.15]"
              >
                L’exigence créative alignée sur la performance commerciale
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-16 border-b border-white/12">
              {IMPACT_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="text-4xl md:text-5xl font-semibold font-mono tabular-nums text-white mb-2">
                    {metric.value}
                  </p>
                  <p className="text-sm font-medium text-white mb-1">{metric.label}</p>
                  <p className="text-xs leading-relaxed text-[#FAF9F6]/65">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-14">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="flex flex-col justify-between gap-6 p-7 md:p-8 rounded-xl bg-white/4 border border-white/10"
                >
                  <p className="text-[15px] md:text-base leading-relaxed text-[#FAF9F6]/90">
                    « {item.quote} »
                  </p>
                  <footer className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-white">{item.author}</p>
                      <p className="text-xs text-[#FAF9F6]/65">
                        {item.role} · {item.organization}
                      </p>
                    </div>
                    <p className="text-xs font-mono tabular-nums text-[#F48766]">
                      {item.outcome}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Brief Capture Section */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-20 md:py-28"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#5A5955] mb-3">
                  Nouveau projet &amp; appels d’offres
                </p>
                <h2
                  id="contact-heading"
                  className="text-3xl md:text-4xl font-semibold tracking-tight text-[#141416] leading-[1.15] mb-5"
                >
                  Partagez votre brief avec nos producteurs
                </h2>
                <p className="text-[15px] leading-relaxed text-[#5A5955] mb-8">
                  Recevez sous 48 heures ouvrées une note d’intention créative, un
                  calendrier de production réaliste et une estimation budgétaire
                  détaillée.
                </p>

                <div className="space-y-4 pt-6 border-t border-black/8 text-sm">
                  <div>
                    <p className="text-xs text-[#5A5955]">Direction Générale &amp; Plateau Paris</p>
                    <p className="font-medium text-[#141416] mt-0.5">
                      18 Rue de la République, 75011 Paris
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5A5955]">Contact direct</p>
                    <p className="font-medium text-[#141416] mt-0.5">
                      production@4mediagroupe.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-black/8 rounded-xl p-7 md:p-10">
                {submittedRef ? (
                  <div className="py-8 space-y-5">
                    <div className="inline-flex items-center gap-2 text-[#1E7A4C]">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span className="text-sm font-semibold">
                        Brief transmis au studio
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-[#141416]">
                      Merci {formState.fullName}, votre demande est enregistrée.
                    </h3>
                    <p className="text-[15px] text-[#5A5955] leading-relaxed">
                      Référence dossier :{' '}
                      <span className="font-mono tabular-nums font-medium text-[#141416]">
                        {submittedRef}
                      </span>
                      . Un producteur exécutif vous répondra à{' '}
                      <span className="font-medium text-[#141416]">{formState.email}</span>{' '}
                      sous 48 heures ouvrées.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormState(INITIAL_FORM);
                        setSubmittedRef(null);
                      }}
                      className="px-4 py-2 text-xs font-medium text-[#141416] bg-[#F2F0EB] rounded-lg hover:bg-[#EAE7DF] transition-colors cursor-pointer"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {formError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-lg bg-[#D94E28]/10 border border-[#D94E28]/25 text-xs font-medium text-[#9A2E12]"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-medium text-[#141416] mb-2"
                        >
                          Nom complet
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({ ...formState, fullName: e.target.value })
                          }
                          placeholder="Camille Laurent"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-black/12 rounded-lg focus:outline-none focus:border-[#D94E28]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-[#141416] mb-2"
                        >
                          E-mail professionnel
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="camille@entreprise.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-black/12 rounded-lg focus:outline-none focus:border-[#D94E28]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs font-medium text-[#141416] mb-2"
                        >
                          Organisation / Marque
                        </label>
                        <input
                          id="company"
                          type="text"
                          value={formState.company}
                          onChange={(e) =>
                            setFormState({ ...formState, company: e.target.value })
                          }
                          placeholder="Maison Véloce"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-black/12 rounded-lg focus:outline-none focus:border-[#D94E28]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="discipline"
                          className="block text-xs font-medium text-[#141416] mb-2"
                        >
                          Pôle concerné
                        </label>
                        <select
                          id="discipline"
                          value={formState.discipline}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              discipline: e.target.value as BriefFormState['discipline'],
                            })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-black/12 rounded-lg focus:outline-none focus:border-[#D94E28]"
                        >
                          <option value="Audiovisuel">Production Audiovisuelle</option>
                          <option value="Branding">Identité &amp; Direction Artistique</option>
                          <option value="Campagne 360°">Campagne 360° &amp; Scénographie</option>
                          <option value="Conseil Global">Conseil Stratégique Global</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#141416] mb-2">
                        Enveloppe estimée
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['10k € – 25k €', '25k € – 60k €', '60k € – 120k €', '120k € +'].map(
                          (tier) => {
                            const active = formState.budget === tier;
                            return (
                              <button
                                key={tier}
                                type="button"
                                onClick={() => setFormState({ ...formState, budget: tier })}
                                className={`px-3 py-2 text-xs font-mono tabular-nums rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                                  active
                                    ? 'bg-[#141416] text-white border-[#141416]'
                                    : 'bg-[#FAF9F6] text-[#5A5955] border-black/10 hover:text-[#141416]'
                                }`}
                              >
                                {tier}
                              </button>
                            );
                          },
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-[#141416] mb-2"
                      >
                        Contexte &amp; échéances
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        placeholder="Précisez vos objectifs de diffusion, délais souhaités et formats envisagés..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-black/12 rounded-lg focus:outline-none focus:border-[#D94E28]"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-[#5A5955]">
                        Réponse confidentielle garantie sous 48h ouvrées.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#D94E28] rounded-lg hover:bg-[#b83f1e] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
                      >
                        <span>Envoyer le brief</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-black/8 bg-[#FAF9F6] py-10">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-[#141416]">
              4MEDIA GROUPE
            </p>
            <p className="text-xs text-[#5A5955] mt-1">
              © 2026 4MEDIA GROUPE. Tous droits réservés.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5A5955]">
            <a href="#expertises" className="hover:text-[#141416] transition-colors">
              Expertises
            </a>
            <a href="#realisations" className="hover:text-[#141416] transition-colors">
              Réalisations
            </a>
            <a href="#impact" className="hover:text-[#141416] transition-colors">
              Impact
            </a>
            <a href="#contact" className="hover:text-[#141416] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={handleStartSimilar}
      />
    </div>
  );
}
