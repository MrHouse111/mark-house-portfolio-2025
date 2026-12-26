import React, { useState } from 'react';
import Head from 'next/head';
import {
  Github,
  Linkedin,
  Mail,
  Shield,
  Code,
  ExternalLink,
  Smartphone,
  Globe,
  Menu,
  X,
  CheckCircle2,
  Briefcase,
  Cpu,
  Server,
  Database,
  ChevronRight,
  Settings,
  Layers,
  Lock,
  Sparkles,
  Building2,
  Rocket
} from 'lucide-react';

const CONTENT = {
  sr: {
    meta: {
      title: 'Dušan Balešević | AI Systems & Security Architect • R&D Inovator',
      description:
        'Zvanični inženjerski i R&D portfolio Dušana Baleševića. AI arhitektura, duboka korelacija podataka, sajber-bezbednost (Meta Whitehat Hall of Fame), istraživanje Teslinog nasleđa i pionirske tehnološke platforme.'
    },
    nav: {
      about: 'Profil',
      tesla: 'Tesla & AI R&D',
      ventures: 'Pionirski Sistemi',
      credentials: 'Akreditacije & Iskustvo',
      contact: 'Kontakt'
    },
    hero: {
      badge: 'AI INŽENJER • R&D INOVATOR • TESLIJANAC',
      location: 'Nova Pazova, Srbija',
      name: 'Dušan Balešević',
      rolePrimary: 'AI Systems & Security Architect',
      roleSecondary: 'Istraživač Teslinog Rada & Pionirskih Tehnologija',
      summary:
        'Projektujem produkcione softverske ekosisteme, napredne AI arhitekture za duboku korelaciju podataka i bezbednosne protokole. Zvanično uvršten u Meta (Facebook / WhatsApp) Whitehat Kuću Slavnih i Google sertifikovani AI & Cloud inženjer — vođen Teslijanskom filozofijom stvaranja tehnologija koje otvaraju potpuno nova svetska tržišta.',
      ctaPrimary: 'Zakaži Sastanak',
      ctaSecondary: 'Istraži AI R&D i Projekte',
      portraitCaption: 'Dušan Balešević — Lead AI & Security Systems Architect',
      stats: [
        { value: 'Meta Whitehat', label: 'Hall of Fame (WhatsApp 2FA)' },
        { value: '11× Google Hub', label: 'Premium Tier & Gemini Agent Ready' },
        { value: 'Full-Stack + R&D', label: 'Od Ideje i Hardvera do Produkcije' },
        { value: 'Teslijanac', label: 'Sistemska Rezonancija & Inovacije' }
      ]
    },
    teslaSection: {
      eyebrow: 'NAUČNO-INŽENJERSKA VIZIJA & DEEP-TECH R&D',
      title: 'Teslijanski Inženjerski Pristup & AI Sistemi Visokog Dometa',
      subtitle:
        'Istinski pionirski proboji nastaju na preseku fundamentalnih prirodnih zakona, nekonvencionalnog inženjerskog mišljenja i savremene veštačke inteligencije.',
      manifestoTitle: 'Posvećenost Radu i Principima Nikole Tesle',
      manifestoText:
        'Kao posvećeni Teslijanac i proučavalac rada Nikole Tesle, svakom problemu pristupam kroz principe sistemske harmonije, energetsko-informacione efikasnosti, frekventnih obrazaca i uzročno-posledične povezanosti pojava. Umesto kopiranja postojećih softverskih šablona, cilj mog rada je razvoj originalnih domaćih tehnologija sa potencijalom globalnog pionirstva.',
      pillars: [
        {
          tag: 'FUNDAMENTALNI AI R&D • HIGH-COMPUTE',
          title: 'Višedimenzionalna AI Korelacija Podataka',
          desc: 'Razvoj napredne AI metodologije za otkrivanje dubokih, skrivenih korelacionih zakona u kompleksnim i naizgled nepovezanim skupovima podataka. Postavljena hipoteza i arhitektura zahtevaju visoku AI procesorsku snagu (HPC / GPU infrastrukturu) za eksperimentalnu verifikaciju u punoj skali — sa potencijalom fundamentalnog naučnog proboja najvišeg svetskog (Nobel) ranga.',
          note: 'Status: Postavljena konceptualna i algoritamska osnova • Prezentacija isključivo uživo strateškim R&D partnerima.'
        },
        {
          tag: 'AUTONOMNI SISTEMI & ODBRANA KOMUNIKACIJA',
          title: 'AI Sajber-Bezbednost & Multi-Agent Orkestracija',
          desc: 'Projektovanje autonomnih više-agentnih AI sistema, determinističke validacije podataka i zaštite kritičnih komunikacionih i telemetrijskih kanala. Zasnovano na direktnom istraživačkom iskustvu u pronalaženju kritičnih propusta u globalnim sistemima (Meta / WhatsApp autentifikacioni protokoli).',
          note: 'Primena: Vazduhoplovni R&D sistemi, autonomna logistika, korporativna i državna AI infrastruktura.'
        },
        {
          tag: 'CYBER THREAT INTELLIGENCE & OSINT',
          title: 'Deep Web & Dark Web Istraživanje',
          desc: 'Specijalizovana istraživanja i razvoj analitičkih alata za dubinsko mapiranje Deep Web i Dark Web izvora, rano otkrivanje kompromitovanih korporativnih/infrastrukturnih podataka (Data Breach Forensics) i proaktivnu identifikaciju sajber-pretnji pre njihove eskalacije.',
          note: 'Fokus: Etički defanzivni R&D, zaštita kritične infrastrukture i dubinska OSINT forenzika.'
        }
      ]
    },
    ventures: {
      eyebrow: 'PRODUKCIONI EKOSISTEMI & TRŽIŠNI MONOPOLI',
      title: 'Pionirske Platforme i Industrijski Inženjering',
      subtitle:
        'Spoj kompletnog softverskog razvoja (Next.js, Native Android Kotlin, Flutter, Cloud) sa realnim industrijskim i logističkim iskustvom.',
      featured: {
        badge: 'STRATEŠKI PROJEKAT • PIONIRSKI GLOBALNI KONCEPT',
        title: 'ŠtaKlopati — Nacionalna Gastro Mreža & Infrastruktura za Dron Habove',
        desc: 'Kompletno razvijena digitalna platforma (produkciona Android aplikacija na Google Play prodavnici v5.0, veb ekosistem, lokalni striming radio i gradska zajednica) osmišljena u dve faze tako da stvori potpuno novu kategoriju i prirodni tržišni monopol kakav još nije izveden u svetu:',
        phase1Title: 'Faza 1: Digitalno Osvajanje Tržišta (90–99% Pokrivenosti)',
        phase1Desc:
          'Potpuno besplatan upis za sve restorane u svim gradovima Srbije bez provizije od 30% na porudžbine i sa nultim troškom kurirske flote. Monetizacija kroz premium pozicije, lokalne B2B banere, radio zajednicu i viralni barter sistem.',
        phase2Title: 'Faza 2: ŠtaKlopati Food Habovi & Krovni Terminali za Kargo Dronove',
        phase2Desc:
          'Okupljanje gradskih restorana i kuhinja brze hrane u namenske lokalne ŠtaKlopati Habove (centralizovane gastro-centre) sa krovnim stanicama za dopunu i autonomno poletanje kargo dronova. Polazak svih porudžbina sa jedne centralne tačke rešava ključnu prepreku urbane vazdušne dostave hrane i pozicionira strateškog partnera kao prvog svetskog pionira u ovoj oblasti.',
        stack: ['Android (Google Play v5.0)', 'Next.js / Web', 'Supabase PostgreSQL', 'AI Menu Agents', 'Streaming Radio', 'Drone Hub R&D'],
        primaryLink: 'https://staklopati-hub.vercel.app',
        primaryLinkText: 'Otvori ŠtaKlopati Partner Hub'
      },
      others: [
        {
          type: 'B2B INDUSTRIJSKI SOFTVER',
          title: 'Berza Plastičara Srbije',
          desc: 'Specijalizovana B2B digitalna berza za industriju polimera, reciklaže i industrijskih mašina u Srbiji. Objedinjuje Native Android aplikaciju (Kotlin, Jetpack Compose, Material 3) i ultra-brzu Zero-Bloat PWA platformu (<55 KB) za direktno povezivanje proizvođača.',
          stack: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore', 'Zero-Bloat PWA'],
          link: 'https://github.com/MrHouse111',
          linkText: 'GitHub Repozitorijumi'
        },
        {
          type: 'MAŠINSKA AUTOMATIZACIJA & CAD',
          title: 'Parametarsko Projektovanje Industrijskih Ekstruzionih Linija',
          desc: 'Python inženjerski paket za automatski proračun i parametarsko generisanje 2D/3D tehničkih šema za industrijske LDPE ekstrudere i linije regranulacije — direktan spoj rukovođenja fabričkom proizvodnjom i softverske automatizacije.',
          stack: ['Python', 'Parametarski CAD', 'Termodinamika Polimera', 'Industrijski Procesi'],
          link: 'https://github.com/MrHouse111',
          linkText: 'Tehnički Pregled'
        },
        {
          type: 'DEEP / DARK WEB RESEARCH & OSINT',
          title: 'Threat Intelligence & Breach Exposure Sistemi',
          desc: 'Razvoj namenskih OSINT i sajber-istraživačkih sistema za indeksiranje i korelaciju kompromitovanih baza podataka, analizu izloženosti kredencijala i praćenje bezbednosnih rizika na Deep Web i Dark Web mrežama u svrhe korporativne zaštite.',
          stack: ['Deep & Dark Web OSINT', 'Threat Intelligence', 'Data Forensics', 'AppSec'],
          link: 'https://github.com/MrHouse111',
          linkText: 'Bezbednosni R&D'
        }
      ]
    },
    credentials: {
      eyebrow: 'VERIFIKOVANE AKREDITACIJE & BIOGRAFIJA',
      title: 'Međunarodna Priznanja i Realno Industrijsko Iskustvo',
      awardsTitle: 'Zvanična Priznanja & Sertifikati',
      awards: [
        {
          org: 'Meta / Facebook Security (Whitehat Hall of Fame)',
          title: 'Otkriven Kritičan 2FA Bypass Propust na WhatsApp-u',
          year: '2024',
          desc: 'Samostalno identifikovao i odgovorno prijavio kritičnu ranjivost u logici dvofaktorske autentifikacije na aplikaciji WhatsApp. Zvanično verifikovano, zakrpljeno i nagrađeno od strane Meta Security Bug Bounty tima.'
        },
        {
          org: 'Google Certified',
          title: 'Google AI Developer & Google Cloud Developer',
          year: 'Aktivno',
          desc: 'Verifikovana ekspertiza u arhitekturi skalabilnih Google Cloud sistema, integraciji velikih jezičkih i multimodalnih AI modela (Gemini API) i orkestraciji autonomnih agenata.'
        },
        {
          org: 'Google / Coursera Professional Certificate',
          title: 'Google IT Automation with Python',
          year: '2024',
          desc: 'Profesionalna akreditacija za Python automatizaciju složenih sistema, obradu podataka i upravljanje infrastrukturom.'
        }
      ],
      googleBadgesBox: {
        tag: 'GOOGLE BUILDERS HUB • PREMIUM TIER VERIFIED',
        title: '11 Zvaničnih Google Developer & AI Bedževa',
        desc: 'Aktivni član najvišeg (Premium Tier) nivoa Google Developer Programa sa verifikovanim bedževima za razvoj Gemini AI agenata, Google Cloud inovacije i Android Studio inženjering:',
        items: [
          'Google Developer Program — Premium Tier (Dec 2026)',
          'Gemini Agent Ready (Feb 2026)',
          'Innovators Intermediate AI Skills Quest',
          'Google Cloud Innovator',
          'Project IDX User',
          'Cloud Shell in Cloud Documentation',
          'Android Studio — Rabbit Releases (Okt 2026)',
          'Android Studio User',
          'Chrome DevTools User',
          'Joined Google Developer Program',
          'Google Developer Learning (Tier 3)'
        ]
      },
      experienceTitle: 'Profesionalni i Industrijski Put',
      experience: [
        {
          period: '2023 – Danas',
          role: 'Lead AI, Full-Stack & Security Systems Architect',
          company: 'Samostalni R&D i Softverski Inženjering • Nova Pazova',
          desc: 'Arhitektura i razvoj kompletnih produkcionih web/mobilnih platformi (ŠtaKlopati, Berza Plastičara Srbije), razvoj AI agenata, bezbednosna revizija sistema i fundamentalno istraživanje AI korelacije podataka.'
        },
        {
          period: '2023 – 2024',
          role: 'Šef Proizvodnje i Optimizacije Procesa (Head of Production)',
          company: '100-PLAST • Nova Pazova',
          desc: 'Rukovođenje industrijskim pogonom za ekstruziju polimera, hidrauličnim presama i linijama regranulata; kalibracija termodinamičkih parametara i digitalizacija praćenja proizvodnog učinka.'
        },
        {
          period: '2021 – 2023',
          role: 'Rukovodilac Postrojenja (WWTP) i Laboratorijski Tehničar',
          company: 'ALUMIL YU INDUSTRY A.D. • Nova Pazova',
          desc: 'Samostalno vođenje industrijskog postrojenja za hemijsko-fizički tretman voda, laboratorijske analize, precizno doziranje i tehničko izveštavanje uprave u skladu sa najvišim industrijskim standardima.'
        }
      ]
    },
    contact: {
      eyebrow: 'DIREKTNA KOMUNIKACIJA ZA STRATEŠKU SARADNJU',
      title: 'Otvoren za Sastanak i Dugoročnu R&D Saradnju',
      desc: 'Ukoliko gradite pionirske sisteme u oblasti veštačke inteligencije, autonomne logistike, vazduhoplovnog R&D-a ili nacionalnih digitalnih platformi — stojim na raspolaganju za direktan sastanak i prezentaciju projekata uživo.',
      emailLabel: 'Direktan Email',
      phoneLabel: 'Direktan Telefon / WhatsApp / Viber',
      locationLabel: 'Baza',
      locationValue: 'Nova Pazova, Srbija (15 min od Beograda / Šimanovaca)',
      footerNote: '© 2026 Dušan Balešević • AI Systems & Security Architect • Teslijanski R&D'
    }
  },
  en: {
    meta: {
      title: 'Dušan Balešević | AI Systems & Security Architect • R&D Innovator',
      description:
        'Official engineering and R&D portfolio of Dušan Balešević. AI systems architecture, deep data correlation, cybersecurity (Meta Whitehat Hall of Fame), Nikola Tesla heritage research, and pioneering platforms.'
    },
    nav: {
      about: 'Profile',
      tesla: 'Tesla & AI R&D',
      ventures: 'Pioneering Systems',
      credentials: 'Credentials & Track Record',
      contact: 'Contact'
    },
    hero: {
      badge: 'AI ENGINEER • R&D INNOVATOR • TESLIAN RESEARCHER',
      location: 'Nova Pazova, Serbia',
      name: 'Dušan Balešević',
      rolePrimary: 'AI Systems & Security Architect',
      roleSecondary: 'Nikola Tesla Heritage Researcher & Deep-Tech Builder',
      summary:
        'Architecting production software ecosystems, high-dimensional AI data correlation engines, and resilient security protocols. Officially inducted into the Meta (Facebook / WhatsApp) Whitehat Hall of Fame and Google Certified AI & Cloud Engineer — driven by Teslian engineering principles to build category-defining technologies.',
      ctaPrimary: 'Schedule a Meeting',
      ctaSecondary: 'Explore AI R&D & Systems',
      portraitCaption: 'Dušan Balešević — Lead AI & Security Systems Architect',
      stats: [
        { value: 'Meta Whitehat', label: 'Hall of Fame (WhatsApp 2FA)' },
        { value: '11× Google Hub', label: 'Premium Tier & Gemini Agent Ready' },
        { value: 'Full-Stack + R&D', label: 'From Hardware & Lab to Production' },
        { value: 'Teslian Ethos', label: 'Systemic Resonance & Innovation' }
      ]
    },
    teslaSection: {
      eyebrow: 'SCIENTIFIC VISION & DEEP-TECH R&D',
      title: 'Teslian Engineering Philosophy & High-Impact AI Research',
      subtitle:
        'True technological breakthroughs emerge at the intersection of fundamental natural laws, unconventional systems thinking, and advanced artificial intelligence.',
      manifestoTitle: 'Dedication to Nikola Tesla’s Legacy & Methodology',
      manifestoText:
        'As a dedicated Teslian and researcher of Nikola Tesla’s work, I approach complex engineering problems through systemic harmony, energy-information efficiency, frequency patterns, and deep causal relationships. Rather than replicating standard software templates, my work focuses on creating original technologies capable of global pioneering leadership.',
      pillars: [
        {
          tag: 'FUNDAMENTAL AI R&D • HIGH-COMPUTE',
          title: 'High-Dimensional AI Data Correlation Engine',
          desc: 'Developing an advanced AI methodology for uncovering deep, hidden correlation laws across massive heterogeneous datasets. The underlying hypothesis and system architecture require dedicated high-performance AI compute (HPC / GPU clusters) for full-scale experimental proof — carrying the potential for world-class fundamental scientific discovery.',
          note: 'Status: Core conceptual & algorithmic framework established • Presented exclusively in person to strategic R&D partners.'
        },
        {
          tag: 'AUTONOMOUS SYSTEMS & COMMS SECURITY',
          title: 'AI Cybersecurity & Multi-Agent Orchestration',
          desc: 'Engineering closed-loop multi-agent AI orchestrators, deterministic validation pipelines, and resilient authentication/telemetry protection — backed by proven vulnerability discovery in global infrastructure (Meta / WhatsApp 2FA protocols).',
          note: 'Applications: Aerospace R&D systems, autonomous drone logistics, enterprise AI infrastructure.'
        },
        {
          tag: 'CYBER THREAT INTELLIGENCE & OSINT',
          title: 'Deep Web & Dark Web Research',
          desc: 'Specialized research and analytical tooling for mapping Deep Web and Dark Web intelligence sources, early corporate/infrastructure credential exposure detection (Data Breach Forensics), and proactive cyber-threat tracking.',
          note: 'Focus: Ethical defensive R&D, critical infrastructure protection, and deep OSINT forensics.'
        }
      ]
    },
    ventures: {
      eyebrow: 'PRODUCTION ECOSYSTEMS & CATEGORY MONOPOLIES',
      title: 'Pioneering Platforms & Industrial Engineering',
      subtitle:
        'Bridging full-cycle software architecture (Next.js, Native Android Kotlin, Cloud) with hands-on industrial manufacturing and physical systems leadership.',
      featured: {
        badge: 'FLAGSHIP VENTURE • PIONEERING GLOBAL MODEL',
        title: 'ŠtaKlopati — National Gastronomy Network & Future Drone Hub Infrastructure',
        desc: 'A production-verified digital ecosystem (live Android app on Google Play Store v5.0, web platform, local streaming radio, and city community) engineered in two strategic phases to establish an unprecedented market monopoly:',
        phase1Title: 'Phase 1: Full National Digital Coverage (90–99% Market Reach)',
        phase1Desc:
          '100% free onboarding for restaurants across all cities without 30% order commissions and with zero courier fleet overhead. Monetized via sponsored placements, local B2B banners, radio retention, and a viral barter loop.',
        phase2Title: 'Phase 2: Centralized ŠtaKlopati Food Hubs & Rooftop Cargo Drone Terminals',
        phase2Desc:
          'Consolidating city fast-food kitchens into dedicated ŠtaKlopati Hubs equipped with rooftop charging and launch terminals for autonomous cargo drones. Dispatching from a single centralized point per city solves the core economic bottleneck of urban aerial food delivery worldwide.',
        stack: ['Android (Google Play v5.0)', 'Next.js / Web', 'Supabase PostgreSQL', 'AI Menu Agents', 'Streaming Radio', 'Drone Hub R&D'],
        primaryLink: 'https://staklopati-hub.vercel.app',
        primaryLinkText: 'Open ŠtaKlopati Partner Hub'
      },
      others: [
        {
          type: 'B2B INDUSTRIAL PLATFORM',
          title: 'Serbian Plastics Exchange (Berza Plastičara)',
          desc: 'Specialized B2B marketplace for the polymer manufacturing, recycling, and industrial machinery sector. Combines a Native Android Kotlin (Jetpack Compose) app with an ultra-fast Zero-Bloat PWA (<55 KB).',
          stack: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore', 'Zero-Bloat PWA'],
          link: 'https://github.com/MrHouse111',
          linkText: 'GitHub Repositories'
        },
        {
          type: 'MECHANICAL AUTOMATION & CAD',
          title: 'Parametric Industrial Extrusion Line CAD Suite',
          desc: 'Python engineering suite generating automated calculations and 2D/3D technical schematics for industrial LDPE extruders — combining real factory floor management with software automation.',
          stack: ['Python', 'Parametric CAD', 'Polymer Thermodynamics', 'Industrial Automation'],
          link: 'https://github.com/MrHouse111',
          linkText: 'Technical Overview'
        },
        {
          type: 'DEEP / DARK WEB RESEARCH & OSINT',
          title: 'Threat Intelligence & Breach Exposure Systems',
          desc: 'Custom OSINT and cyber-intelligence research tools engineered for correlating compromised datasets, auditing credential exposure, and monitoring emerging security threats across Deep Web and Dark Web environments.',
          stack: ['Deep & Dark Web OSINT', 'Threat Intelligence', 'Data Forensics', 'AppSec'],
          link: 'https://github.com/MrHouse111',
          linkText: 'Security R&D'
        }
      ]
    },
    credentials: {
      eyebrow: 'VERIFIED ACCREDITATIONS & TRACK RECORD',
      title: 'International Recognition & Industrial Leadership',
      awardsTitle: 'Official Honours & Certifications',
      awards: [
        {
          org: 'Meta / Facebook Security (Whitehat Hall of Fame)',
          title: 'Critical WhatsApp 2FA Bypass Vulnerability Discovery',
          year: '2024',
          desc: 'Independently uncovered and responsibly disclosed a critical authentication logic flaw bypassing Two-Factor Authentication on WhatsApp. Verified, patched, and awarded by the Meta Security Team.'
        },
        {
          org: 'Google Certified',
          title: 'Google AI Developer & Google Cloud Developer',
          year: 'Active',
          desc: 'Certified proficiency in scalable Google Cloud architecture, multimodal LLM integration (Gemini API), and production AI agent workflows.'
        },
        {
          org: 'Google / Coursera Professional Certificate',
          title: 'Google IT Automation with Python',
          year: '2024',
          desc: 'Professional credential covering Python systems automation, data pipelines, and infrastructure management.'
        }
      ],
      googleBadgesBox: {
        tag: 'GOOGLE BUILDERS HUB • PREMIUM TIER VERIFIED',
        title: '11 Official Google Developer & AI Badges',
        desc: 'Verified Premium Tier member of the Google Developer Program with official badges spanning Gemini AI Agent readiness, Google Cloud Innovation, and modern Android engineering:',
        items: [
          'Google Developer Program — Premium Tier (Dec 2026)',
          'Gemini Agent Ready (Feb 2026)',
          'Innovators Intermediate AI Skills Quest',
          'Google Cloud Innovator',
          'Project IDX User',
          'Cloud Shell in Cloud Documentation',
          'Android Studio — Rabbit Releases (Oct 2026)',
          'Android Studio User',
          'Chrome DevTools User',
          'Joined Google Developer Program',
          'Google Developer Learning (Tier 3)'
        ]
      },
      experienceTitle: 'Engineering & Industrial Career',
      experience: [
        {
          period: '2023 – Present',
          role: 'Lead AI, Full-Stack & Security Systems Architect',
          company: 'Independent R&D & Systems Engineering • Nova Pazova',
          desc: 'Architecting end-to-end web and mobile platforms (ŠtaKlopati, Serbian Plastics Exchange), multi-agent AI workflows, security audits, and deep data correlation R&D.'
        },
        {
          period: '2023 – 2024',
          role: 'Head of Production & Process Optimization',
          company: '100-PLAST • Nova Pazova',
          desc: 'Directed industrial polymer extrusion lines, hydraulic presses, and thermodynamic calibration while digitizing production yield tracking.'
        },
        {
          period: '2021 – 2023',
          role: 'WWTP Plant Manager & Laboratory Technician',
          company: 'ALUMIL YU INDUSTRY A.D. • Nova Pazova',
          desc: 'Managed industrial chemical-physical water treatment infrastructure, laboratory diagnostics, automated dosing systems, and executive compliance reporting.'
        }
      ]
    },
    contact: {
      eyebrow: 'DIRECT EXECUTIVE & R&D CONTACT',
      title: 'Available for a Meeting & Long-Term R&D Collaboration',
      desc: 'Whether exploring pioneering AI research, autonomous aerial logistics, or long-term engineering collaboration within an ambitious R&D team — feel free to reach out directly to schedule a meeting.',
      emailLabel: 'Direct Email',
      phoneLabel: 'Direct Phone / WhatsApp / Viber',
      locationLabel: 'Base',
      locationValue: 'Nova Pazova, Serbia (15 min from Belgrade / Šimanovci)',
      footerNote: '© 2026 Dušan Balešević • AI Systems & Security Architect • Teslian R&D'
    }
  }
};

export default function Home() {
  const [lang, setLang] = useState('sr');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = CONTENT[lang];

  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#06080D" />
        <meta name="color-scheme" content="dark" />
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.description} />
        <meta property="og:image" content="/dusan-balesevic.jpg" />
        <meta property="og:type" content="profile" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-obsidian bg-architect-grid text-slate-200 selection:bg-sky-400 selection:text-slate-950 relative overflow-x-hidden">
        {/* Suptilni ambijentalni R&D svetlosni akcenti */}
        <div className="pointer-events-none fixed -top-40 right-0 h-[520px] w-[520px] rounded-full bg-sky-500/[0.07] blur-[140px]" />
        <div className="pointer-events-none fixed top-[40%] -left-40 h-[480px] w-[480px] rounded-full bg-amber-500/[0.05] blur-[150px]" />

        {/* HEADER / NAVIGATION */}
        <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#06080D]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-3.5 group">
              <img
                src="/dusan-balesevic.jpg"
                alt="Dušan Balešević"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-sky-400/40 group-hover:ring-sky-400 transition"
              />
              <div className="leading-tight">
                <span className="block text-base font-extrabold tracking-tight text-white">
                  DUŠAN BALEŠEVIĆ
                </span>
                <span className="block font-mono text-[11px] text-sky-400">
                  AI &amp; R&amp;D Systems Architect
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
              <a href="#top" className="hover:text-white transition-colors">{t.nav.about}</a>
              <a href="#tesla-rd" className="hover:text-amber-400 transition-colors">{t.nav.tesla}</a>
              <a href="#ventures" className="hover:text-sky-400 transition-colors">{t.nav.ventures}</a>
              <a href="#credentials" className="hover:text-white transition-colors">{t.nav.credentials}</a>
              <a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'sr' ? 'en' : 'sr'))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs font-semibold text-slate-300 hover:border-white/25 hover:text-white transition cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5 text-sky-400" />
                {lang === 'sr' ? 'SRB / ENG' : 'ENG / SRB'}
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-sky-400 transition shadow-lg shadow-sky-500/20"
              >
                {t.hero.ctaPrimary}
              </a>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'sr' ? 'en' : 'sr'))}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-200"
              >
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="rounded-lg p-2 text-slate-300 hover:text-white"
                aria-label="Toggle Menu"
              >
                {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {menuOpen ? (
            <div className="border-t border-white/10 bg-[#080B12] px-4 py-5 space-y-3 md:hidden">
              <a href="#top" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-200">{t.nav.about}</a>
              <a href="#tesla-rd" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-semibold text-amber-400">{t.nav.tesla}</a>
              <a href="#ventures" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-semibold text-sky-400">{t.nav.ventures}</a>
              <a href="#credentials" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-200">{t.nav.credentials}</a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="block rounded-xl bg-sky-500 px-4 py-2.5 text-center text-sm font-bold text-slate-950">{t.hero.ctaPrimary}</a>
            </div>
          ) : null}
        </header>

        {/* HERO SEKCIJA SA VERODOSTOJNIM PORTRETOM */}
        <section id="top" className="relative mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Leva kolona: Tekst i pozicioniranje */}
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-amber-400/25 bg-amber-400/[0.07] px-4 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-mono text-xs font-bold tracking-wider text-amber-300">
                  {t.hero.badge}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs font-medium text-slate-300">{t.hero.location}</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.08]">
                {t.hero.name}
              </h1>

              <p className="mt-4 text-xl font-bold text-sky-400 sm:text-2xl">
                {t.hero.rolePrimary}
              </p>
              <p className="mt-1 text-base font-medium text-amber-300/90 sm:text-lg">
                {t.hero.roleSecondary}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.hero.summary}
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-slate-950 hover:bg-sky-400 transition shadow-xl shadow-sky-500/20"
                >
                  {t.hero.ctaPrimary}
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="#tesla-rd"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-bold text-white hover:border-amber-400/50 hover:bg-white/[0.06] transition"
                >
                  {t.hero.ctaSecondary}
                </a>
                <a
                  href="https://www.linkedin.com/in/mrhouse111/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-5 py-4 text-sm font-bold text-sky-300 hover:bg-sky-500/20 transition"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>

            {/* Desna kolona: Executive Portret Dušana Baleševića */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-sky-500/30 via-amber-400/20 to-emerald-500/30 blur-xl opacity-70" />
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-surface shadow-2xl">
                  <img
                    src="/dusan-balesevic.jpg"
                    alt="Dušan Balešević — AI Systems & Security Architect"
                    width={640}
                    height={640}
                    {...{ fetchpriority: 'high' }}
                    decoding="async"
                    className="aspect-square w-full object-cover object-center"
                  />
                  <div className="border-t border-white/10 bg-[#0A0E17]/95 px-6 py-4 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-white">Dušan Balešević</p>
                        <p className="font-mono text-xs text-slate-400">Meta Whitehat • Google Certified AI</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        VERIFIED
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* KREDIBILITET & KLJUČNE METRIKE (TRUST BAR) */}
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.hero.stats.map((st, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/[0.08] bg-surface/90 px-6 py-5 backdrop-blur-md"
              >
                <p className="font-mono text-lg font-extrabold text-white sm:text-xl">{st.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">{st.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SEKCIJA 2: TESLIJANSKA VIZIJA & DEEP-TECH AI R&D */}
        <section id="tesla-rd" className="border-y border-white/[0.07] bg-[#080B13] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                {t.teslaSection.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {t.teslaSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
                {t.teslaSection.subtitle}
              </p>
            </div>

            {/* Teslijanski Manifest Kartica */}
            <div className="mt-12 rounded-3xl border border-amber-400/25 bg-gradient-to-br from-amber-500/[0.07] via-surface to-surface p-8 sm:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-start">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                  <Sparkles className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                    {t.teslaSection.manifestoTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base max-w-4xl">
                    {t.teslaSection.manifestoText}
                  </p>
                </div>
              </div>
            </div>

            {/* Tri R&D Stuba: Korelacija Podataka, AI Security & Deep/Dark Web Research */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {t.teslaSection.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-surface p-8 hover:border-sky-400/40 transition"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] font-bold text-sky-300">
                      {idx === 0 ? <Database className="h-3.5 w-3.5" /> : idx === 1 ? <Lock className="h-3.5 w-3.5" /> : <Shield className="h-3.5 w-3.5" />}
                      {pillar.tag}
                    </div>
                    <h3 className="mt-5 text-2xl font-extrabold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-8 rounded-2xl border border-white/[0.07] bg-black/40 px-4 py-3.5">
                    <p className="font-mono text-xs leading-relaxed text-amber-300/90">
                      {pillar.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEKCIJA 3: PIONIRSKI PROJEKTI & TRŽIŠNI MONOPOLI */}
        <section id="ventures" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                {t.ventures.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {t.ventures.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
                {t.ventures.subtitle}
              </p>
            </div>

            {/* Glavni Pionirski Projekat: ŠtaKlopati + Dron Habovi */}
            <div className="mt-12 rounded-3xl border border-sky-400/30 bg-gradient-to-b from-sky-500/[0.07] to-surface p-8 sm:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs font-bold text-emerald-300">
                  <Rocket className="h-3.5 w-3.5" />
                  {t.ventures.featured.badge}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Google Play Production v5.0 • Web &amp; R&amp;D Architecture
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-white sm:text-4xl">
                {t.ventures.featured.title}
              </h3>
              <p className="mt-4 max-w-4xl text-base leading-relaxed text-slate-300">
                {t.ventures.featured.desc}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#070A11] p-6">
                  <p className="font-mono text-xs font-bold uppercase text-sky-400">01 // SADAŠNJOST &amp; SKALIRANJE</p>
                  <h4 className="mt-2 text-lg font-bold text-white">{t.ventures.featured.phase1Title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.ventures.featured.phase1Desc}</p>
                </div>

                <div className="rounded-2xl border border-amber-400/25 bg-[#070A11] p-6">
                  <p className="font-mono text-xs font-bold uppercase text-amber-400">02 // GLOBALNI PIONIR &amp; DRON LOGISTIKA</p>
                  <h4 className="mt-2 text-lg font-bold text-white">{t.ventures.featured.phase2Title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.ventures.featured.phase2Desc}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {t.ventures.featured.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-1.5 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                <a
                  href={t.ventures.featured.primaryLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-sky-400 transition"
                >
                  {t.ventures.featured.primaryLinkText}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Ostala 3 Verifikovana Industrijska & Cyber-Research Sistema */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {t.ventures.others.map((proj, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-surface p-8 hover:border-white/25 transition"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-sky-400">{proj.type}</span>
                    <h3 className="mt-3 text-2xl font-bold text-white">{proj.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{proj.desc}</p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.stack.map((s, j) => (
                        <span
                          key={j}
                          className="rounded-lg border border-white/10 bg-black/40 px-3 py-1 font-mono text-xs text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-sky-400 hover:text-sky-300 transition"
                    >
                      {proj.linkText} <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEKCIJA 4: AKREDITACIJE, META WHITEHAT & INDUSTRIJSKO ISKUSTVO */}
        <section id="credentials" className="border-t border-white/[0.07] bg-[#080B13] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                {t.credentials.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {t.credentials.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Priznanja i Sertifikati */}
              <div className="lg:col-span-6 space-y-5">
                <h3 className="flex items-center gap-2.5 text-xl font-bold text-white mb-6">
                  <Shield className="h-5 w-5 text-emerald-400" />
                  {t.credentials.awardsTitle}
                </h3>
                {t.credentials.awards.map((aw, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-surface p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-400">{aw.org}</span>
                      <span className="rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-xs text-slate-300">{aw.year}</span>
                    </div>
                    <h4 className="mt-2 text-lg font-bold text-white">{aw.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{aw.desc}</p>
                  </div>
                ))}
              </div>

              {/* Industrijsko i Inženjersko Iskustvo */}
              <div className="lg:col-span-6 space-y-5">
                <h3 className="flex items-center gap-2.5 text-xl font-bold text-white mb-6">
                  <Briefcase className="h-5 w-5 text-sky-400" />
                  {t.credentials.experienceTitle}
                </h3>
                {t.credentials.experience.map((exp, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-surface p-6"
                  >
                    <span className="font-mono text-xs font-semibold text-sky-400">{exp.period}</span>
                    <h4 className="mt-1.5 text-lg font-bold text-white">{exp.role}</h4>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">{exp.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Zvanični Google Builders Hub Bedževi (Vizuelni dokaz + 11 bedževa) */}
            <div className="mt-14 rounded-3xl border border-sky-400/25 bg-surface p-8 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-[11px] font-bold text-sky-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t.credentials.googleBadgesBox.tag}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                    {t.credentials.googleBadgesBox.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {t.credentials.googleBadgesBox.desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {t.credentials.googleBadgesBox.items.map((bItem, bIdx) => (
                      <span
                        key={bIdx}
                        className="rounded-xl border border-white/10 bg-[#070A11] px-3 py-1.5 font-mono text-xs text-slate-200"
                      >
                        {bItem}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121316] p-2 shadow-2xl">
                    <img
                      src="/google-developer-badges.jpg"
                      alt="Google Builders Hub — 11 Zvaničnih Google Developer Bedževa Dušana Baleševića"
                      width={852}
                      height={733}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-xl object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEKCIJA 5: EXECUTIVE KONTAKT VIZIT-KARTA */}
        <footer id="contact" className="border-t border-white/10 bg-[#05070B] py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-white/15 bg-surface p-8 sm:p-12 shadow-2xl">
              <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
                <img
                  src="/dusan-balesevic.jpg"
                  alt="Dušan Balešević"
                  width={112}
                  height={112}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover ring-2 ring-sky-400/50 flex-shrink-0"
                />
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
                    {t.contact.eyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {t.contact.desc}
                  </p>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href="mailto:dusanbalesevic7@gmail.com"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080B12] p-5 hover:border-sky-400/50 transition group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">{t.contact.emailLabel}</p>
                    <p className="font-mono text-sm font-bold text-white sm:text-base">dusanbalesevic7@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+381654002972"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080B12] p-5 hover:border-emerald-400/50 transition group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">{t.contact.phoneLabel}</p>
                    <p className="font-mono text-sm font-bold text-white sm:text-base">+381 65 400 2972 (065/400-2972)</p>
                  </div>
                </a>
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-400">
                  <strong className="text-slate-200">{t.contact.locationLabel}:</strong> {t.contact.locationValue}
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/in/mrhouse111/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 hover:border-sky-400 hover:text-white transition"
                  >
                    <Linkedin className="h-4 w-4 text-sky-400" /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/MrHouse111"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 hover:border-white/30 hover:text-white transition"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-10 text-center font-mono text-xs text-slate-500">
              {t.contact.footerNote}
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
