"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Code2,
  Database,
  Gamepad2,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Phone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  Video,
  Wrench,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const WHATSAPP = "2290167463864";
const WHATSAPP_DISPLAY = "+229 01 67 46 38 64";
const PHONE_DISPLAY = "+229 01 43 52 43 57";
const EMAIL = "christianadikpeto52@gmail.com";

type Project = {
  id: string;
  title: string;
  tag: string;
  year: string;
  status: string;
  img?: string;
  gallery?: string[];
  gradient?: string;
  desc: string;
  role: string;
  stack: string[];
  features: string[];
  link?: string;
  linkLabel?: string;
};

const featured: Project[] = [
  {
    id: "gangstar",
    img: "/images/projet-gangstar-accueil.webp",
    gallery: ["/images/projet-gangstar-accueil.webp", "/images/projet-gangstar-en-jeu.webp", "/images/projet-gangstar-course-groupe.webp", "/images/projet-gangstar-retrouve.webp", "/images/projet-gangstar-zemidjan.webp", "/images/projet-gangstar-mobile.webp"],
    title: "Gangstar Bénin",
    tag: "Jeu web · Cotonou en 3D",
    year: "2026",
    status: "En développement actif",
    gradient: "linear-gradient(150deg,#123524 0%,#0e3a3a 55%,#f2a33c 160%)",
    desc: "Jeu en cours de développement, déjà jouable en ligne. Un jeu web situé à Cotonou : quartiers nommés, lieux publics béninois, conduite, minimap et missions, construit sur les vraies routes de la ville.",
    role: "Conception et développement du jeu, choix des lieux et des mécaniques.",
    stack: ["Web 3D", "Cartes réelles", "Game design"],
    features: [
      "Cotonou reconnaissable : Étoile Rouge, Amazone, quartiers nommés",
      "Modes visite, course et recherche de lieu",
      "Jouable sur téléphone et ordinateur, sans installation",
    ],
    link: "https://gangstar-benin.vercel.app/",
    linkLabel: "Jouer à Gangstar Bénin",
  },
  {
    id: "catech",
    gallery: ["/images/projet-ca-technology-accueil.webp", "/images/projet-ca-technology-services.webp", "/images/projet-ca-technology-boutique.webp", "/images/projet-ca-technology-boutique-produits.webp", "/images/projet-ca-technology-contact.webp", "/images/projet-ca-technology-apropos.webp", "/images/projet-ca-technology-mobile.webp"],
    title: "CA Technology",
    tag: "Entreprise · depuis 2024",
    year: "2024 →",
    status: "En activité à Togbin-Daho",
    img: "/images/logo-ca-technology.png",
    desc: "Mon entreprise de services informatiques à Togbin-Daho : maintenance, installation de systèmes, réseaux, boutique d'accessoires et contenus tech quotidiens.",
    role: "Fondateur : technique, relation client, site web et communication.",
    stack: ["Maintenance PC", "Réseaux", "Site + boutique en ligne"],
    features: [
      "Site vitrine et boutique en ligne",
      "Publications tech quotidiennes sur les réseaux",
      "Service de proximité pour particuliers, écoles et commerces",
    ],
    link: "https://ca-technology-site.vercel.app/",
    linkLabel: "Voir le site CA Technology",
  },
];

const projects: Project[] = [
  {
    id: "papyrus",
    gallery: ["/images/projet-papyrus.webp", "/images/projet-papyrus-caisse.webp", "/images/projet-papyrus-articles.webp", "/images/projet-papyrus-stock.webp", "/images/projet-papyrus-ventes.webp", "/images/projet-papyrus-clients.webp", "/images/projet-papyrus-fournisseurs.webp", "/images/projet-papyrus-rapports.webp", "/images/projet-papyrus-parametres.webp", "/images/projet-papyrus-creation.webp", "/images/projet-papyrus-mobile.webp"],
    title: "Papyrus — Gestion de boutique",
    tag: "Logiciel de gestion",
    year: "2026",
    status: "En ligne",
    img: "/images/projet-papyrus.webp",
    desc: "Application complète de gestion de boutique : caisse, ventes, devis et factures, stock, achats, fournisseurs, clients, dépenses et rapports, avec rôles administrateur, caissier et magasinier.",
    role: "Conception et développement de l'application, pensée pour les boutiques de fournitures et services.",
    stack: ["Caisse & stock", "Rapports", "Application web"],
    features: [
      "Caisse avec tarifs détail et gros, Mobile Money et crédit",
      "Stock, réapprovisionnement et étiquettes de prix",
      "Tableau de bord : chiffre d'affaires, bénéfice, créances",
    ],
    link: "https://papyrus-gestion-boutique.vercel.app/",
    linkLabel: "Ouvrir Papyrus",
  },
  {
    id: "cvstudio",
    gallery: ["/images/projet-cv-studio.webp", "/images/projet-cv-studio-classique.webp", "/images/projet-cv-studio-moderne.webp", "/images/projet-cv-studio-creatif.webp", "/images/projet-cv-studio-assistant.webp", "/images/projet-cv-studio-diagnostic.webp", "/images/projet-cv-studio-import.webp", "/images/projet-cv-studio-experiences.webp", "/images/projet-cv-studio-resume.webp", "/images/projet-cv-studio-accueil.webp", "/images/projet-cv-studio-mobile.webp"],
    title: "CV Studio",
    tag: "Logiciel · IA locale",
    year: "2026",
    status: "En ligne",
    img: "/images/projet-cv-studio.webp",
    desc: "Générateur de CV en ligne : formulaire en 5 étapes, aperçu en direct, 3 modèles, export PDF, import d'un CV existant, diagnostic et assistant IA qui tourne dans le navigateur, sans envoyer les données sur un serveur.",
    role: "Conception et développement, interface en français et en anglais.",
    stack: ["React", "TypeScript", "IA locale WebLLM"],
    features: [
      "Import PDF ou Word et pré-remplissage automatique",
      "Diagnostic du CV : score, points forts et conseils",
      "Assistant IA local, données jamais envoyées sur un serveur",
    ],
    link: "https://cv-studio-one-pearl.vercel.app/",
    linkLabel: "Ouvrir CV Studio",
  },
  {
    id: "academie",
    gallery: ["/images/projet-academie-quiz.webp", "/images/projet-academie-themes.webp", "/images/projet-academie-quiz-question.webp", "/images/projet-academie-examen.webp", "/images/projet-academie-flashcards.webp", "/images/projet-academie-jeux.webp", "/images/projet-academie-mot-mystere.webp", "/images/projet-academie-intrus.webp", "/images/projet-academie-parcours.webp", "/images/projet-academie-tableau-de-bord.webp", "/images/projet-academie-mobile.webp"],
    title: "Académie Quiz IT",
    tag: "Plateforme e-learning",
    year: "2026",
    status: "Code sur GitHub",
    img: "/images/projet-academie-quiz.webp",
    desc: "Plateforme de quiz informatique : 150 questions sur 10 thèmes, modes apprentissage et examen, flashcards, mini-jeux, certificats dès 80 % et classement des joueurs.",
    role: "Conception et développement de la plateforme et de son contenu.",
    stack: ["Next.js", "TypeScript", "Prisma · SQLite"],
    features: [
      "10 thèmes : HTML/CSS, JavaScript, React, SQL, réseau, Linux…",
      "Flashcards, salle de jeux et cahier de réussites",
      "Certificats automatiques et classement",
    ],
    link: "https://github.com/ChristianADIKPETO/academie-quiz-it",
    linkLabel: "Voir le code sur GitHub",
  },
  {
    id: "fll",
    title: "First Lego League Challenge — Bénin",
    tag: "Robotique",
    year: "2024",
    status: "1ère édition nationale",
    img: "/images/fll-ceremonie-1.webp",
    desc: "Conception, programmation et pilotage d'un robot de compétition en équipe, pour la première édition béninoise de la compétition internationale.",
    role: "Membre d'équipe : montage, programmation et ajustements sur le terrain.",
    stack: ["Robotique Lego", "Programmation", "Travail d'équipe"],
    features: [
      "Robot de compétition conçu et programmé en équipe",
      "Itérations rapides entre les matchs",
      "Photos réelles de l'événement au SCOP, avril 2024",
    ],
  },
  {
    id: "tinima",
    title: "Ateliers TINIMA — Sèmè City Open Park",
    tag: "Formation",
    year: "2025",
    status: "Co-formateur bénévole",
    img: "/images/projet-atelier-electronique.webp",
    desc: "Transmission du geste technique aux jeunes : robot moustache, découverte de l'électronique et découpe laser au Sèmè City Open Park.",
    role: "Co-formateur bénévole sur les ateliers robotique et électronique.",
    stack: ["Électronique", "Robotique", "Pédagogie"],
    features: [
      "Chaque participant repart avec une réalisation",
      "Apprendre en construisant, pas en regardant",
      "Ateliers concrets, adaptés aux débutants",
    ],
  },
  {
    id: "algostudio",
    gallery: ["/images/projet-algostudio-01-editeur.webp", "/images/projet-algostudio-02-pas-a-pas.webp", "/images/projet-algostudio-03-fenetre-execution.webp", "/images/projet-algostudio-04-organigramme.webp", "/images/projet-algostudio-05-apprendre.webp", "/images/projet-algostudio-06-ia.webp", "/images/projet-algostudio-07-variables.webp", "/images/projet-algostudio-08-trace.webp", "/images/projet-algostudio-09-console.webp", "/images/projet-algostudio-10-verifier-erreur.webp", "/images/projet-algostudio-11-verifier-ok.webp", "/images/projet-algostudio-12-debogage-editeur.webp"],
    title: "AlgoStudio",
    tag: "Logiciel",
    year: "En cours",
    status: "En développement actif",
    img: "/images/projet-algostudio-01-editeur.webp",
    desc: "Un environnement de programmation pour l'algorithmique en français : écrire, exécuter, déboguer, puis convertir le pseudocode vers un vrai langage.",
    role: "Conception de l'outil et de l'expérience d'apprentissage.",
    stack: ["Algorithmique", "Pseudocode", "Outil pédagogique"],
    features: [
      "Algorithmique entièrement en français",
      "Exécution et débogage pas à pas",
      "Passerelle du pseudocode au code réel",
    ],
  },
  {
    id: "dtm",
    gallery: ["/images/projet-dtm.webp", "/images/projet-dtm-curricula.webp", "/images/projet-dtm-lycees.webp", "/images/projet-dtm-formulaire.webp", "/images/projet-dtm-formulaire-rempli.webp", "/images/projet-dtm-recapitulatif.webp", "/images/projet-dtm-attestation.webp", "/images/projet-dtm-mobile.webp"],
    title: "Portail de pré-inscription DTM",
    tag: "Logiciel · collectif",
    year: "2026",
    status: "En ligne",
    img: "/images/projet-dtm.webp",
    desc: "Portail de pré-inscription aux lycées techniques et professionnels pour le DTM, avec attestation PDF fidèle au modèle officiel, conçu en groupe.",
    role: "Travail en groupe : conception et interface simple pour les utilisateurs.",
    stack: ["Web hors ligne", "Formulaires", "Travail en groupe"],
    features: [
      "Attestation de pré-inscription téléchargeable en PDF",
      "15 lycées techniques, 12 métiers DTM, 12 départements",
      "Données protégées : rien n'est conservé dans le navigateur",
    ],
    link: "https://preinscription-dtm.vercel.app/",
    linkLabel: "Ouvrir le portail DTM",
  },
  {
    id: "epi",
    title: "Facturation EPI Service Plus",
    tag: "Gestion",
    year: "Projet",
    status: "Outil local",
    img: "/images/projet-facturation-epi.webp",
    desc: "Générateur de factures complet pour l'entreprise EPI Service Plus, utilisable sans connexion Internet, au quotidien au bureau.",
    role: "Conception de l'outil de facturation local.",
    stack: ["Facturation", "Outil hors ligne", "Bureautique"],
    features: [
      "Factures générées localement, sans Internet",
      "Informations entreprise et clients intégrées",
      "Adapté à un usage quotidien au bureau",
    ],
  },
  {
    id: "voeux",
    gallery: ["/images/projet-voeux-accueil.webp", "/images/projet-voeux-cadeau-ouvert.webp", "/images/projet-voeux-personnalisation.webp", "/images/projet-voeux-mobile.webp"],
    title: "Sites de vœux à partager",
    tag: "Web",
    year: "2026",
    status: "En ligne",
    gradient: "linear-gradient(150deg,#2b1a4d 0%,#6d28d9 60%,#f2a33c 170%)",
    desc: "Deux sites de vœux de Noël et de Nouvel An à partager par lien, en version personnelle et en version CA Technology, avec personnalisation du prénom.",
    role: "Conception, design et mise en ligne des deux versions.",
    stack: ["Site web", "Animations", "Partage par lien"],
    features: [
      "Message personnalisé avec le prénom du destinataire",
      "Mode clair et sombre",
      "Partage simple par lien WhatsApp",
    ],
    link: "https://voeux-de-christian-v2.vercel.app/",
    linkLabel: "Voir le site de vœux",
  },
];

const techs = [
  "Maintenance PC",
  "Windows",
  "Linux",
  "Câblage RJ45",
  "Réseaux",
  "VirtualBox",
  "Microsoft Access",
  "Excel",
  "Robotique",
  "Next.js",
  "TypeScript",
  "Montage vidéo CapCut",
  "Cybersécurité",
];

const nav = [
  ["À propos", "#apropos"],
  ["Projets", "#projets"],
  ["Services", "#services"],
  ["Contenu", "#contenu"],
  ["Compétences", "#competences"],
  ["Parcours", "#parcours"],
  ["Galerie", "#galerie"],
] as const;

function SectionHead({
  num,
  label,
  title,
  sub,
}: {
  num: string;
  label: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="mb-10"
    >
      <p className="mb-3 text-sm font-semibold tracking-widest uppercase">
        <span className="accent">{num}</span>
        <span className="muted"> · {label}</span>
      </p>
      <h2 className="serif text-4xl leading-tight font-semibold text-balance sm:text-5xl">
        {title}
      </h2>
      {sub ? <p className="muted mt-4 max-w-2xl text-lg">{sub}</p> : null}
    </motion.div>
  );
}

function ProjectVisual({ p, tall }: { p: Project; tall?: boolean }) {
  if (p.img) {
    return (
      <div
        className={`relative w-full overflow-hidden ${tall ? "h-72" : "h-52"} ${p.id === "catech" ? "bg-[#f7f9fc]" : ""}`}
      >
        <Image
          src={p.img}
          alt={p.id === "catech" ? "Logo CA Technology" : p.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={
            p.id === "catech"
              ? "object-contain p-6 transition duration-500 group-hover:scale-105"
              : "object-cover transition duration-500 group-hover:scale-105"
          }
        />
      </div>
    );
  }
  return (
    <div
      className={`relative flex w-full items-end overflow-hidden p-6 ${tall ? "h-72" : "h-52"}`}
      style={{ background: p.gradient }}
    >
      {p.id === "gangstar" ? (
        <Gamepad2 className="absolute top-6 right-6 size-16 text-white/25" />
      ) : (
        <Sparkles className="absolute top-6 right-6 size-16 text-white/25" />
      )}
      <div>
        <p className="serif text-3xl font-semibold text-white">{p.title}</p>
        <p className="mt-1 text-sm text-white/80">
          {p.id === "gangstar"
            ? "Cotonou · quartiers · missions · conduite"
            : "Noël · Nouvel An · prénom personnalisé"}
        </p>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [light, setLight] = useState(false);
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);
  const [photo, setPhoto] = useState<{ src: string; caption: string } | null>(null);
  const [form, setForm] = useState({ nom: "", message: "" });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setPhoto(null);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sendWhatsApp = () => {
    if (!form.nom.trim() || !form.message.trim()) {
      setFormError("Indique ton nom et ton message, puis réessaie.");
      return;
    }
    setFormError("");
    const text = `Bonjour Christian,\n\n${form.message.trim()}\n\n— ${form.nom.trim()}`;
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const sendEmail = () => {
    if (!form.nom.trim() || !form.message.trim()) {
      setFormError("Indique ton nom et ton message, puis réessaie.");
      return;
    }
    setFormError("");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Contact portfolio — ${form.nom.trim()}`,
    )}&body=${encodeURIComponent(`${form.message.trim()}\n\n— ${form.nom.trim()}`)}`;
  };

  return (
    <div className={`pf min-h-screen ${light ? "light" : "dark"}`}>
      {/* Navigation */}
      <header className="nav-blur fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <a href="#accueil" className="flex items-center gap-3" aria-label="Retour à l'accueil">
            <span
              className="flex size-10 items-center justify-center rounded-xl font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              CA
            </span>
            <span className="leading-tight">
              <span className="block font-semibold">Christian</span>
              <span className="muted block text-xs tracking-widest">ADIKPETO</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex" aria-label="Navigation principale">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="muted transition hover:opacity-100" style={{ color: "inherit" }}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLight((v) => !v)}
              aria-label={light ? "Passer en mode sombre" : "Passer en mode clair"}
              className="rounded-full"
            >
              {light ? <Moon className="size-5" /> : <Sun className="size-5" />}
            </Button>
            <a href="#contact" className="btn-accent hidden !px-5 !py-2.5 text-sm sm:inline-flex">
              Me contacter
            </a>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMenu((v) => !v)}
              aria-label="Ouvrir le menu"
              aria-expanded={menu}
              className="rounded-full lg:hidden"
            >
              {menu ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
        {menu ? (
          <nav className="nav-blur px-4 pt-2 pb-4 lg:hidden" aria-label="Menu mobile">
            <div className="flex flex-col gap-1">
              {[...nav, ["Contact", "#contact"] as const].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenu(false)}
                  className="rounded-xl px-4 py-3 font-medium"
                  style={{ background: "var(--surface)" }}
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main id="accueil">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-4 pt-28 pb-14 sm:px-6 lg:pt-36">
          <div className="grid items-center gap-10 lg:grid-cols-[240px_1fr_340px]">
            {/* Carte projet signature */}
            <motion.a
              href="https://gangstar-benin.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="card card-hover group order-3 block overflow-hidden lg:order-1"
            >
              <div
                className="flex h-56 flex-col justify-between p-5 lg:h-[430px]"
                style={{ background: "linear-gradient(170deg,#123524 0%,#0e3a3a 60%,#f2a33c 180%)" }}
              >
                <Gamepad2 className="size-10 text-white/70" />
                <div>
                  <p className="text-xs font-semibold tracking-widest text-white/70 uppercase">
                    Projet signature
                  </p>
                  <p className="serif mt-1 text-3xl font-semibold text-white">Gangstar Bénin</p>
                  <p className="mt-2 text-sm text-white/80">
                    Visite et joue dans Cotonou en 3D, directement dans le navigateur.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
                    Jouer <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </div>
            </motion.a>

            {/* Texte */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="chip">
                  <span className="pulse-dot inline-block size-2 rounded-full" style={{ background: "var(--teal)" }} />
                  Disponible pour interventions &amp; projets
                </span>
                <span className="muted text-sm font-medium tracking-widest uppercase">
                  Portfolio · 2026
                </span>
              </div>
              <h1 className="serif mt-6 text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl xl:text-7xl">
                Je suis Christian ADIKPETO
              </h1>
              <p className="accent mt-4 text-xl font-semibold sm:text-2xl">
                Technicien IMI &amp; fondateur de CA Technology
              </p>
              <p className="muted mt-5 max-w-xl text-lg leading-relaxed">
                J&apos;installe, je répare, je mets en réseau et je transmets. De la carte mère
                au site web, de la robotique au montage vidéo, je construis des solutions
                concrètes ici, à Cotonou.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projets" className="btn-accent">
                  Voir mes projets <ArrowRight className="size-4" />
                </a>
                <a href="#contact" className="btn-ghost">
                  Me contacter
                </a>
              </div>
              <dl className="mt-10 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
                {[
                  ["11", "Réalisations présentées"],
                  ["2", "Sélections IOAI"],
                  ["3", "Langues parlées"],
                  ["2024", "Fondation CA Technology"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="serif text-3xl font-semibold">{value}</dd>
                    <dd className="muted mt-1 text-sm">{label}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="order-2 lg:order-3"
            >
              <div className="card overflow-hidden">
                <div className="relative h-[380px] overflow-hidden bg-white lg:h-[430px]">
                  <Image
                    src="/images/christian-premier-plan.jpg"
                    alt="Portrait de Christian ADIKPETO"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-cover object-[38%_40%]"
                  />
                </div>
                <div className="p-5">
                  <p className="flex items-center gap-2 font-semibold">
                    <MapPin className="accent size-4" /> Togbin-Daho, Cotonou
                  </p>
                  <p className="muted mt-2 text-sm leading-relaxed">
                    Actuellement : fondateur de CA Technology, technicien en installation et
                    maintenance informatique.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bandeau technologies */}
          <div
            className="mt-14 overflow-hidden py-4"
            style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}
            aria-label="Technologies et savoir-faire"
          >
            <div className="marquee-track">
              {[...techs, ...techs].map((t, i) => (
                <span key={`${t}-${i}`} className="muted flex items-center gap-10 font-medium whitespace-nowrap">
                  {t} <span className="accent">/</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 01 À propos */}
        <section id="apropos" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
          <SectionHead
            num="01"
            label="À propos"
            title={
              <>
                La technologie comme vocation,{" "}
                <span className="accent">la proximité comme engagement.</span>
              </>
            }
          />
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-lg leading-relaxed">
                Diplômé Technicien en Installation et Maintenance Informatique (IMI) du Lycée
                Technique et Professionnel COULIBALY de Cotonou, j&apos;ai fondé CA Technology à
                Togbin-Daho en 2024.
              </p>
              <p className="muted mt-4 leading-relaxed">
                Depuis le lycée, démonter, comprendre, réparer et améliorer font partie de mon
                quotidien : des premières cartes électroniques aux ateliers de robotique du Sèmè
                City Open Park, en passant par les Olympiades Internationales d&apos;IA. Ma
                conviction : le numérique béninois se construit avec des mains et des compétences
                locales.
              </p>
              <p className="muted mt-4 leading-relaxed">
                Aujourd&apos;hui, je mets cette expertise au service des particuliers, des écoles
                et des entreprises, et je prépare la suite en Sécurité Informatique à l&apos;IFRI.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip">Français · courant</span>
                <span className="chip">Fon · courant</span>
                <span className="chip">Anglais · débutant</span>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: SearchCheck,
                  title: "Diagnostic clair",
                  text: "Chaque panne est identifiée et expliquée en langage simple, avant toute intervention.",
                },
                {
                  icon: BadgeCheck,
                  title: "Travail vérifié",
                  text: "Chaque machine rendue est testée avant d'être livrée. Pas de surprise après.",
                },
                {
                  icon: HeartHandshake,
                  title: "Proximité & confiance",
                  text: "Un service humain et abordable, à l'écoute des clients de Togbin-Daho et de tout Cotonou.",
                },
                {
                  icon: GraduationCap,
                  title: "Transmission",
                  text: "Former les jeunes à la robotique et à l'électronique : apprendre en construisant.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="card card-hover h-full p-6">
                    <Icon className="accent size-8" />
                    <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                    <p className="muted mt-2 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 Projets */}
        <section id="projets" className="scroll-mt-24 py-16" style={{ background: "var(--bg-2)" }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              num="02"
              label="Sélection"
              title={
                <>
                  Projets <span className="accent">populaires.</span>
                </>
              }
              sub="Clique sur un projet pour découvrir son histoire : contexte, rôle, technologies et résultat."
            />
            <div className="grid gap-6 lg:grid-cols-2">
              {featured.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { setSelected(p); setSlide(0); }}
                  className="card card-hover group overflow-hidden text-left"
                >
                  <ProjectVisual p={p} tall />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{p.tag}</Badge>
                      <span className="chip">{p.status}</span>
                    </div>
                    <h3 className="serif mt-4 text-3xl font-semibold">{p.title}</h3>
                    <p className="muted mt-2 leading-relaxed">{p.desc}</p>
                    <span className="accent mt-4 inline-flex items-center gap-2 font-semibold">
                      Découvrir le projet <ArrowRight className="size-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <h3 className="serif mt-14 text-3xl font-semibold">Autres réalisations</h3>
            <p className="muted mt-2">Touche un projet pour voir les détails.</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { setSelected(p); setSlide(0); }}
                  className="card card-hover group overflow-hidden text-left"
                >
                  <ProjectVisual p={p} />
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{p.tag}</Badge>
                      <span className="muted text-sm">{p.year}</span>
                    </div>
                    <h4 className="mt-3 text-xl font-semibold">{p.title}</h4>
                    <p className="muted mt-2 line-clamp-3 text-sm leading-relaxed">{p.desc}</p>
                    <span className="accent mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                      Détails <ArrowRight className="size-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 03 Services */}
        <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
          <SectionHead
            num="03"
            label="Services"
            title={
              <>
                Des services techniques <span className="accent">complets et de proximité.</span>
              </>
            }
            sub="Du dépannage d'urgence à la formation des jeunes talents, avec un devis clair avant chaque intervention."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Wrench,
                title: "Dépannage & maintenance",
                text: "Diagnostic, réparation matérielle et logicielle des PC Desktop et Laptop.",
                items: ["Diagnostic et réparation", "Remplacement de composants", "Nettoyage et optimisation"],
                price: "Optimisation dès 3 000 FCFA",
              },
              {
                icon: Network,
                title: "Réseaux & installation",
                text: "Câblage RJ45, configuration de switchs et routeurs, mise en réseau complète.",
                items: ["Cordons RJ45 sur mesure", "Switchs & routeurs", "Partage de fichiers"],
                price: "Installation système dès 5 000 FCFA",
              },
              {
                icon: Bot,
                title: "Formation & ateliers",
                text: "Initiation à la robotique, à l'électronique et à l'informatique pour les jeunes.",
                items: ["Robotique & électronique", "Découverte technique", "Ateliers sur site"],
                price: "Sur devis, selon le groupe",
              },
              {
                icon: Database,
                title: "Bureautique & données",
                text: "Documents, automatisation et bases de données Access pour votre activité.",
                items: ["Word, Excel, PowerPoint", "Bases de données Access", "Automatisation de tâches"],
                price: "Assistance à distance dès 2 000 FCFA",
              },
            ].map(({ icon: Icon, title, text, items, price }) => (
              <div key={title} className="card card-hover flex flex-col p-6">
                <Icon className="accent size-9" />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="muted mt-2 text-sm leading-relaxed">{text}</p>
                <ul className="muted mt-4 space-y-2 text-sm">
                  {items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <BadgeCheck className="accent mt-0.5 size-4 shrink-0" /> {it}
                    </li>
                  ))}
                </ul>
                <p className="accent mt-5 pt-2 text-sm font-semibold" style={{ borderTop: "1px solid var(--line)" }}>
                  {price}
                </p>
              </div>
            ))}
          </div>
          <div className="card mt-8 p-6 sm:p-8">
            <h3 className="serif text-2xl font-semibold">Ma méthode d&apos;intervention</h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["1", "Diagnostic", "Chaque panne identifiée et expliquée en langage clair."],
                ["2", "Devis clair", "Tu sais ce qui sera fait et à quel coût, avant de décider."],
                ["3", "Intervention", "Réparation ou installation, chaque geste vérifié."],
                ["4", "Tests & suivi", "Machine testée avant restitution, conseils d'entretien offerts."],
              ].map(([n, title, text]) => (
                <div key={n}>
                  <span
                    className="serif flex size-11 items-center justify-center rounded-full text-xl font-semibold"
                    style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
                  >
                    {n}
                  </span>
                  <h4 className="mt-3 font-semibold">{title}</h4>
                  <p className="muted mt-1 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 Contenu & montage */}
        <section id="contenu" className="scroll-mt-24 py-16" style={{ background: "var(--bg-2)" }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              num="04"
              label="Contenu & montage"
              title={
                <>
                  Je fais aussi <span className="accent">bouger les choses.</span>
                </>
              }
              sub="Tutoriels, astuces et vidéos tech chaque jour pour CA Technology, et vidéographie au Club des Créateurs de Contenu de l'IFRI."
            />
            <div className="mb-8 flex flex-wrap gap-2">
              {["Montage vidéo CapCut", "Tutoriels 9:16", "Contenus tech quotidiens", "Vidéographie d'événements", "Sous-titres & hooks"].map(
                (t) => (
                  <span key={t} className="chip">{t}</span>
                ),
              )}
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Video,
                  title: "TikTok CA Technology",
                  handle: "@ca.technology",
                  text: "Astuces Windows et mobile, sécurité et dépannage, en vidéos courtes et directes.",
                  href: "https://www.tiktok.com/@ca.technology",
                },
                {
                  icon: Camera,
                  title: "Instagram CA Technology",
                  handle: "@cadikpeto",
                  text: "Publications et stories quotidiennes : produits, conseils et coulisses de l'atelier.",
                  href: "https://www.instagram.com/cadikpeto",
                },
                {
                  icon: Clapperboard,
                  title: "Club des Créateurs de Contenu",
                  handle: "Pôle Vidéographie · IFRI",
                  text: "Membre actif du club : captation et montage des événements étudiants.",
                  href: "#parcours",
                },
              ].map(({ icon: Icon, title, handle, text, href }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="card card-hover group block p-6"
                >
                  <Icon className="accent size-9" />
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="accent mt-1 text-sm font-semibold">{handle}</p>
                  <p className="muted mt-2 text-sm leading-relaxed">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                    Voir <ArrowUpRight className="size-4" />
                  </span>
                </a>
              ))}
            </div>

            <h3 className="serif mt-14 flex items-center gap-3 text-3xl font-semibold">
              <BookOpen className="accent size-7" /> Réflexions &amp; tutoriels
            </h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  img: "/images/blog-hygiene.webp",
                  tag: "Cybersécurité",
                  title: "Protéger ses comptes : l'hygiène numérique pour tous",
                  meta: "Septembre 2026 · 5 min",
                },
                {
                  img: "/images/ioai-officiel.webp",
                  tag: "Intelligence artificielle",
                  title: "IOAI 2025 et 2026 : ce que les Olympiades d'IA m'ont appris",
                  meta: "Août 2026 · 6 min",
                },
                {
                  img: "/images/blog-rj45.webp",
                  tag: "Tutoriel",
                  title: "Câbler un cordon RJ45 proprement : la méthode du terrain",
                  meta: "Juin 2026 · 7 min",
                },
                {
                  img: "/images/blog-maintenance.webp",
                  tag: "Maintenance",
                  title: "Prolonger la vie de son PC : 6 gestes simples",
                  meta: "Mai 2026 · 5 min",
                },
              ].map((a) => (
                <article key={a.title} className="card card-hover group overflow-hidden">
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={a.img}
                      alt={a.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <Badge variant="secondary">{a.tag}</Badge>
                    <h4 className="mt-3 leading-snug font-semibold">{a.title}</h4>
                    <p className="muted mt-2 text-sm">{a.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 Compétences */}
        <section id="competences" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
          <SectionHead
            num="05"
            label="Compétences"
            title={
              <>
                Maîtrise <span className="accent">technique.</span>
              </>
            }
            sub="De la carte mère au réseau local, de la bureautique aux machines virtuelles — chaque compétence est reliée à des projets réels."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                n: "01",
                title: "Maintenance matérielle & systèmes",
                text: "Diagnostic et réparation PC Desktop et Laptop, installation Windows et Linux, dépannage et sécurisation des postes.",
                tags: ["RAM & disques", "Cartes mères", "Windows", "Linux", "Antivirus"],
                used: "Utilisée chaque semaine chez CA Technology",
              },
              {
                n: "02",
                title: "Réseaux informatiques",
                text: "Fabrication et câblage de cordons RJ45, configuration de switchs et routeurs, partage de fichiers et mise en réseau.",
                tags: ["RJ45 T568B", "Switchs", "Routeurs", "Réseau local"],
                used: "Utilisée dans les installations clients et la formation IMI",
              },
              {
                n: "03",
                title: "Bureautique, données & virtualisation",
                text: "Word, Excel et PowerPoint, bases de données Microsoft Access, machines virtuelles Oracle VirtualBox pour tester en sécurité.",
                tags: ["Excel", "Access", "VirtualBox", "Modèles métiers"],
                used: "Utilisée dans Facturation EPI et le Portail DTM",
              },
              {
                n: "04",
                title: "Programmation, robotique & sécurité",
                text: "Algorithmique en pseudocode, robotique de compétition, notions de cybersécurité (formation ASIN) et sensibilisation aux bonnes pratiques.",
                tags: ["Algorithmique", "Robotique", "Cybersécurité", "IA"],
                used: "Utilisée dans AlgoStudio, la FLL et les IOAI",
              },
            ].map((s) => (
              <div key={s.n} className="card card-hover p-6 sm:p-8">
                <p className="muted text-sm font-semibold tracking-widest">{s.n}</p>
                <h3 className="serif mt-2 text-2xl font-semibold">{s.title}</h3>
                <p className="muted mt-3 leading-relaxed">{s.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
                <p className="accent mt-5 text-sm font-semibold">{s.used}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 Parcours */}
        <section id="parcours" className="scroll-mt-24 py-16" style={{ background: "var(--bg-2)" }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              num="06"
              label="Parcours"
              title={
                <>
                  Mon <span className="accent">parcours.</span>
                </>
              }
              sub="Entre le terrain, la compétition et la transmission : des étapes qui se nourrissent les unes les autres."
            />
            <div className="relative ml-3 space-y-8 pl-8" style={{ borderLeft: "2px solid var(--line)" }}>
              {[
                {
                  date: "Juillet 2026",
                  title: "Présentation de la filière IMI devant le CNE",
                  place: "Lycée Technique COULIBALY",
                  text: "Choisi pour présenter la filière Installation et Maintenance Informatique au Conseil National de l'Éducation.",
                },
                {
                  date: "Mai 2026",
                  title: "Diplôme de Technicien IMI",
                  place: "Lycée Technique et Professionnel COULIBALY, Cotonou",
                  text: "Matériel, systèmes d'exploitation, réseaux et bureautique.",
                },
                {
                  date: "Avril – mai 2026",
                  title: "IOAI 2026 — Olympiades Internationales d'IA",
                  place: "Sélection nationale via Zindi",
                  text: "Participation à la phase de sélection de l'équipe représentative du Bénin.",
                },
                {
                  date: "Juillet 2025",
                  title: "Co-formateur bénévole — Ateliers TINIMA",
                  place: "Sèmè City Open Park, Cotonou",
                  text: "Robot moustache, découverte électronique et découpe laser pour les jeunes.",
                },
                {
                  date: "Mai – juillet 2025",
                  title: "Préparation aux IOAI 2025",
                  place: "Olympiades Internationales d'Intelligence Artificielle",
                  text: "Préparation intensive à l'édition 2025 des Olympiades d'IA.",
                },
                {
                  date: "Depuis 2024",
                  title: "Fondateur de CA Technology",
                  place: "Togbin-Daho, Cotonou",
                  text: "Maintenance, réseaux, installation de systèmes, boutique et contenus tech.",
                },
                {
                  date: "Décembre 2024",
                  title: "Introduction à la cybersécurité",
                  place: "ASIN — Lycée Technique COULIBALY",
                  text: "Formation de l'Agence des Systèmes d'Information et du Numérique du Bénin.",
                },
                {
                  date: "Avril 2024",
                  title: "First Lego League Challenge",
                  place: "1ère édition au Bénin",
                  text: "Compétition nationale de robotique, en équipe.",
                },
              ].map((item) => (
                <motion.div
                  key={`${item.date}-${item.title}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45 }}
                  className="relative"
                >
                  <span
                    className="absolute top-1.5 -left-[41px] size-4 rounded-full"
                    style={{ background: "var(--accent)", boxShadow: "0 0 0 5px var(--bg-2)" }}
                  />
                  <p className="accent text-sm font-semibold tracking-wide uppercase">{item.date}</p>
                  <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
                  <p className="muted text-sm font-medium">{item.place}</p>
                  <p className="muted mt-2 max-w-2xl leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
            <div className="card mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
              <GraduationCap className="accent size-10 shrink-0" />
              <div>
                <h3 className="serif text-2xl font-semibold">Et demain ?</h3>
                <p className="muted mt-1 leading-relaxed">
                  Poursuivre mes études supérieures à l&apos;IFRI en Sécurité Informatique :
                  préinscription en cours, objectif en voie de concrétisation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 07 Galerie */}
        <section id="galerie" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
          <SectionHead
            num="07"
            label="Galerie"
            title={
              <>
                Sur le <span className="accent">terrain.</span>
              </>
            }
            sub="Événements, compétition et ateliers. Clique sur une photo pour l'agrandir."
          />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { src: "/images/fll-ceremonie-1.webp", caption: "Cérémonie d'ouverture FLL 2024, au SCOP" },
              { src: "/images/fll-ceremonie-2.webp", caption: "First Lego League 2024 au Bénin" },
              { src: "/images/fll-ceremonie-3.webp", caption: "Moments de la compétition FLL 2024" },
              { src: "/images/fll-equipe.webp", caption: "Programme des matchs FLL 2024" },
              { src: "/images/ioai-2026-concours.webp", caption: "Concours IOAI 2026" },
              { src: "/images/projet-atelier-electronique.webp", caption: "Ateliers TINIMA, Sèmè City Open Park" },
              { src: "/images/christian-expert.webp", caption: "Christian ADIKPETO" },
              { src: "/images/comp-maintenance.webp", caption: "Maintenance matérielle (illustration)" },
            ].map((g) => (
              <button
                key={g.src}
                type="button"
                onClick={() => setPhoto(g)}
                className="group relative h-52 overflow-hidden rounded-3xl text-left sm:h-64"
                aria-label={`Agrandir : ${g.caption}`}
              >
                <Image
                  src={g.src}
                  alt={g.caption}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 text-sm font-medium text-white">
                  {g.caption}
                </span>
              </button>
            ))}
          </div>
          <p className="muted mt-4 text-sm">
            Photos d&apos;événements réelles ; les visuels techniques sont des illustrations.
          </p>
        </section>

        {/* 08 Contact */}
        <section id="contact" className="scroll-mt-24 py-16" style={{ background: "var(--bg-2)" }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              num="08"
              label="Contact"
              title={
                <>
                  Échangeons. <span className="accent">Un problème, un projet ?</span>
                </>
              }
              sub="Panne, installation réseau, formation ou conseil : parlons-en. Réponse rapide par WhatsApp ou appel direct."
            />
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                {[
                  {
                    icon: Phone,
                    label: "Appel direct",
                    value: PHONE_DISPLAY,
                    href: "tel:+2290143524357",
                  },
                  {
                    icon: Briefcase,
                    label: "WhatsApp CA Technology",
                    value: WHATSAPP_DISPLAY,
                    href: `https://wa.me/${WHATSAPP}`,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: EMAIL,
                    href: `mailto:${EMAIL}`,
                  },
                  {
                    icon: MapPin,
                    label: "Localisation & horaires",
                    value: "Togbin-Daho, Cotonou · Lun–Sam 08h–19h · Dim 10h–16h · Fermé les jours de fête",
                  },
                ].map(({ icon: Icon, label, value, href }) => {
                  const inner = (
                    <>
                      <span
                        className="flex size-12 shrink-0 items-center justify-center rounded-2xl"
                        style={{ background: "var(--surface-2)" }}
                      >
                        <Icon className="accent size-6" />
                      </span>
                      <span>
                        <span className="muted block text-sm">{label}</span>
                        <span className="block font-semibold break-words">{value}</span>
                      </span>
                      {href ? <ArrowUpRight className="muted ml-auto size-5 shrink-0" /> : null}
                    </>
                  );
                  return href ? (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="card card-hover flex items-center gap-4 p-5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={label} className="card flex items-center gap-4 p-5">
                      {inner}
                    </div>
                  );
                })}
                <div className="card p-5">
                  <p className="muted mb-3 text-sm font-medium">Réseaux</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      ["Facebook", "https://www.facebook.com/ChristianAdikpeto"],
                      ["LinkedIn", "https://www.linkedin.com/in/christian-adikpeto-29951a36b"],
                      ["GitHub", "https://github.com/ChristianADIKPETO"],
                      ["Instagram CA", "https://www.instagram.com/cadikpeto"],
                      ["TikTok CA", "https://www.tiktok.com/@ca.technology"],
                      ["TikTok perso", "https://www.tiktok.com/@christian_adikpeto"],
                    ].map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chip transition hover:opacity-80"
                      >
                        {label} <ArrowUpRight className="size-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card p-6 sm:p-8">
                <h3 className="serif text-2xl font-semibold">Décris ton besoin</h3>
                <p className="muted mt-2 text-sm leading-relaxed">
                  Le message sera préparé dans WhatsApp ou dans ta messagerie. Aucun serveur
                  n&apos;est utilisé, rien n&apos;est enregistré ici.
                </p>
                <div className="mt-6 space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="nom">Ton nom</Label>
                    <Input
                      id="nom"
                      placeholder="Ex. Marie K."
                      value={form.nom}
                      onChange={(e) => setForm({ ...form, nom: e.target.value })}
                      className="!h-auto"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Ton message</Label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Ex. Mon ordinateur ne s'allume plus…"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  {formError ? (
                    <p className="text-sm font-medium text-red-500" role="alert">
                      {formError}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={sendWhatsApp} className="btn-accent">
                      Envoyer sur WhatsApp <ArrowRight className="size-4" />
                    </button>
                    <button type="button" onClick={sendEmail} className="btn-ghost">
                      <Mail className="size-4" /> Par email
                    </button>
                  </div>
                </div>
                <p className="muted mt-6 flex items-center gap-2 text-sm">
                  <ShieldCheck className="accent size-4" />
                  Devis clair et validé avec toi avant toute intervention.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid var(--line)" }}>
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="flex items-center gap-3 font-semibold">
              <span
                className="flex size-9 items-center justify-center rounded-lg text-sm font-bold"
                style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
              >
                CA
              </span>
              Christian ADIKPETO
            </p>
            <p className="muted mt-2 text-sm">
              Technicien IMI · Fondateur de CA Technology · Togbin-Daho, Cotonou, Bénin
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium" aria-label="Pied de page">
            {nav.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pb-8 text-sm sm:px-6"
          style={{ color: "var(--muted)" }}
        >
          <span>© 2026 Christian ADIKPETO — CA Technology. Tous droits réservés.</span>
          <a href="#accueil" className="font-medium">
            Retour en haut ↑
          </a>
        </div>
      </footer>

      {/* Fenêtre détail projet */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 32 }}
              transition={{ duration: 0.3 }}
              className="card max-h-[92vh] w-full max-w-2xl overflow-y-auto !rounded-b-none sm:!rounded-b-[1.25rem]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="group relative">
                {selected.gallery && selected.gallery.length > 1 ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <Image
                      src={selected.gallery[slide % selected.gallery.length]}
                      alt={`${selected.title} — capture ${slide + 1} sur ${selected.gallery.length}`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 672px"
                    />
                    <button type="button" aria-label="Capture précédente" onClick={() => setSlide((slide - 1 + selected.gallery!.length) % selected.gallery!.length)} className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"><ChevronLeft className="size-5" /></button>
                    <button type="button" aria-label="Capture suivante" onClick={() => setSlide((slide + 1) % selected.gallery!.length)} className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"><ChevronRight className="size-5" /></button>
                    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                      {selected.gallery.map((g, i) => (
                        <button key={g} type="button" aria-label={`Capture ${i + 1}`} onClick={() => setSlide(i)} className={`h-2 rounded-full transition-all ${i === slide ? "w-6 bg-white" : "w-2 bg-white/50"}`} />
                      ))}
                    </div>
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white">{slide + 1} / {selected.gallery.length}</span>
                  </div>
                ) : (
                  <ProjectVisual p={selected} tall />
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Fermer"
                  className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{selected.tag}</Badge>
                  <span className="chip">{selected.status}</span>
                  <span className="muted text-sm">{selected.year}</span>
                </div>
                <h3 className="serif mt-4 text-3xl font-semibold">{selected.title}</h3>
                <p className="muted mt-3 leading-relaxed">{selected.desc}</p>
                <p className="mt-4 leading-relaxed">
                  <span className="accent font-semibold">Mon rôle : </span>
                  {selected.role}
                </p>
                <ul className="mt-5 space-y-2">
                  {selected.features.map((f) => (
                    <li key={f} className="flex gap-2 leading-relaxed">
                      <BadgeCheck className="accent mt-1 size-5 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.stack.map((s) => (
                    <span key={s} className="chip">
                      <Code2 className="size-3.5" /> {s}
                    </span>
                  ))}
                </div>
                {selected.link ? (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent mt-7"
                  >
                    {selected.linkLabel} <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <p className="muted mt-7 flex items-center gap-2 text-sm">
                    <Trophy className="accent size-4" />
                    Pas de démo publique pour ce projet : demande-moi les détails en contact.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Lightbox galerie */}
      <AnimatePresence>
        {photo ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={photo.caption}
            onClick={() => setPhoto(null)}
          >
            <figure className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <div className="relative h-[75vh] overflow-hidden rounded-3xl">
                <Image src={photo.src} alt={photo.caption} fill sizes="100vw" className="object-contain" />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
                <span>{photo.caption}</span>
                <button
                  type="button"
                  onClick={() => setPhoto(null)}
                  aria-label="Fermer"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
                >
                  <X className="size-5" />
                </button>
              </figcaption>
            </figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
