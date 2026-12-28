import React, { useState } from 'react';
import Head from 'next/head';
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  Menu,
  X
} from 'lucide-react';

const DATA = {
  sr: {
    meta: {
      title: 'Dušan Balešević | AI & Security Inženjer, R&D',
      description:
        'Inženjerski portfolio i R&D radovi Dušana Baleševića (programerski pseudonim Mark House). Veštačka inteligencija, nelinearna korelacija kompleksnih sistema, sajber-bezbednost (Meta Whitehat Hall of Fame), Teslijanski pristup i produkcione platforme.'
    },
    nav: {
      research: 'Istraživanja i R&D',
      projects: 'Sistemi i projekti',
      track: 'Priznanja i iskustvo',
      contact: 'Kontakt'
    },
    hero: {
      status: 'Otvoren za stratešku R&D saradnju i pionirske projekte',
      location: 'Nova Pazova, Srbija',
      name: 'Dušan Balešević',
      handleNote: 'Programerski i security-research pseudonim na GitHub-u: Mark House (@MrHouse111)',
      title: 'AI & Security Inženjer. Graditelj nekonvencionalnih sistema i istraživač Teslinog nasleđa.',
      lead: 'Ne prihvatam ulogu još jedne cigle u zidu, niti ciljam na male stvari poput običnog posla ili unapred dodeljene uloge u tuđem šablonu. Ono što me izdvaja jeste sposobnost da uočim veze tamo gde ih većina ljudi ne vidi i da naizgled najluđe ideje sopstvenim rukama i kodom pretvorim u žive, dokazive sisteme. Zvanično sam nagrađen od kompanije Meta (Facebook / WhatsApp Whitehat Hall of Fame) i nosilac sam Google AI i Cloud sertifikata.',
      ctaContact: 'Predlog za sastanak',
      ctaProjects: 'Razvijeni sistemi',
      captionRole: 'AI & Security Inženjer (Dev handle: Mark House)',
      captionLoc: 'Nova Pazova (15 min od Beograda i Šimanovaca)',
      metrics: [
        { k: 'Sajber-bezbednost', v: 'Meta Whitehat Hall of Fame (2024)' },
        { k: 'Google ekosistem', v: 'Developer Program Premium Tier (11 bedževa)' },
        { k: 'R&D korelacije', v: '2,5M+ tačaka / ~20 fizičkih i društvenih domena' },
        { k: 'Produkcija', v: 'Web, Native Android (Google Play) i Cloud' }
      ]
    },
    rd: {
      index: '01 / LIČNI PEČAT, TESLIJANSKI PRISTUP I ISTRAŽIVAČKI RAD',
      heading: 'Pretvaranje smelih hipoteza u merljive inženjerske sisteme',
      intro1:
        'Većina ljudi prihvata postavljene granice i traži svoje sigurno mesto unutar postojećeg zida. Moj pristup je suprotan: zanima me ono što drugi previđaju ili proglašavaju nemogućim dok se ne napravi i ne dokaže u praksi.',
      intro2:
        'Kao Teslijanac i dugogodišnji proučavalac naučnog rada Nikole Tesle, problemima ne pristupam kroz gotove korporativne kalupe, već posmatram prirodu, tehniku i društvo kao jedinstven spregnuti sistem: kroz rezonanciju, fazna kašnjenja, uzročno-posledične lance i energetsko-informacionu efikasnost.',
      items: [
        {
          code: 'R&D-01',
          area: 'Nelinearna dinamika, geofizika i spregnuti kompleksni sistemi',
          title: 'Duboka korelacija raznorodnih fizičkih i društvenih procesa pomoću AI sistema',
          body: 'Polazeći od Tesline ideje da prividno nepovezani prirodni i ljudski procesi deluju kao spregnuti oscilatori unutar istog sistema, razvio sam eksperimentalni AI motor za otkrivanje posrednih, višestepeno povezanih zakonitosti između potpuno različitih oblasti. Prototip je već izgrađen i testiran na više od 2,5 miliona istorijskih zapisa i preko 1,5 miliona nelinearnih hipoteza kroz skoro 20 domena: geomagnetnu i solarnu aktivnost, seizmičke i hidrološke oscilacije udaljenih slivova, atmosferske i barometarske šokove, kolektivnu ljudsku pažnju sa biološkim kašnjenjem i makro-tržišna kretanja. Svaki nalaz prolazi višegodišnju slepu proveru na zaključanim podacima uz stroge sintetičke šum-kontrole (Block-Bootstrap placebo test). Za širenje modela na hiljade globalnih senzorskih serija visoke rezolucije potrebna je ozbiljna HPC / GPU procesorska snaga, a puna eksperimentalna potvrda uočene zakonitosti na toj skali nosi potencijal fundamentalnog naučnog otkrića najvišeg svetskog (Nobel) ranga.',
          spec: 'Napomena: Zbog obima rezultata i prirode živog eksperimentalnog modela koji nije prikladno svoditi na kratak javni tekst, rad sistema i nalaze bih vrlo rado pokazao i prošao uživo na sastanku.'
        },
        {
          code: 'R&D-02',
          area: 'Defanzivni sajber R&D i autonomni agenti',
          title: 'Bezbednost protokola, telemetrije i multi-agentnih AI mreža',
          body: 'Projektovanje zatvorenih više-agentnih AI sistema sa determinističkom kontrolom izlaza, kao i dubinska revizija sigurnosti autentifikacionih i komunikacionih kanala. Praktični rad je međunarodno potvrđen samostalnim pronalaskom kritičnog propusta dvofaktorske zaštite (2FA Bypass) na aplikaciji WhatsApp.',
          spec: 'Primena: Vazduhoplovni i autonomni sistemi, zaštita kritične infrastrukture i R&D komunikacija.'
        },
        {
          code: 'R&D-03',
          area: 'Threat Intelligence i OSINT forenzika',
          title: 'Deep Web i Dark Web istraživanja',
          body: 'Razvoj namenskih analitičkih alata za dubinsko praćenje Deep Web i Dark Web izvora, korelaciju kompromitovanih baza podataka, analizu izloženosti kredencijala i rano upozoravanje na bezbednosne pretnje.',
          spec: 'Metodologija: Etičko bezbednosno istraživanje, forenzika curenja podataka i proaktivna odbrana.'
        }
      ]
    },
    systems: {
      index: '02 / RAZVIJENI SISTEMI I PLATFORME',
      heading: 'Produkcioni softver i unikatni tržišni modeli',
      featuredTag: 'GLAVNI MEDIJSKO-UGOSTITELJSKI I LOGISTIČKI EKOSISTEM',
      featuredTitle: 'ŠtaKlopati: Svi restorani, lokalni radio i gradski čat na jednom mestu + centralizovani Habovi',
      featuredDesc:
        'Kompletno izgrađena produkciona platforma (Android aplikacija na Google Play prodavnici v5.0, veb portal i striming radio). Za razliku od svetskih aplikacija za dostavu koje zbog provizije od 30% rade samo sa malim brojem odabranih lokala, ŠtaKlopati daje besplatan osnovni upis svim restoranima u gradu, spajajući svakodnevnu publiku, medij i buduću logistiku u dve etape:',
      stage1Label: 'ETAPA 1 / USPEŠAN PILOT I NACIONALNI MEDIJSKI DOMET',
      stage1Title: 'Ceo izbor restorana u gradu, Radio i Google-odobren Gradski čat bez registracije',
      stage1Text:
        'U Novoj Pazovi je uspešno izveden živ pilot gde je pokrivena gotovo cela opština sa jelovnicima i model se odlično pokazao, dok su okolni gradovi postavljeni u bazu i spremni za brzo širenje uz pozivni tim. Korisnici (radnici, direktori, porodice, mladi) ulaze jer jedino ovde vide ceo izbor hrane u svom mestu, a ostaju svakog dana uz pozadinski Radio ŠtaKlopati i Gradski čat sa profilima i DM inboksom (dojave o udesima, zastojima i patrolama, lokalno druženje i upoznavanje). Google je zvanično odobrio ovaj sistem profila i inboksa jer radi bez registracije i ostavljanja ličnih podataka (uređaj po instalaciji dobija svoj ID i početni profil nalik Reddit-u, uz slobodnu izmenu imena i slike), čime platforma dopire i do sve one publike koja više ne gleda TV, ne čita portale i ne sluša klasičan radio.',
      stage2Label: 'ETAPA 2 / CENTRALIZOVANA LOGISTIKA I NIŽI TROŠKOVI',
      stage2Title: 'Lokalni ŠtaKlopati Habovi: ujedinjeni dostavljači, autonomna EV vozila i dronovi',
      stage2Text:
        'Na izgrađenu nacionalnu bazu korisnika i lokala nadovezuju se lokalni ŠtaKlopati Habovi koji okupljaju glavne kuhinje brze hrane jednog grada na jednoj adresi. Iz Haba ujedinjeni dostavljači preuzimaju i razvoze porudžbine za sve kuhinje objedinjeno u istoj turi, čime se troškovi isporuke drastično smanjuju, dok sam objekat služi kao polazna baza za električna autonomna dostavna vozila na zemlji i krovni terminal za kargo dronove.',
      featuredStack: 'Android (Google Play v5.0) · Device-ID Chat & DM · Striming Radio · Next.js · Supabase',
      featuredBtn: 'Otvori ŠtaKlopati Partnerski Hub',
      featuredHref: '/staklopati/',
      tableHeading: 'Ostali inženjerski projekti (GitHub repozitorijumi pod pseudonimom Mark House / @MrHouse111)',
      otherProjects: [
        {
          name: 'Berza Plastičara Srbije',
          domain: 'B2B industrijska platforma',
          desc: 'Specijalizovana digitalna berza sirovina, regranulata i mašina za industriju plastike u Srbiji. Sastoji se od Native Android aplikacije i izuzetno brze PWA veb aplikacije (<55 KB) za direktno povezivanje proizvođača.',
          tech: 'Kotlin · Jetpack Compose · Firebase · PWA',
          url: 'https://github.com/MrHouse111'
        },
        {
          name: 'Parametarska CAD automatizacija ekstrudera',
          domain: 'Mašinsko-softverski inženjering',
          desc: 'Python softverski paket za automatski proračun i parametarsko iscrtavanje 2D/3D tehničkih šema industrijskih LDPE linija za ekstruziju, nastao iz direktnog iskustva vođenja fabričke proizvodnje polimera.',
          tech: 'Python · Parametarski CAD · Industrijski procesi',
          url: 'https://github.com/MrHouse111'
        },
        {
          name: 'OSINT & Breach Exposure analitika',
          domain: 'Sajber-bezbednost i Deep/Dark Web',
          desc: 'Skup internih alata za automatizovanu proveru izloženosti naloga, indeksiranje javno procurelih baza i forenzičku procenu digitalnog otiska organizacija.',
          tech: 'Python · OSINT · REST API · Bezbednosna revizija',
          url: 'https://github.com/MrHouse111'
        }
      ]
    },
    track: {
      index: '03 / AKREDITACIJE, GOOGLE DEVELOPER PROGRAM I ISKUSTVO',
      heading: 'Verifikovana priznanja i radna biografija',
      timeline: [
        {
          year: '2024',
          title: 'Meta / Facebook Whitehat Security Hall of Fame',
          org: 'Meta Platforms Security Team (WhatsApp Bug Bounty)',
          detail:
            'Samostalno otkrio i odgovorno prijavio kritičnu logičku ranjivost koja je omogućavala zaobilaženje dvofaktorske autentifikacije (2FA Bypass) na aplikaciji WhatsApp. Zvanično potvrđeno, zakrpljeno i nagrađeno od strane kompanije Meta.'
        },
        {
          year: '2024 - 2026',
          title: 'Google Certified AI Developer, Cloud Developer & Python Automation',
          org: 'Google Cloud / Google Developers / Coursera',
          detail:
            'Sertifikovana ekspertiza za razvoj AI agenata (Gemini API), projektovanje skalabilne Google Cloud infrastrukture i Python automatizaciju sistema.'
        },
        {
          year: '2023 - Danas',
          title: 'Samostalni AI, Full-Stack i Security Inženjer (pseudonim: Mark House / @MrHouse111)',
          org: 'Arhitektura softverskih sistema i R&D · Nova Pazova',
          detail:
            'Kompletan razvoj produkcionih veb i mobilnih ekosistema od nule do Google Play objave (ŠtaKlopati, Berza Plastičara Srbije), bezbednosna istraživanja i razvoj eksperimentalnog AI motora za nelinearnu korelaciju višemilionskih serija podataka.'
        },
        {
          year: '2023 - 2024',
          title: 'Šef proizvodnje i optimizacije procesa (Head of Production)',
          org: '100-PLAST · Nova Pazova',
          detail:
            'Rukovođenje pogonom za industrijsku ekstruziju polimera, hidrauličnim presama i preradom regranulata, kalibracija termodinamičkih parametara mašina i digitalizacija praćenja učinka.'
        },
        {
          year: '2021 - 2023',
          title: 'Rukovodilac postrojenja za tretman industrijskih voda i laboratorijski tehničar',
          org: 'ALUMIL YU INDUSTRY A.D. · Nova Pazova',
          detail:
            'Samostalno vođenje hemijsko-fizičkog postrojenja (WWTP), automatizovanih dozirnih sistema i laboratorijskih ispitivanja u skladu sa strogim industrijskim i ekološkim standardima.'
        }
      ],
      badgesTitle: 'Google Builders Hub (Premium Tier) - 11 verifikovanih bedževa',
      badgesDesc:
        'Aktivni član Premium Tier nivoa Google Developer Programa sa potvrđenim praktičnim bedževima za razvoj Gemini AI agenata, Google Cloud inovacije i Android inženjering.',
      badgesList: [
        'Google Developer Program Premium Tier',
        'Gemini Agent Ready',
        'Innovators Intermediate AI Skills Quest',
        'Google Cloud Innovator',
        'Project IDX User',
        'Cloud Shell in Cloud Documentation',
        'Android Studio Rabbit Releases',
        'Android Studio User',
        'Chrome DevTools User',
        'Joined Google Developer Program',
        'Google Developer Learning (Tier 3)'
      ]
    },
    contact: {
      index: '04 / DIREKTAN KONTAKT',
      heading: 'Sastanak i dugoročna saradnja',
      text: 'Otvoren sam za razgovor uživo povodom dugoročne R&D i inženjerske saradnje, uključivanja u razvojni tim i zajedničkog podizanja opisanih komercijalnih i istraživačkih sistema.',
      emailLabel: 'Elektronska pošta',
      phoneLabel: 'Telefon / WhatsApp / Viber',
      locationLabel: 'Lokacija',
      locationVal: 'Nova Pazova, Srbija',
      copy: '© 2026 Dušan Balešević (GitHub dev handle: Mark House / @MrHouse111).'
    }
  },
  en: {
    meta: {
      title: 'Dušan Balešević | AI & Security Systems Engineer, R&D',
      description:
        'Engineering portfolio and R&D work of Dušan Balešević (developer handle Mark House). Artificial intelligence, non-linear multi-domain data correlation, cybersecurity (Meta Whitehat Hall of Fame), Teslian systems engineering, and production platforms.'
    },
    nav: {
      research: 'Research & R&D',
      projects: 'Systems & Projects',
      track: 'Credentials & Career',
      contact: 'Contact'
    },
    hero: {
      status: 'Open for strategic R&D collaboration and pioneering builds',
      location: 'Nova Pazova, Serbia',
      name: 'Dušan Balešević',
      handleNote: 'Developer & security-research handle on GitHub: Mark House (@MrHouse111)',
      title: 'AI & Security Engineer. Unconventional systems builder and Nikola Tesla heritage researcher.',
      lead: 'I refuse to be just another brick in the wall, and I do not aim for small conventional roles where one merely repeats existing templates. What sets my work apart is spotting systemic connections most people overlook and turning seemingly impossible ideas into working, verifiable software and engineering reality. Inducted into the Meta (Facebook / WhatsApp) Whitehat Hall of Fame and Google Certified in AI and Cloud.',
      ctaContact: 'Propose a meeting',
      ctaProjects: 'Engineered systems',
      captionRole: 'AI & Security Engineer (Dev handle: Mark House)',
      captionLoc: 'Nova Pazova, Serbia (15 min from Belgrade)',
      metrics: [
        { k: 'Cybersecurity', v: 'Meta Whitehat Hall of Fame (2024)' },
        { k: 'Google Ecosystem', v: 'Developer Program Premium Tier (11 badges)' },
        { k: 'Correlation R&D', v: '2.5M+ data points across ~20 domains' },
        { k: 'Production Stack', v: 'Web, Native Android (Google Play) & Cloud' }
      ]
    },
    rd: {
      index: '01 / MINDSET, TESLIAN PHILOSOPHY & RESEARCH',
      heading: 'Turning bold hypotheses into measurable engineering systems',
      intro1:
        'Most people accept predefined limits and settle into a fixed slot inside an existing wall. My focus is the exact opposite: investigating what others overlook and building concrete systems that prove unconventional ideas in practice.',
      intro2:
        'As a dedicated Teslian and long-term researcher of Nikola Tesla’s scientific work, I treat nature, technology, and human behavior as a single coupled system governed by resonance, phase lags, causal chains, and energy-information efficiency.',
      items: [
        {
          code: 'R&D-01',
          area: 'Non-linear dynamics, geophysics & coupled complex systems',
          title: 'Deep cross-domain correlation of physical and social processes via AI',
          body: 'Guided by Tesla’s principle that seemingly isolated natural and social phenomena act as coupled oscillators within one system, I built an experimental AI discovery engine to isolate indirect, multi-step correlations across unrelated domains. The prototype has already processed over 2.5 million historical records and 1.5+ million non-linear hypotheses across nearly 20 domains: solar and geomagnetic activity, seismic and hydrological basin oscillations, atmospheric barometric shocks, collective human attention with biological phase lags, and macro-market dynamics. Findings are validated across multi-year blind walk-forward periods against strict Block-Bootstrap synthetic-noise placebo controls. Scaling this search space to thousands of high-frequency global sensor streams requires dedicated HPC / GPU compute, carrying the potential for fundamental scientific discovery of the highest global (Nobel-class) impact.',
          spec: 'Note: Because a live experimental engine and large validation datasets cannot be fairly reduced to a brief public summary, I would gladly demonstrate the working model and results in person during a meeting.'
        },
        {
          code: 'R&D-02',
          area: 'Defensive cyber R&D & autonomous agents',
          title: 'Protocol security, telemetry protection, and multi-agent AI',
          body: 'Engineering closed-loop multi-agent AI systems with deterministic output control alongside deep authentication and communication protocol auditing. Validated internationally by discovering a critical Two-Factor Authentication (2FA) bypass flaw in WhatsApp.',
          spec: 'Scope: Aerospace and autonomous systems, critical infrastructure protection, enterprise R&D.'
        },
        {
          code: 'R&D-03',
          area: 'Threat Intelligence & OSINT forensics',
          title: 'Deep Web and Dark Web research',
          body: 'Development of analytical tooling for monitoring Deep Web and Dark Web sources, correlating compromised databases, auditing credential exposure, and providing early cyber-threat intelligence.',
          spec: 'Methodology: Ethical defensive security research, data breach forensics, and proactive defense.'
        }
      ]
    },
    systems: {
      index: '02 / ENGINEERED SYSTEMS & PLATFORMS',
      heading: 'Production platforms and unique market models',
      featuredTag: 'FLAGSHIP LOCAL MEDIA, GASTRONOMY & LOGISTICS ECOSYSTEM',
      featuredTitle: 'ŠtaKlopati: Complete city restaurant directory, Radio & zero-registration City Chat + Delivery Hubs',
      featuredDesc:
        'A production digital platform (live Android app on Google Play v5.0, web portal, and streaming radio). Unlike global delivery apps that charge 30% commission and list only a small fraction of venues, ŠtaKlopati offers free baseline listing to every restaurant in town, uniting daily local audience reach and future logistics in two stages:',
      stage1Label: 'STAGE 1 / PROVEN PILOT & NATIONAL AUDIENCE REACH',
      stage1Title: 'Every restaurant in town, Radio, and Google-approved zero-registration City Chat',
      stage1Text:
        'A live pilot in Nova Pazova successfully onboarded nearly the entire municipality with full menus and strong traction, while neighboring towns are pre-seeded in the database ready for rapid call-team scaling. Residents open the app because it is the only place showing the complete food choice in town, and stay daily for background Radio ŠtaKlopati and the City Chat with user profiles and 1-on-1 DM Inbox (live traffic/accident/patrol alerts, local socializing, and dating). Google officially approved this profile and inbox architecture on Google Play because it requires zero registration or personal data (each device receives a unique install ID with a Reddit-style starter profile customizable at any time), reaching audiences that no longer watch TV, read web portals, or listen to FM radio.',
      stage2Label: 'STAGE 2 / CENTRALIZED LOGISTICS & COST REDUCTION',
      stage2Title: 'Local ŠtaKlopati Hubs: unified couriers, electric autonomous vehicles & cargo drones',
      stage2Text:
        'Built atop nationwide user and restaurant adoption, local ŠtaKlopati Hubs bring a city’s primary fast-food kitchens under one roof. Unified couriers dispatch orders for all kitchens in batched routes to drastically cut delivery cost per order, while the facility simultaneously serves as a base for ground electric autonomous delivery vehicles and rooftop cargo drones.',
      featuredStack: 'Android (Google Play v5.0) · Device-ID Chat & DM · Streaming Radio · Next.js · Supabase',
      featuredBtn: 'Open ŠtaKlopati Partner Hub',
      featuredHref: '/staklopati/',
      tableHeading: 'Other engineered systems (GitHub repositories under dev handle Mark House / @MrHouse111)',
      otherProjects: [
        {
          name: 'Serbian Plastics Exchange (Berza Plastičara)',
          domain: 'B2B industrial marketplace',
          desc: 'Specialized digital exchange for polymer raw materials, regranulates, and machinery in Serbia, combining a Native Android app with an ultra-fast Zero-Bloat PWA (<55 KB).',
          tech: 'Kotlin · Jetpack Compose · Firebase · PWA',
          url: 'https://github.com/MrHouse111'
        },
        {
          name: 'Parametric Extrusion Line CAD Automation',
          domain: 'Mechanical & software engineering',
          desc: 'Python engineering package for automated calculations and parametric 2D/3D technical schematics of industrial LDPE extrusion lines, built on hands-on factory production leadership.',
          tech: 'Python · Parametric CAD · Polymer Processes',
          url: 'https://github.com/MrHouse111'
        },
        {
          name: 'OSINT & Breach Exposure Analytics',
          domain: 'Cybersecurity & Deep/Dark Web',
          desc: 'Internal research toolset for automated credential exposure auditing, leaked dataset correlation, and organizational digital footprint assessment.',
          tech: 'Python · OSINT · REST API · Security Auditing',
          url: 'https://github.com/MrHouse111'
        }
      ]
    },
    track: {
      index: '03 / ACCREDITATIONS, GOOGLE DEVELOPER PROGRAM & CAREER',
      heading: 'Verified recognition and industrial track record',
      timeline: [
        {
          year: '2024',
          title: 'Meta / Facebook Whitehat Security Hall of Fame',
          org: 'Meta Platforms Security Team (WhatsApp Bug Bounty)',
          detail:
            'Independently discovered and responsibly disclosed a critical authentication flaw enabling Two-Factor Authentication (2FA) bypass on WhatsApp. Verified, patched, and awarded by Meta.'
        },
        {
          year: '2024 - 2026',
          title: 'Google Certified AI Developer, Cloud Developer & Python Automation',
          org: 'Google Cloud / Google Developers / Coursera',
          detail:
            'Certified proficiency in building AI agent workflows (Gemini API), scalable Google Cloud infrastructure, and Python systems automation.'
        },
        {
          year: '2023 - Present',
          title: 'Independent AI, Full-Stack & Security Engineer (handle: Mark House / @MrHouse111)',
          org: 'Software Architecture & R&D · Nova Pazova',
          detail:
            'End-to-end engineering of production web and mobile ecosystems (ŠtaKlopati, Serbian Plastics Exchange), security research, and development of a multi-domain non-linear AI correlation engine across 2.5M+ data points.'
        },
        {
          year: '2023 - 2024',
          title: 'Head of Production & Process Optimization',
          org: '100-PLAST · Nova Pazova',
          detail:
            'Managed industrial polymer extrusion lines, hydraulic presses, and regranulate processing; calibrated thermodynamic machine parameters and digitized yield tracking.'
        },
        {
          year: '2021 - 2023',
          title: 'Wastewater Treatment Plant Manager & Laboratory Technician',
          org: 'ALUMIL YU INDUSTRY A.D. · Nova Pazova',
          detail:
            'Autonomously operated industrial chemical-physical water treatment infrastructure (WWTP), automated dosing systems, and laboratory quality diagnostics.'
        }
      ],
      badgesTitle: 'Google Builders Hub (Premium Tier) - 11 verified badges',
      badgesDesc:
        'Active Premium Tier member of the Google Developer Program with verified badges across Gemini AI agent engineering, Google Cloud innovation, and Android development.',
      badgesList: [
        'Google Developer Program Premium Tier',
        'Gemini Agent Ready',
        'Innovators Intermediate AI Skills Quest',
        'Google Cloud Innovator',
        'Project IDX User',
        'Cloud Shell in Cloud Documentation',
        'Android Studio Rabbit Releases',
        'Android Studio User',
        'Chrome DevTools User',
        'Joined Google Developer Program',
        'Google Developer Learning (Tier 3)'
      ]
    },
    contact: {
      index: '04 / DIRECT CONTACT',
      heading: 'Meetings and long-term collaboration',
      text: 'Open for an in-person meeting regarding long-term R&D and engineering collaboration, joining a development team, and jointly scaling the commercial and research systems presented here.',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp / Viber',
      locationLabel: 'Location',
      locationVal: 'Nova Pazova, Serbia',
      copy: '© 2026 Dušan Balešević (GitHub dev handle: Mark House / @MrHouse111).'
    }
  }
};

export default function Home() {
  const [lang, setLang] = useState('sr');
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = DATA[lang];

  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0A0C10" />
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.description} />
        <meta property="og:image" content="/dusan-balesevic.jpg" />
        <meta property="og:type" content="profile" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-graphite text-slate-200 selection:bg-sky-400 selection:text-slate-950">
        {/* TOP NAVIGATION BAR */}
        <header className="sticky top-0 z-50 border-b border-line bg-graphite/95 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <a href="#top" className="flex items-center gap-3">
              <span className="text-sm font-bold tracking-tight text-white">
                DUŠAN BALEŠEVIĆ
              </span>
              <span className="hidden sm:inline text-slate-600">/</span>
              <span className="hidden sm:inline font-mono text-xs text-slate-400">
                AI &amp; Security Systems
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-300">
              <a href="#rd" className="hover:text-white transition-colors">{t.nav.research}</a>
              <a href="#projects" className="hover:text-white transition-colors">{t.nav.projects}</a>
              <a href="#track" className="hover:text-white transition-colors">{t.nav.track}</a>
              <a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLang((p) => (p === 'sr' ? 'en' : 'sr'))}
                className="rounded-md border border-line bg-panel px-2.5 py-1.5 font-mono text-xs text-slate-300 hover:border-slate-600 hover:text-white transition cursor-pointer"
              >
                {lang === 'sr' ? 'SR | EN' : 'EN | SR'}
              </button>
              <a
                href="#contact"
                className="rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-slate-200 transition"
              >
                {t.hero.ctaContact}
              </a>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setLang((p) => (p === 'sr' ? 'en' : 'sr'))}
                className="rounded border border-line bg-panel px-2 py-1 font-mono text-xs text-slate-300"
              >
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                className="p-1.5 text-slate-300 hover:text-white"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileOpen ? (
            <div className="border-t border-line bg-panel px-4 py-4 space-y-2.5 md:hidden">
              <a href="#rd" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-slate-200">{t.nav.research}</a>
              <a href="#projects" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-slate-200">{t.nav.projects}</a>
              <a href="#track" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-slate-200">{t.nav.track}</a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-semibold text-sky-400">{t.nav.contact}</a>
            </div>
          ) : null}
        </header>

        {/* HERO SECTION */}
        <section id="top" className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 lg:pt-2">
              <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {t.hero.status}
                </span>
                <span className="text-slate-600">/</span>
                <span className="font-mono">{t.hero.location}</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] leading-[1.1]">
                {t.hero.name}
              </h1>

              <p className="mt-2 font-mono text-xs text-slate-400">
                {t.hero.handleNote}
              </p>

              <p className="mt-4 text-lg font-medium text-sky-400 sm:text-xl leading-snug max-w-2xl">
                {t.hero.title}
              </p>

              <p className="mt-5 text-[15px] leading-7 text-slate-300 sm:text-base max-w-2xl">
                {t.hero.lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-200 transition"
                >
                  {t.hero.ctaContact}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-5 py-3 text-sm font-medium text-slate-200 hover:border-slate-600 hover:text-white transition"
                >
                  {t.hero.ctaProjects}
                </a>
                <a
                  href="https://github.com/MrHouse111"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line px-4 py-3 text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition"
                >
                  GitHub (@MrHouse111) <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mrhouse111/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line px-4 py-3 text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition"
                >
                  LinkedIn <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Čist inženjerski portret */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
                <div className="overflow-hidden rounded-lg border border-line bg-panel">
                  <img
                    src="/dusan-balesevic.jpg"
                    alt="Dušan Balešević"
                    width={520}
                    height={520}
                    {...{ fetchpriority: 'high' }}
                    decoding="async"
                    className="aspect-[5/5] w-full object-cover object-center"
                  />
                  <div className="border-t border-line bg-[#0D1016] px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">{t.hero.captionRole}</p>
                      <p className="font-mono text-[11px] text-slate-400 mt-0.5">{t.hero.captionLoc}</p>
                    </div>
                    <span className="font-mono text-[11px] text-sky-400">SRB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Specifikaciona traka sa vertikalnim linijama */}
          <div className="mt-14 border-y border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {t.hero.metrics.map((m, i) => (
              <div key={i} className={`py-4 ${i === 0 ? 'sm:pr-5' : 'sm:px-5'}`}>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{m.k}</p>
                <p className="mt-1 text-sm font-semibold text-white">{m.v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 01: TESLIJANSKI PRISTUP & DEEP-TECH AI R&D (Asimetrični 4:8 Split) */}
        <section id="rd" className="border-t border-line bg-[#0C0F15] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-sky-400">{t.rd.index}</p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl leading-snug">
                  {t.rd.heading}
                </h2>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {t.rd.intro1}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {t.rd.intro2}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-5">
                {t.rd.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-line bg-panel p-6 sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                      <span className="font-mono text-xs text-slate-400">{item.area}</span>
                      <span className="font-mono text-xs font-semibold text-sky-400">{item.code}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-slate-300">
                      {item.body}
                    </p>
                    <p className="mt-4 border-l-2 border-sky-400/60 pl-3 font-mono text-xs text-slate-400 leading-relaxed">
                      {item.spec}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: PRODUKCIONI SISTEMI I PROJEKTI */}
        <section id="projects" className="border-t border-line py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs text-sky-400">{t.systems.index}</p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.systems.heading}
            </h2>

            {/* Glavni projekat: ŠtaKlopati */}
            <div className="mt-10 rounded-lg border border-line bg-panel p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                <span className="font-mono text-xs font-semibold text-sky-400">
                  {t.systems.featuredTag}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {t.systems.featuredStack}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                {t.systems.featuredTitle}
              </h3>
              <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-300 sm:text-[15px]">
                {t.systems.featuredDesc}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-md border border-line bg-graphite p-5">
                  <p className="font-mono text-[11px] font-semibold text-slate-400">
                    {t.systems.stage1Label}
                  </p>
                  <h4 className="mt-1.5 text-base font-bold text-white">
                    {t.systems.stage1Title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {t.systems.stage1Text}
                  </p>
                </div>

                <div className="rounded-md border border-sky-400/30 bg-graphite p-5">
                  <p className="font-mono text-[11px] font-semibold text-sky-400">
                    {t.systems.stage2Label}
                  </p>
                  <h4 className="mt-1.5 text-base font-bold text-white">
                    {t.systems.stage2Title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {t.systems.stage2Text}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={t.systems.featuredHref}
                  className="inline-flex items-center gap-2 rounded-md bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300 transition"
                >
                  {t.systems.featuredBtn}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Tabelarni inženjerski pregled ostalih projekata */}
            <div className="mt-12">
              <h3 className="text-base font-semibold text-white mb-4">
                {t.systems.tableHeading}
              </h3>
              <div className="divide-y divide-line border-y border-line">
                {t.systems.otherProjects.map((p, i) => (
                  <div
                    key={i}
                    className="py-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start"
                  >
                    <div className="lg:col-span-4">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-base font-bold text-white hover:text-sky-400 transition"
                      >
                        {p.name}
                        <ArrowUpRight className="h-4 w-4 text-slate-400" />
                      </a>
                      <p className="font-mono text-xs text-slate-400 mt-1">{p.domain}</p>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-sm leading-6 text-slate-300">{p.desc}</p>
                    </div>
                    <div className="lg:col-span-3 lg:text-right">
                      <span className="font-mono text-xs text-slate-400">{p.tech}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: BIOGRAFIJA, AKREDITACIJE I GOOGLE BUILDERS HUB BEDŽEVI */}
        <section id="track" className="border-t border-line bg-[#0C0F15] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs text-sky-400">{t.track.index}</p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.track.heading}
            </h2>

            {/* Čista vremenska osa sa horizontalnim linijama */}
            <div className="mt-10 divide-y divide-line border-y border-line">
              {t.track.timeline.map((row, idx) => (
                <div key={idx} className="py-6 grid grid-cols-1 gap-2 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <span className="font-mono text-xs font-medium text-sky-400">{row.year}</span>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="text-base font-bold text-white">{row.title}</h3>
                    <p className="font-mono text-xs text-slate-400 mt-0.5">{row.org}</p>
                    <p className="mt-2.5 text-sm leading-6 text-slate-300">{row.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Builders Hub 11 Bedževa u čistom tehničkom okviru */}
            <div className="mt-12 rounded-lg border border-line bg-panel p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-sky-400">GOOGLE DEVELOPER PROGRAM</p>
                  <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                    {t.track.badgesTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-300">
                    {t.track.badgesDesc}
                  </p>
                  <ul className="mt-5 space-y-1.5 font-mono text-xs text-slate-300">
                    {t.track.badgesList.map((b, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-sky-400 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-md border border-line bg-[#141518] p-1.5">
                    <img
                      src="/google-developer-badges.jpg"
                      alt="Google Builders Hub - 11 bedževa Dušana Baleševića"
                      width={852}
                      height={733}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: DIREKTAN KONTAKT */}
        <footer id="contact" className="border-t border-line bg-graphite py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-lg border border-line bg-panel p-6 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-sky-400">{t.contact.index}</p>
                  <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    {t.contact.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300 max-w-xl">
                    {t.contact.text}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <a
                    href="mailto:dusanbalesevic7@gmail.com"
                    className="flex items-center justify-between rounded-md border border-line bg-graphite px-4 py-3.5 hover:border-sky-400/60 transition"
                  >
                    <div>
                      <p className="text-[11px] text-slate-400">{t.contact.emailLabel}</p>
                      <p className="font-mono text-sm font-semibold text-white">dusanbalesevic7@gmail.com</p>
                    </div>
                    <Mail className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href="tel:+381654002972"
                    className="flex items-center justify-between rounded-md border border-line bg-graphite px-4 py-3.5 hover:border-sky-400/60 transition"
                  >
                    <div>
                      <p className="text-[11px] text-slate-400">{t.contact.phoneLabel}</p>
                      <p className="font-mono text-sm font-semibold text-white">+381 65 400 2972 (065/400-2972)</p>
                    </div>
                    <Phone className="h-4 w-4 text-slate-400" />
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
                <div>
                  <span className="text-slate-300 font-medium">{t.contact.locationLabel}:</span>{' '}
                  <span>{t.contact.locationVal}</span>
                </div>
                <div className="flex items-center gap-5 font-mono">
                  <a
                    href="https://github.com/MrHouse111"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white transition"
                  >
                    GitHub (@MrHouse111) ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/mrhouse111/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white transition"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="/staklopati/"
                    className="text-sky-400 hover:text-sky-300 transition"
                  >
                    ŠtaKlopati Hub ↗
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-8 font-mono text-xs text-slate-500">
              {t.contact.copy}
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
