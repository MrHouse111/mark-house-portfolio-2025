import React, { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import {
  Github, Linkedin, Mail, Shield, Code, Terminal, ExternalLink, Smartphone, Globe, Menu, X, CheckCircle2,
  Layout, Briefcase, Cpu, Server, Database, ChevronRight, Settings, Layers, Search, AlertTriangle, Key,
  Lock, Sparkles, Play, Square, RefreshCw, ShoppingCart, Calendar, Building2, Rocket
} from 'lucide-react';

// --- Embedded Compact Baki Hack Scanner Component ---
function BakiHackScanner({ lang }) {
  const [queryInput, setQueryInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [currentQuery, setCurrentQuery] = useState('');
  const [results, setResults] = useState([]);
  const [foundCount, setFoundCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const stopRequestedRef = useRef(false);

  const t = {
    en: {
      title: 'Baki Hack Tool // Live Breach Scanner',
      subtitle: 'Real-time OSINT tool checking for compromised credentials and data leaks via COMB database.',
      inputPlaceholder: 'Enter email or username (e.g. user@domain.com or handle)...',
      btnScan: 'Launch Scan',
      btnStop: 'Abort Scan',
      scanning: 'Scanning COMB leaks...',
      disclaimer: 'Ethical Security Tool • Self-Audit & OSINT Verification Only',
      noResults: 'No breached records detected for this query.',
      foundLabel: 'Breaches Found:',
      statusReady: 'System ready. Enter target to initiate audit.',
      aborted: 'Scan aborted by user.',
      complete: 'Audit finished.',
    },
    sr: {
      title: 'Baki Hack Tool // Live Skener Procurelih Podataka',
      subtitle: 'OSINT alat za proveru kompromitovanih lozinki i naloga u bazi od više milijardi procurelih podataka.',
      inputPlaceholder: 'Unesi email ili username (npr. korisnik@domen.com ili nadimak)...',
      btnScan: 'Pokreni Skener',
      btnStop: 'Prekini Proveru',
      scanning: 'Pretraga baze curenja...',
      disclaimer: 'Etički bezbednosni alat • Isključivo za proveru sopstvenih naloga',
      noResults: 'Nisu pronađeni kompromitovani podaci za ovaj upit.',
      foundLabel: 'Pronađeno curenja:',
      statusReady: 'Sistem spreman. Unesi email ili nalog za proveru.',
      aborted: 'Pretragu prekinuo korisnik.',
      complete: 'Provera završena.',
    }
  }[lang];

  // Helper to generate query variations
  const generateQueries = (raw) => {
    const q = new Set();
    const clean = raw.trim().toLowerCase();
    if (!clean) return [];

    q.add(clean);
    if (clean.includes('@')) {
      const [u] = clean.split('@');
      if (u) {
        q.add(u);
        q.add(u.replace(/[._-]/g, ''));
      }
    } else {
      q.add(clean.replace(/[^a-z0-9]/g, ''));
      // Add a few common suffix variations
      ['1', '123', '2024'].forEach(s => q.add(`${clean}${s}`));
    }
    return Array.from(q).filter(x => x && x.length >= 3 && !x.includes(' ')).slice(0, 5);
  };

  const handleScan = async (e) => {
    e.preventDefault();
    if (!queryInput.trim()) return;

    stopRequestedRef.current = false;
    setIsScanning(true);
    setProgress(5);
    setResults([]);
    setFoundCount(0);
    setErrorMsg('');
    setStatusText(t.scanning);

    const queries = generateQueries(queryInput);
    const allResults = new Set();
    let completed = 0;

    try {
      for (let i = 0; i < queries.length; i++) {
        if (stopRequestedRef.current) {
          setStatusText(t.aborted);
          break;
        }

        const q = queries[i];
        setCurrentQuery(q);
        setStatusText(`${t.scanning} [${q}] (${i + 1}/${queries.length})`);

        try {
          const res = await fetch(`https://api.proxynova.com/comb?query=${encodeURIComponent(q)}&start=0&limit=15`);
          if (res.ok) {
            const data = await res.json();
            if (data.lines && Array.isArray(data.lines)) {
              data.lines.forEach(line => allResults.add(line));
              setResults(Array.from(allResults));
              setFoundCount(allResults.size);
            }
          }
        } catch (fetchErr) {
          console.warn('Scan request error:', fetchErr);
        }

        completed++;
        setProgress(Math.round((completed / queries.length) * 100));
        await new Promise(r => setTimeout(r, 600));
      }

      if (!stopRequestedRef.current) {
        setStatusText(t.complete);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Error executing scan');
    } finally {
      setIsScanning(false);
      setCurrentQuery('');
    }
  };

  const handleStop = () => {
    stopRequestedRef.current = true;
    setIsScanning(false);
    setStatusText(t.aborted);
  };

  return (
    <div className="bg-[#050b14] border border-neon-cyan/30 rounded-2xl p-5 sm:p-6 flex flex-col h-full shadow-[0_0_30px_rgba(0,243,255,0.08)]">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-neon-cyan" />
          <span className="font-mono text-xs sm:text-sm font-bold text-neon-cyan tracking-wider uppercase">
            {t.title}
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-[11px] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping"></span>
          LIVE OSINT
        </div>
      </div>

      <p className="text-slate-400 text-xs sm:text-sm mb-4 leading-relaxed">
        {t.subtitle}
      </p>

      {/* Input Form */}
      <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-2 mb-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder={t.inputPlaceholder}
            disabled={isScanning}
            className="w-full bg-black/60 border border-white/15 focus:border-neon-cyan rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 font-mono outline-none transition-all"
          />
          <Search className="w-4 h-4 text-slate-500 absolute right-3.5 top-3" />
        </div>
        {!isScanning ? (
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-neon-cyan text-black font-bold text-xs uppercase tracking-wider hover:bg-neon-emerald transition-colors shadow-[0_0_20px_rgba(0,243,255,0.3)] cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> {t.btnScan}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleStop}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-xs uppercase tracking-wider hover:bg-rose-500/40 transition-colors cursor-pointer"
          >
            <Square className="w-3.5 h-3.5 fill-current" /> {t.btnStop}
          </button>
        )}
      </form>

      {/* Progress & Status */}
      <div className="mb-3">
        <div className="flex justify-between items-center text-[11px] font-mono text-slate-400 mb-1">
          <span>{statusText || t.statusReady}</span>
          <span className="text-neon-cyan font-bold">{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-neon-cyan to-neon-emerald transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Mini Terminal Screen */}
      <div className="flex-1 min-h-[140px] max-h-[190px] bg-black/80 border border-white/10 rounded-xl p-3 overflow-y-auto font-mono text-xs space-y-1.5 select-text">
        <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-white/5 pb-1 mb-2">
          <span>TERMINAL // COMB_OUTPUT</span>
          <span className="text-neon-emerald">{t.foundLabel} {foundCount}</span>
        </div>

        {results.length > 0 ? (
          results.map((line, idx) => {
            const [acc, pass] = line.split(':');
            return (
              <div key={idx} className="flex flex-wrap items-center gap-1.5 text-[11px] py-0.5 border-b border-white/[0.03]">
                <span className="text-neon-emerald font-semibold">{acc || 'record'}</span>
                <span className="text-slate-600">:</span>
                <span className="text-rose-400 bg-rose-950/40 px-1.5 py-0.2 rounded border border-rose-800/40">{pass ? pass.slice(0, 3) + '••••' : 'leak'}</span>
              </div>
            );
          })
        ) : isScanning ? (
          <div className="flex items-center gap-2 text-slate-400 py-4 justify-center">
            <RefreshCw className="w-4 h-4 animate-spin text-neon-cyan" />
            <span>{t.scanning}</span>
          </div>
        ) : (
          <div className="text-slate-500 text-center py-6">
            {foundCount === 0 && progress === 100 ? (
              <span className="text-neon-emerald">✓ {t.noResults}</span>
            ) : (
              <span>$ waiting for target query...</span>
            )}
          </div>
        )}
      </div>

      {/* Ethical Disclaimer */}
      <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-3 pt-2 border-t border-white/5">
        <Shield className="w-3.5 h-3.5 text-neon-cyan flex-shrink-0" />
        <span>{t.disclaimer}</span>
      </div>
    </div>
  );
}

// --- Main Page Component ---
export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'sr' : 'en'));

  const content = {
    en: {
      meta: {
        title: 'Dušan Balešević (Mark House) | AI-Native Developer & Security Architect',
        description: 'Official portfolio of Dušan Balešević (Mark House). Full-stack software engineering, Android development, AI systems, and security research.'
      },
      nav: {
        home: 'Home',
        services: 'Services',
        work: 'Flagship Systems',
        showcases: 'Web Solutions',
        achievements: 'Hall of Fame',
        contact: 'Contact'
      },
      hero: {
        status: 'Available for impact & high-scale ventures',
        name: 'DUŠAN BALEŠEVIĆ (MARK HOUSE)',
        role: 'AI-Native Developer & Security Architect',
        subRole: 'Crafting intelligent systems, secure infrastructure, and robust digital platforms spanning Web, Android, and Cloud.',
        btnContact: 'Initiate Protocol',
        btnWork: 'View Flagship Systems',
        btnLinkedin: 'Connect on LinkedIn',
      },
      skills: [
        'Next.js 14', 'React 18', 'Android Kotlin', 'Jetpack Compose', 'Tailwind CSS', 'Firebase', 'Supabase',
        'Python', 'Node.js', 'PostgreSQL', 'Google Cloud', 'Gemini AI', 'Parametric CAD', 'Burp Suite',
        'Metasploit', 'Nmap', 'AI Integration', 'Core Web Vitals', 'OSINT & AppSec'
      ],
      services: {
        title: 'Core Architecture Protocols',
        subtitle: 'Comprehensive capabilities deployed across software and infrastructure.',
        items: [
          {
            icon: <Cpu className="text-neon-cyan w-8 h-8 mb-4" />,
            title: 'AI-Driven Full-Stack & Mobile',
            desc: 'High-velocity architecture of modern web platforms (Next.js 14) and native mobile apps (Kotlin Jetpack Compose, Capacitor) using state-of-the-art AI workflows.'
          },
          {
            icon: <Shield className="text-neon-emerald w-8 h-8 mb-4" />,
            title: 'Security Research & Audits',
            desc: 'Deep-dive penetration testing, authentication logic auditing, and vulnerability discovery (officially recognized in the Meta Whitehat Hall of Fame for WhatsApp 2FA bypass).'
          },
          {
            icon: <Server className="text-neon-purple w-8 h-8 mb-4" />,
            title: 'Cloud & Industrial Automation',
            desc: 'Resilient cloud backends on Google Cloud, Supabase, and Firebase, coupled with Python automation scripts bridging physical engineering with digital platforms.'
          }
        ]
      },
      work: {
        title: 'Flagship Systems & Projects',
        subtitle: 'Production software platforms, mobile applications, and interactive security tools.',
        item1: {
          title: 'Šta Klopati? (rs.klopati.app)',
          type: 'Full-Stack & Mobile Ecosystem',
          desc: 'A comprehensive local gastronomy platform featuring real-time restaurant directories, geolocation, dynamic Open/Closed schedule tracking, and vlog integrations. Live web portal and Android production app on Google Play Store (v5.0, targetSDK 36).',
          stack: ['Next.js 14', 'React', 'Tailwind CSS', 'Capacitor', 'Supabase', 'AdMob', 'Google Play'],
          link: 'https://klopati.rs',
          linkText: 'Visit Live Platform',
        },
        item2: {
          title: 'Berza Plastičara Srbije',
          type: 'B2B Industrial Platform & Mobile',
          desc: 'Specialized B2B marketplace engineered for the plastic recycling and manufacturing industry in Serbia. Features native Android Kotlin application with Jetpack Compose & Material 3, alongside an ultra-fast Zero-Bloat PWA (<55KB) with instant WhatsApp/Viber direct buyer-seller connect.',
          stack: ['Android Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase Firestore', 'Zero-Bloat PWA', 'B2B Connect'],
          link: 'https://github.com/MrHouse111',
          linkText: 'View Architecture',
        },
        item3: {
          title: 'LDPE Extruder CAD Automation',
          type: 'Industrial Engineering & Automation',
          desc: 'Parametric CAD automation script and engineering specification suite for industrial LDPE plastic extrusion lines and regranulate processing. Bridges extensive shop-floor experience in operating large industrial presses and extruders with automated Python engineering calculations and 2D/3D technical schematics.',
          stack: ['Python', 'Parametric CAD', 'Extrusion Machinery', 'Industrial Engineering', 'Automation'],
          link: 'https://github.com/MrHouse111',
          linkText: 'Technical Specs',
        }
      },
      showcases: {
        title: 'Client Web Solutions & Production Showcases',
        subtitle: 'A versatile portfolio of bespoke client platforms, web applications, and landing pages.',
        badge: 'Production Ready',
        items: [
          {
            title: 'E-Commerce & Digital Storefront',
            tag: 'E-Commerce',
            icon: <ShoppingCart className="w-5 h-5 text-neon-cyan" />,
            desc: 'Full-featured online retail platform with sub-second product filtering, dynamic cart state, and frictionless payment checkout architecture.',
            stack: ['React', 'Next.js', 'Tailwind CSS', 'Stripe'],
            url: '#'
          },
          {
            title: 'Corporate Enterprise Portal',
            tag: 'Corporate',
            icon: <Building2 className="w-5 h-5 text-neon-emerald" />,
            desc: 'Bespoke corporate identity site engineered for 95+ Core Web Vitals, high-converting service funnels, and enterprise brand authority.',
            stack: ['Next.js', 'TypeScript', 'SEO Engine', 'Fluid UI'],
            url: '#'
          },
          {
            title: 'Hospitality & Real-Time Booking',
            tag: 'Booking Engine',
            icon: <Calendar className="w-5 h-5 text-neon-purple" />,
            desc: 'Interactive gastronomy and venue booking engine with live table availability, automated confirmations, and dynamic menus.',
            stack: ['Supabase', 'React', 'Tailwind', 'REST APIs'],
            url: '#'
          },
          {
            title: 'Industrial B2B Machinery Catalog',
            tag: 'Industrial B2B',
            icon: <Layers className="w-5 h-5 text-neon-cyan" />,
            desc: 'High-density technical catalog for industrial machinery, technical specs downloading, and 1-click supplier RFQ inquiry forms.',
            stack: ['PWA', 'Firebase', 'Responsive UI', 'Search Engine'],
            url: '#'
          },
          {
            title: 'High-Velocity SaaS Landing Page',
            tag: 'SaaS Architecture',
            icon: <Rocket className="w-5 h-5 text-neon-emerald" />,
            desc: 'Conversion-optimized SaaS product landing page with micro-interactions, dark cyberpunk mode, and analytics tracking.',
            stack: ['Next.js', 'Framer Motion Style', 'Analytics', 'Edge CDN'],
            url: '#'
          },
          {
            title: 'Custom CMS & Content Platform',
            tag: 'Web Publishing',
            icon: <Layout className="w-5 h-5 text-neon-purple" />,
            desc: 'Modular content management system tailored for corporate blogs, news dissemination, and fast editorial publishing workflows.',
            stack: ['WordPress API', 'Headless React', 'SEO Suite', 'Tailwind'],
            url: '#'
          }
        ]
      },
      achievements: {
        title: 'Hall of Fame & Accreditations',
        subtitle: 'Verified security acknowledgements and industry-recognized professional certifications.',
        items: [
          {
            badge: 'Meta / Facebook Whitehat',
            title: 'Critical 2FA Bypass Discovered (WhatsApp)',
            desc: 'Identified and responsibly disclosed a severe authentication logic flaw allowing attackers to bypass Two-Factor Authentication on WhatsApp. Officially verified, patched, and awarded by the Meta Security Bug Bounty Team.',
            year: '2024'
          },
          {
            badge: 'Google Certified',
            title: 'Google Cloud Developer',
            desc: 'Demonstrated mastery in deploying, scaling, and maintaining resilient cloud infrastructure, microservices, and databases on Google Cloud Platform.',
            year: 'Active'
          },
          {
            badge: 'Google Certified',
            title: 'Google AI Developer',
            desc: 'Expertise in architecting multimodal agentic workflows, LLM prompt orchestration, and fine-tuned AI integration into production applications.',
            year: 'Active'
          },
          {
            badge: 'Google Certified',
            title: 'Google IT Automation with Python Professional',
            desc: 'Professional credential in automating system administration, Git workflows, operating system tasks, and data pipelines using Python.',
            year: '2024'
          }
        ]
      },
      footer: {
        title: 'Establish Connection',
        desc: 'Open for high-impact AI/Full-Stack software engineering, cybersecurity research, and visionary technology ventures.',
        copyright: '© 2026 Dušan Balešević (Mark House). All protocols secured.',
        langBtn: 'Prebaci na Srpski',
      }
    },
    sr: {
      meta: {
        title: 'Dušan Balešević (Mark House) | AI-Native Developer & Arhitekta Bezbednosti',
        description: 'Zvanični portfolio Dušana Baleševića (Mark House). Full-stack softverski inženjering, Android razvoj, AI sistemi i sajber bezbednost.'
      },
      nav: {
        home: 'Početna',
        services: 'Usluge',
        work: 'Glavni Sistemi',
        showcases: 'Web Rešenja',
        achievements: 'Kuća Slavnih',
        contact: 'Kontakt'
      },
      hero: {
        status: 'Dostupan za saradnju na velikim projektima',
        name: 'DUŠAN BALEŠEVIĆ (MARK HOUSE)',
        role: 'AI-Native Developer & Security Architect',
        subRole: 'Kreiranje inteligentnih softverskih sistema, sigurne infrastrukture i robusnih digitalnih rešenja za Web, Android i Cloud.',
        btnContact: 'Pokreni Protokol',
        btnWork: 'Pregledaj Sisteme',
        btnLinkedin: 'Poveži se na LinkedIn-u',
      },
      skills: [
        'Next.js 14', 'React 18', 'Android Kotlin', 'Jetpack Compose', 'Tailwind CSS', 'Firebase', 'Supabase',
        'Python', 'Node.js', 'PostgreSQL', 'Google Cloud', 'Gemini AI', 'Parametarski CAD', 'Burp Suite',
        'Metasploit', 'Nmap', 'AI Integracije', 'Core Web Vitals', 'OSINT & AppSec'
      ],
      services: {
        title: 'Osnovni Protokoli',
        subtitle: 'Sveobuhvatne sposobnosti primenjene na softver i infrastrukturu.',
        items: [
          {
            icon: <Cpu className="text-neon-cyan w-8 h-8 mb-4" />,
            title: 'AI-Driven Full-Stack & Mobile',
            desc: 'Brzi razvoj modernih veb platformi (Next.js 14) i native mobilnih aplikacija (Kotlin Jetpack Compose, Capacitor) uz najnovije AI modele i visoku preciznost.'
          },
          {
            icon: <Shield className="text-neon-emerald w-8 h-8 mb-4" />,
            title: 'Security Research & Auditi',
            desc: 'Duboko penetraciono testiranje, revizija autentifikacije i pronalaženje kritičnih ranjivosti (zvanično uvršten u Meta Whitehat Kuću Slavnih za WhatsApp 2FA bypass).'
          },
          {
            icon: <Server className="text-neon-purple w-8 h-8 mb-4" />,
            title: 'Cloud & Industrijska Automatizacija',
            desc: 'Izgradnja otpornih cloud bekenda na Google Cloud-u, Supabase-u i Firebase-u, kombinovano sa Python automatizacijom industrijskih i poslovnih procesa.'
          }
        ]
      },
      work: {
        title: 'Glavni Sistemi & Projekti',
        subtitle: 'Produkcione softverske platforme, mobilne aplikacije i interaktivni bezbednosni alati.',
        item1: {
          title: 'Šta Klopati? (rs.klopati.app)',
          type: 'Full-Stack Ekosistem & Mobilna Aplikacija',
          desc: 'Sveobuhvatna gastronomska platforma sa bazom ugostiteljskih objekata, geolokacijom, dinamičkim statusom radnog vremena (Otvoreno / Zatvoreno) i vlog integracijom. Produkciona veb platforma i Android aplikacija na Google Play Store-u (v5.0, targetSDK 36).',
          stack: ['Next.js 14', 'React', 'Tailwind CSS', 'Capacitor', 'Supabase', 'AdMob', 'Google Play'],
          link: 'https://klopati.rs',
          linkText: 'Poseti Aplikaciju',
        },
        item2: {
          title: 'Berza Plastičara Srbije',
          type: 'B2B Industrijska Platforma & Android',
          desc: 'Specijalizovana B2B berza za industriju plastike i reciklaže u Srbiji. Sastoji se od Native Android Kotlin aplikacije (Jetpack Compose, Material 3) i ultra-brzog Zero-Bloat PWA portala (<55KB) sa instant 1-klik WhatsApp/Viber povezivanjem.',
          stack: ['Android Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase Firestore', 'Zero-Bloat PWA', 'B2B Connect'],
          link: 'https://github.com/MrHouse111',
          linkText: 'Pogledaj Sistem',
        },
        item3: {
          title: 'Automatizacija Ekstruzijske Linije',
          type: 'Industrijski Inženjering & CAD Automatizacija',
          desc: 'Inženjerski sistem i Python skripte za parametarsko generisanje 2D/3D tehničkih crteža i proizvodnih specifikacija za linije LDPE ekstrudera i preradu regranulata. Spaja višegodišnje direktno iskustvo u vođenju proizvodnje i radu na presama/ekstruderima sa programerskom automatizacijom.',
          stack: ['Python', 'Parametarski CAD', 'Industrijske Mašine', 'LDPE Reciklaža', 'Automatizacija'],
          link: 'https://github.com/MrHouse111',
          linkText: 'Tehnički Detalji',
        }
      },
      showcases: {
        title: 'Klijentska Veb Rešenja & Digitalne Platforme',
        subtitle: 'Galerija namenskih veb rešenja, online platformi i portala prilagođenih preduzećima.',
        badge: 'Produkciona Rešenja',
        items: [
          {
            title: 'E-Commerce & Digitalna Prodavnica',
            tag: 'E-Commerce',
            icon: <ShoppingCart className="w-5 h-5 text-neon-cyan" />,
            desc: 'Kompletna online prodavnica sa ultra-brzim filtriranjem proizvoda, dinamičkom korpom i optimizovanim procesom naplate.',
            stack: ['React', 'Next.js', 'Tailwind CSS', 'Stripe'],
            url: '#'
          },
          {
            title: 'Korporativni Poslovni Portal',
            tag: 'Korporativni Sajt',
            icon: <Building2 className="w-5 h-5 text-neon-emerald" />,
            desc: 'Unikatan korporativni sajt sa 95+ Core Web Vitals skorom, jasnom strukturom usluga i visokim autoritetom brenda.',
            stack: ['Next.js', 'TypeScript', 'SEO Engine', 'Fluid UI'],
            url: '#'
          },
          {
            title: 'Sistem za Rezervacije & Ugostiteljstvo',
            tag: 'Booking Engine',
            icon: <Calendar className="w-5 h-5 text-neon-purple" />,
            desc: 'Interaktivni sistem rezervacija sa praćenjem slobodnih mesta u realnom vremenu, digitalnim jelovnikom i obaveštenjima.',
            stack: ['Supabase', 'React', 'Tailwind', 'REST APIs'],
            url: '#'
          },
          {
            title: 'Industrijski B2B Katalog Mašina',
            tag: 'Industrijski B2B',
            icon: <Layers className="w-5 h-5 text-neon-cyan" />,
            desc: 'Tehnički katalog za industrijske mašine, preuzimanje specifikacija i direktno slanje upita za ponudu u 1-klik.',
            stack: ['PWA', 'Firebase', 'Responzivan UI', 'Pretraga'],
            url: '#'
          },
          {
            title: 'Optimizovana SaaS Landing Stranica',
            tag: 'SaaS Arhitektura',
            icon: <Rocket className="w-5 h-5 text-neon-emerald" />,
            desc: 'Marketinška odredišna stranica fokusirana na konverziju, sa tamnim cyber dizajnom i analitikom ponašanja korisnika.',
            stack: ['Next.js', 'Mikro-animacije', 'Analitika', 'CDN'],
            url: '#'
          },
          {
            title: 'Prilagođena CMS Platforma za Sadržaj',
            tag: 'Veb Portal',
            icon: <Layout className="w-5 h-5 text-neon-purple" />,
            desc: 'Modularni sistem za upravljanje sadržajem za korporativne blogove, medijske objave i brzo uređivanje članaka.',
            stack: ['Headless CMS', 'React', 'SEO Paket', 'Tailwind'],
            url: '#'
          }
        ]
      },
      achievements: {
        title: 'Kuća Slavnih & Akreditacije',
        subtitle: 'Zvanična bezbednosna priznanja i međunarodno verifikovani Google sertifikati.',
        items: [
          {
            badge: 'Meta / Facebook Whitehat',
            title: 'Otkriven Kritičan 2FA Bypass (WhatsApp)',
            desc: 'Identifikovao i prijavio ozbiljnu logičku ranjivost koja omogućava zaobilaženje dvofaktorske autentifikacije na WhatsApp-u. Zvanično nagrađeno i verifikovano od strane Meta Security Tima.',
            year: '2024'
          },
          {
            badge: 'Google Sertifikovan',
            title: 'Google Cloud Developer',
            desc: 'Majstorstvo u kreiranju, testiranju i postavljanju skalabilnih aplikacija i servisa na Google Cloud Platform infrastrukturi.',
            year: 'Aktivno'
          },
          {
            badge: 'Google Sertifikovan',
            title: 'Google AI Developer',
            desc: 'Ekspertiza u integraciji najmodernijih AI modela, multimodalne obrade i agentskih tokova u moderne aplikacije.',
            year: 'Aktivno'
          },
          {
            badge: 'Google Sertifikovan',
            title: 'Google IT Automation with Python Professional',
            desc: 'Profesionalni Google sertifikat za automatizaciju kompleksnih sistema, sistemske administracije i rad sa podacima pomoću Python-a.',
            year: '2024'
          }
        ]
      },
      footer: {
        title: 'Uspostavi Koneciju',
        desc: 'Otvoren za full-stack i mobilni software inženjering, AI integracije, bezbednosne provere ili revolucionarne dugoročne projekte.',
        copyright: '© 2026 Dušan Balešević (Mark House). Svi protokoli osigurani.',
        langBtn: 'Switch to English',
      }
    }
  };

  const t = content[lang];
  const socialLinks = [
    { icon: <Github size={20} />, url: 'https://github.com/MrHouse111', label: 'GitHub' },
    { icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/mrhouse111/', label: 'LinkedIn' },
    { icon: <Mail size={20} />, url: 'mailto:dusanbalesevic7@gmail.com', label: 'Email' },
    { icon: <Smartphone size={20} />, url: 'tel:+381652583477', label: 'Phone' },
  ];

  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#030712" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-[#030712] text-slate-200 font-sans selection:bg-neon-emerald selection:text-[#030712] overflow-x-hidden relative">
        {/* Dynamic Background Glows */}
        <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full mix-blend-screen filter blur-[160px] opacity-25 pointer-events-none animate-pulse-slow"></div>
        <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-neon-emerald/10 rounded-full mix-blend-screen filter blur-[160px] opacity-25 pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full mix-blend-screen filter blur-[180px] opacity-20 pointer-events-none animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

        {/* Navigation */}
        <nav className="fixed w-full z-50 bg-[#030712]/80 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div
                className="flex-shrink-0 flex items-center gap-3 cursor-pointer group"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <div className="bg-white/5 p-2 rounded-xl border border-white/10 group-hover:border-neon-cyan/50 transition-colors">
                  <Terminal className="text-neon-cyan w-6 h-6" />
                </div>
                <span className="font-black text-2xl tracking-tighter text-white">
                  MARK<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-emerald">HOUSE</span>
                </span>
              </div>

              <div className="hidden lg:flex items-center space-x-7">
                <a href="#home" className="hover:text-neon-cyan text-slate-300 transition-colors px-1 py-1 text-sm font-semibold tracking-wide">{t.nav.home}</a>
                <a href="#services" className="hover:text-neon-cyan text-slate-300 transition-colors px-1 py-1 text-sm font-semibold tracking-wide">{t.nav.services}</a>
                <a href="#work" className="hover:text-neon-cyan text-slate-300 transition-colors px-1 py-1 text-sm font-semibold tracking-wide">{t.nav.work}</a>
                <a href="#showcases" className="hover:text-neon-cyan text-slate-300 transition-colors px-1 py-1 text-sm font-semibold tracking-wide">{t.nav.showcases}</a>
                <a href="#achievements" className="hover:text-neon-cyan text-slate-300 transition-colors px-1 py-1 text-sm font-semibold tracking-wide">{t.nav.achievements}</a>
                <a href="#contact" className="hover:text-neon-cyan text-slate-300 transition-colors px-1 py-1 text-sm font-semibold tracking-wide">{t.nav.contact}</a>

                <a
                  href="https://www.linkedin.com/in/mrhouse111/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A66C2]/20 border border-[#0A66C2]/50 text-[#38bdf8] hover:text-white hover:bg-[#0A66C2]/40 transition-all text-xs font-bold"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>

                <button
                  onClick={toggleLang}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-xs font-mono uppercase tracking-wider cursor-pointer"
                >
                  <Globe size={13} /> {lang.toUpperCase()}
                </button>
              </div>

              <div className="lg:hidden flex items-center gap-2">
                <button
                  onClick={toggleLang}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300"
                >
                  {lang.toUpperCase()}
                </button>
                <button onClick={toggleMenu} className="text-slate-300 hover:text-white p-2">
                  {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden absolute w-full bg-[#030712]/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#home" onClick={toggleMenu} className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.home}</a>
              <a href="#services" onClick={toggleMenu} className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.services}</a>
              <a href="#work" onClick={toggleMenu} className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.work}</a>
              <a href="#showcases" onClick={toggleMenu} className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.showcases}</a>
              <a href="#achievements" onClick={toggleMenu} className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.achievements}</a>
              <a href="#contact" onClick={toggleMenu} className="block px-4 py-2.5 rounded-xl text-base font-medium text-neon-emerald font-bold">{t.nav.contact}</a>
              <a href="https://www.linkedin.com/in/mrhouse111/" target="_blank" rel="noreferrer" className="block px-4 py-2.5 rounded-xl text-base font-medium text-[#38bdf8] bg-white/5">
                LinkedIn Profile
              </a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="relative pt-36 sm:pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center min-h-[92vh] justify-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-emerald opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-emerald"></span>
            </span>
            {t.hero.status}
          </div>

          <h2 className="text-neon-cyan font-mono font-black tracking-[0.25em] text-xs sm:text-sm mb-4 uppercase">
            {t.hero.name}
          </h2>

          <h1 className="text-4xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-tight max-w-5xl">
            <span className="block">{t.hero.role.split('&')[0]}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neon-emerald via-neon-cyan to-neon-purple pb-2">
              &amp; {t.hero.role.split('&')[1]}
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-slate-400 font-light mb-12 max-w-3xl leading-relaxed">
            {t.hero.subRole}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full max-w-2xl">
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-bold text-white bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)] backdrop-blur-md"
            >
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-neon-emerald"></span>
              <span className="relative flex items-center gap-2">
                {t.hero.btnContact} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="#work"
              className="group inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-bold text-slate-300 bg-transparent border border-white/10 rounded-2xl hover:text-white hover:border-neon-cyan/50 hover:bg-white/5 transition-all backdrop-blur-md"
            >
              {t.hero.btnWork}
            </a>
            <a
              href="https://www.linkedin.com/in/mrhouse111/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-bold text-white bg-[#0A66C2]/20 border border-[#0A66C2]/50 rounded-2xl hover:bg-[#0A66C2]/40 hover:border-[#0A66C2] transition-all backdrop-blur-md"
            >
              <Linkedin className="w-5 h-5 mr-2 text-[#38bdf8] group-hover:text-white transition-colors" />
              {t.hero.btnLinkedin}
            </a>
          </div>
        </section>

        {/* Marquee Skills Ticker */}
        <div className="w-full bg-white/[0.02] border-y border-white/5 py-5 overflow-hidden relative flex z-10 backdrop-blur-sm">
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-r from-[#030712] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-l from-[#030712] to-transparent z-10"></div>

          <div className="flex animate-marquee whitespace-nowrap">
            {[...t.skills, ...t.skills].map((skill, i) => (
              <span key={i} className="mx-6 sm:mx-8 text-base sm:text-lg font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-3">
                {skill} <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan/60"></span>
              </span>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <section id="services" className="py-28 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 tracking-tight">{t.services.title}</h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">{t.services.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.services.items.map((srv, i) => (
                <div key={i} className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.05] hover:-translate-y-2 transition-all duration-300 backdrop-blur-xl group">
                  {srv.icon}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neon-cyan transition-colors">{srv.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm sm:text-base">{srv.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Grid: Flagship Systems */}
        <section id="work" className="py-28 bg-white/[0.01] border-y border-white/5 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-mono uppercase tracking-widest mb-3">
                <Code className="w-3.5 h-3.5" /> Flagship Deployments
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 tracking-tight">{t.work.title}</h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">{t.work.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Project 1: Šta Klopati */}
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 sm:p-10 hover:border-neon-cyan/40 transition-all duration-500 backdrop-blur-xl group flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-widest border bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20">
                    {t.work.item1.type}
                  </div>
                  <Smartphone className="text-white/20 group-hover:text-neon-cyan transition-colors w-8 h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">{t.work.item1.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6 flex-grow text-sm sm:text-base">{t.work.item1.desc}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {t.work.item1.stack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-black/50 border border-white/5 rounded-xl text-xs text-slate-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6 mt-auto">
                  <a
                    href={t.work.item1.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-white font-bold hover:text-neon-cyan transition-colors group/link text-sm"
                  >
                    {t.work.item1.linkText} <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Project 2: Berza Plastičara Srbije */}
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 sm:p-10 hover:border-neon-emerald/40 transition-all duration-500 backdrop-blur-xl group flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-widest border bg-neon-emerald/10 text-neon-emerald border-neon-emerald/20">
                    {t.work.item2.type}
                  </div>
                  <Cpu className="text-white/20 group-hover:text-neon-emerald transition-colors w-8 h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">{t.work.item2.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6 flex-grow text-sm sm:text-base">{t.work.item2.desc}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {t.work.item2.stack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-black/50 border border-white/5 rounded-xl text-xs text-slate-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6 mt-auto">
                  <a
                    href={t.work.item2.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-white font-bold hover:text-neon-emerald transition-colors group/link text-sm"
                  >
                    {t.work.item2.linkText} <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Project 3: Embedded Baki Hack Tool Scanner */}
              <div className="md:col-span-2">
                <BakiHackScanner lang={lang} />
              </div>

              {/* Project 4: LDPE Extruder CAD Automation */}
              <div className="md:col-span-2 bg-white/[0.03] border border-white/10 rounded-3xl p-8 sm:p-10 hover:border-neon-purple/40 transition-all duration-500 backdrop-blur-xl group flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-widest border bg-neon-purple/10 text-neon-purple border-neon-purple/20">
                    {t.work.item3.type}
                  </div>
                  <Settings className="text-white/20 group-hover:text-neon-purple transition-colors w-8 h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">{t.work.item3.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6 text-sm sm:text-base max-w-4xl">{t.work.item3.desc}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {t.work.item3.stack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-black/50 border border-white/5 rounded-xl text-xs text-slate-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6 mt-auto">
                  <a
                    href={t.work.item3.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-white font-bold hover:text-neon-purple transition-colors group/link text-sm"
                  >
                    {t.work.item3.linkText} <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Client Web Showcases & Solutions */}
        <section id="showcases" className="py-28 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-xs font-mono uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Web Showcases & Client Platforms
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 tracking-tight">{t.showcases.title}</h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">{t.showcases.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {t.showcases.items.map((card, i) => (
                <div
                  key={i}
                  className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 sm:p-7 hover:border-white/25 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-neon-cyan/40 transition-colors">
                        {card.icon}
                      </div>
                      <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                      {card.desc}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {card.stack.map((tech, idx) => (
                        <span key={idx} className="text-[11px] font-mono text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-white/5">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={card.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-neon-cyan transition-colors"
                    >
                      <span>Demo Link / Details</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-28 bg-white/[0.01] border-y border-white/5 relative z-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-16">
              <div className="w-1.5 h-12 bg-neon-emerald rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <div>
                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">{t.achievements.title}</h2>
                <p className="text-slate-400 text-sm sm:text-base mt-1">{t.achievements.subtitle}</p>
              </div>
            </div>

            <div className="space-y-6">
              {t.achievements.items.map((ach, i) => (
                <div key={i} className="group relative bg-[#030712] border border-white/10 rounded-3xl p-8 overflow-hidden hover:border-white/20 transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-emerald/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neon-emerald text-xs font-bold uppercase tracking-wider mb-4">
                        <Shield size={14} /> {ach.badge}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-neon-emerald transition-colors">{ach.title}</h3>
                      <p className="text-slate-400 leading-relaxed max-w-3xl text-sm sm:text-base">{ach.desc}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-4xl sm:text-5xl font-black text-white/10 group-hover:text-white/20 transition-colors">{ach.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer & Contact */}
        <footer id="contact" className="relative z-10 border-t border-white/5 bg-black/60 backdrop-blur-2xl pt-24 pb-12 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tight">{t.footer.title}</h2>
            <p className="text-slate-400 text-lg sm:text-xl mb-12 max-w-xl mx-auto leading-relaxed">{t.footer.desc}</p>

            <div className="flex justify-center flex-wrap gap-4 sm:gap-6 mb-16">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/5 p-4 rounded-2xl text-slate-400 hover:text-white hover:bg-white/10 transition-all border border-white/5 hover:border-neon-cyan/30 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>

            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-slate-500 font-medium text-xs sm:text-sm">{t.footer.copyright}</p>
              <button
                onClick={toggleLang}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-xs font-mono uppercase tracking-widest cursor-pointer"
              >
                <Globe size={15} /> {t.footer.langBtn}
              </button>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
