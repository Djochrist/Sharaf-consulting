import { useState, useEffect, useRef } from "react";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ── SVG Icons ─────────────────────────────────────────────────────── */
function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <polyline points="2 20 6 16 10 18 14 13 18 16 22 12" />
    </svg>
  );
}
function IconSpreadsheet() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18" />
    </svg>
  );
}
function IconAward() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <circle cx="12" cy="9" r="6" />
      <polyline points="9 22 12 17 15 22" />
      <path d="M8 22h8" />
    </svg>
  );
}
function IconBriefcase() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      <path d="M12 12v4M8 12h8" />
    </svg>
  );
}
function IconGraduate() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3.33 1.67 8.67 1.67 12 0v-5" />
      <path d="M22 10v4" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}
function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
function IconMapPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconNetwork() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="M12 7v6M12 13l-5 4M12 13l5 4" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function IconStar({ filled = true }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function IconCertificate() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="9" y1="17" x2="15" y2="17" />
      <polyline points="9 9 10 9 11 9" />
    </svg>
  );
}

/* ── Data ───────────────────────────────────────────────────────────── */
const PHONE = "+243 971001919";
const WHATSAPP_LINK = `https://wa.me/243971001919?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20la%20formation%20Contr%C3%B4leur%20de%20Gestion.`;

const modules = [
  { Icon: IconChart, title: "Fondamentaux du Contrôle de Gestion", desc: "Maîtrisez les concepts clés : budget, écarts, reporting, tableaux de bord." },
  { Icon: IconSpreadsheet, title: "Excel Avancé pour Gestionnaires", desc: "Formules avancées, TCD, dashboards, automatisation avec Power Query." },
  { Icon: IconAward, title: "Pratique Professionnelle", desc: "Cas réels d'entreprises congolaises. Apprenez à analyser les performances." },
  { Icon: IconBriefcase, title: "Préparation aux Entretiens", desc: "CV, lettres de motivation, simulations d'entretiens en entreprise." },
];

const benefits = [
  { Icon: IconGraduate, label: "Certificat officiel à l'issue de la formation" },
  { Icon: IconBriefcase, label: "Accompagnement vers l'emploi dès la fin" },
  { Icon: IconUsers, label: "Formateurs expérimentés du terrain" },
  { Icon: IconCalendar, label: "Sessions flexibles adaptées à votre rythme" },
  { Icon: IconMapPin, label: "En présentiel à Lubumbashi, Kapenda Coin" },
  { Icon: IconNetwork, label: "Réseau professionnel actif post-formation" },
];

const faqs = [
  {
    q: "Qui peut s'inscrire à cette formation ?",
    a: "Toute personne motivée — étudiant(e), demandeur d'emploi ou professionnel souhaitant se reconvertir ou monter en compétences en finance et gestion.",
  },
  {
    q: "Faut-il déjà maîtriser Excel ?",
    a: "Non, nous partons des bases. La formation couvre Excel de A à Z dans un contexte de contrôle de gestion.",
  },
  {
    q: "Quelle est la durée de la formation ?",
    a: "La formation dure plusieurs semaines avec des sessions intensives. Contactez-nous pour le programme détaillé de la Session Avril.",
  },
  {
    q: "Y a-t-il un certificat à la fin ?",
    a: "Oui, chaque participant reçoit un certificat officiel de SHARAF Consulting attestant la maîtrise des compétences en contrôle de gestion.",
  },
  {
    q: "Comment s'inscrire ?",
    a: `Contactez-nous directement par téléphone ou WhatsApp au ${PHONE}. Les places sont limitées, inscrivez-vous rapidement.`,
  },
];

/* ── Component ──────────────────────────────────────────────────────── */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
              <span className="text-white font-black text-xs">SC</span>
            </div>
            <span className={`font-bold text-sm transition-colors ${scrolled ? "text-gray-900" : "text-white"}`}>
              SHARAF Consulting
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {["Programme", "Avantages", "FAQ"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:text-green-500 ${scrolled ? "text-gray-700" : "text-white/90"}`}>
                {item}
              </a>
            ))}
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
              S'inscrire
            </a>
          </div>

          <button className={`md:hidden p-1 rounded transition-colors ${scrolled ? "text-gray-900" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 shadow-lg">
            {["Programme", "Avantages", "FAQ"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-800 font-medium" onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
              className="bg-green-600 text-white text-center font-semibold py-2 rounded-full" onClick={() => setMenuOpen(false)}>
              S'inscrire maintenant
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/sharaf-hero.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center w-full">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-600/20 border border-green-500/30 text-green-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 animate-fade-up">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
              Session Avril — Places limitées
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight text-shadow-lg animate-fade-up animate-delay-100">
              Deviens{" "}
              <span className="text-green-400">Contrôleur</span>{" "}
              de Gestion
            </h1>

            <p className="mt-5 text-lg text-white/80 max-w-lg animate-fade-up animate-delay-200">
              Maîtrise Excel, obtiens ton certificat et décroche un emploi dès maintenant.
              Formation professionnelle certifiante à Lubumbashi.
            </p>

            <div className="mt-5 flex flex-wrap gap-3 animate-fade-up animate-delay-300">
              {["Avec Certificat", "Emploi Garanti", "Formation Pratique"].map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-sm px-3 py-1.5 rounded-full">
                  <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white flex-shrink-0">
                    <IconCheck />
                  </span>
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 animate-fade-up animate-delay-400">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-7 py-4 rounded-full text-base transition-all hover:scale-105 shadow-lg shadow-green-900/40">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                S'inscrire via WhatsApp
              </a>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-bold px-7 py-4 rounded-full text-base transition-all hover:bg-white/10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
                {PHONE}
              </a>
            </div>
          </div>

          {/* Hero image */}
          <div className="hidden md:block animate-fade-up animate-delay-300">
            <div className="relative">
              <div className="absolute -inset-4 bg-green-500/20 rounded-3xl blur-2xl" />
              <img src="/sharaf-hero.jpg" alt="Formation Contrôleur de Gestion - SHARAF Consulting"
                className="relative rounded-2xl shadow-2xl border border-white/10 object-cover w-full max-h-[480px]" />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  <IconCertificate />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Formation certifiante</div>
                  <div className="text-sm font-bold text-gray-900">Certificat officiel</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 animate-bounce">
          <span className="text-xs tracking-wide">Découvrir</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── URGENCY BAND ── */}
      <div className="bg-green-600 text-white py-3 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-center">
          <span className="font-semibold">Session Avril — Les inscriptions sont ouvertes. Places limitées.</span>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
            className="bg-white text-green-700 font-bold px-4 py-1.5 rounded-full hover:bg-green-50 transition-colors whitespace-nowrap">
            Réserver ma place &rarr;
          </a>
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "100%", label: "Taux de satisfaction" },
              { value: "Certifié", label: "Diplôme reconnu" },
              { value: "Excel", label: "Maîtrise complète" },
              { value: "Emploi", label: "Objectif final" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-5 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="text-2xl sm:text-3xl font-black text-green-600">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── PROGRAMME ── */}
      <section id="programme" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Programme</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 text-gray-900">Ce que vous allez apprendre</h2>
            <div className="section-divider w-16 mx-auto mt-4" />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 gap-6">
            {modules.map(({ Icon, title, desc }, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover h-full">
                  <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center text-green-700 mb-4">
                    <Icon />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── AVANTAGES ── */}
      <section id="avantages" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Pourquoi nous choisir</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 text-gray-900">Vos avantages</h2>
            <div className="section-divider w-16 mx-auto mt-4" />
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {benefits.map(({ Icon, label }, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-xl bg-green-50 border border-green-100">
                  <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center text-green-700 flex-shrink-0">
                    <Icon />
                  </div>
                  <span className="text-gray-800 font-medium text-sm leading-relaxed pt-1.5">{label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── À PROPOS ── */}
      <section className="py-20 px-4 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('/sharaf-hero.jpg')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <AnimatedSection>
            <span className="text-green-400 font-semibold text-sm uppercase tracking-widest">À propos</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">SHARAF Consulting</h2>
            <p className="mt-6 text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Spécialisés en <strong className="text-white">communication visuelle</strong> et formation professionnelle,
              nous accompagnons les jeunes Congolais vers des métiers porteurs. Notre équipe de formateurs expérimentés
              vous offre une formation 100% pratique, centrée sur l'employabilité immédiate.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="glass text-white/90 text-sm px-4 py-2 rounded-full inline-flex items-center gap-2">
                <IconMapPin />
                Lubumbashi, Kapenda Coin
              </span>
              <span className="glass text-white/90 text-sm px-4 py-2 rounded-full inline-flex items-center gap-2">
                <IconCalendar />
                Session Avril 2026
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── TÉMOIGNAGES ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Témoignages</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 text-gray-900">Ce que disent nos participants</h2>
            <div className="section-divider w-16 mx-auto mt-4" />
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { name: "Jean-Marc K.", role: "Analyste financier", text: "Grâce à SHARAF Consulting, j'ai décroché mon premier emploi en contrôle de gestion 2 semaines après ma certification !", stars: 5 },
                { name: "Marie N.", role: "Contrôleuse de Gestion", text: "La formation Excel était incroyablement pratique. Je suis maintenant capable de construire des dashboards complets pour mon entreprise.", stars: 5 },
                { name: "Patrick M.", role: "Chef Comptable", text: "Un certificat reconnu et des formateurs disponibles. Je recommande à tous ceux qui veulent évoluer dans la finance.", stars: 5 },
              ].map((t, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
                  <div className="flex gap-0.5 mb-4 text-amber-400">
                    {Array.from({ length: t.stars }).map((_, s) => <IconStar key={s} />)}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-700 text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900">{t.name}</div>
                      <div className="text-xs text-gray-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 text-gray-900">Questions fréquentes</h2>
            <div className="section-divider w-16 mx-auto mt-4" />
          </AnimatedSection>

          <AnimatedSection>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-sm sm:text-base pr-4">{faq.q}</span>
                    <svg className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-20 px-4 bg-green-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url('/sharaf-hero.jpg')", backgroundSize: "cover" }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse inline-block" />
              Places très limitées — Session Avril
            </div>
            <h2 className="text-3xl sm:text-4xl font-black">Prêt(e) à changer de cap ?</h2>
            <p className="mt-4 text-white/85 text-base sm:text-lg max-w-xl mx-auto">
              Ne laissez pas passer cette opportunité. Inscrivez-vous maintenant et rejoignez la prochaine promotion de contrôleurs de gestion certifiés.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-700 font-bold px-8 py-4 rounded-full text-base hover:bg-green-50 transition-all hover:scale-105 shadow-xl">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                S'inscrire via WhatsApp
              </a>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-full text-base hover:bg-white/10 transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
                {PHONE}
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                  <span className="text-white font-black text-xs">SC</span>
                </div>
                <span className="font-bold">SHARAF Consulting</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Communication visuelle et formation professionnelle certifiante à Lubumbashi.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-3 text-sm uppercase tracking-wider text-gray-300">Liens rapides</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {["Programme", "Avantages", "FAQ"].map((l) => (
                  <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-green-400 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-3 text-sm uppercase tracking-wider text-gray-300">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                  </svg>
                  <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-green-400">{PHONE}</a>
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Lubumbashi, Kapenda Coin
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth={1.8} /><line x1="16" y1="2" x2="16" y2="6" strokeWidth={1.8} /><line x1="8" y1="2" x2="8" y2="6" strokeWidth={1.8} /><line x1="3" y1="10" x2="21" y2="10" strokeWidth={1.8} />
                  </svg>
                  Session Avril 2026
                </p>
              </div>
              <div className="flex gap-3 mt-4">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-green-600 hover:bg-green-500 flex items-center justify-center transition-colors" aria-label="WhatsApp">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-blue-700 hover:bg-blue-600 flex items-center justify-center transition-colors" aria-label="Facebook">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 hover:opacity-90 flex items-center justify-center transition-opacity" aria-label="Instagram">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} SHARAF Consulting. Tous droits réservés. Lubumbashi, RDC
          </div>
        </div>
      </footer>
    </div>
  );
}
