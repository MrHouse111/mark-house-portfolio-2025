import React, { useState, useEffect } from 'react';
import {
  Github, Linkedin, Facebook, Mail, Shield, Code, Terminal, ExternalLink, Smartphone, Globe, Menu, X, CheckCircle2, Layout, Briefcase, Cpu, Server, Database, ChevronRight, Settings, Layers
} from 'lucide-react';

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
      nav: { home: 'Home', services: 'Services', work: 'Work', achievements: 'Achievements', contact: 'Contact' },
      hero: {
        status: 'Available for impact',
        name: 'DUŠAN BALEŠEVIĆ (MARK HOUSE)',
        role: 'AI-Native Developer & Security Architect',
        subRole: 'Crafting intelligent systems, secure infrastructure, and robust digital platforms spanning Web, Android, and Cloud.',
        btnContact: 'Initiate Protocol',
        btnWork: 'View Systems',
        btnLinkedin: 'Connect on LinkedIn',
      },
      skills: [
        'Next.js 14', 'React', 'Android Kotlin', 'Jetpack Compose', 'Tailwind CSS', 'Firebase', 'Supabase', 
        'Python', 'Node.js', 'PostgreSQL', 'Google Cloud', 'Gemini AI', 'Parametric CAD', 'Burp Suite', 
        'Metasploit', 'Nmap', 'AI Integration', 'Core Web Vitals'
      ],
      services: {
        title: 'Core Protocols',
        subtitle: 'What I bring to the table.',
        items: [
          {
            icon: <Cpu className="text-neon-cyan w-8 h-8 mb-4" />,
            title: 'AI-Driven Full-Stack & Mobile',
            desc: 'Rapid development of web and mobile apps (Next.js, Kotlin Jetpack Compose, Capacitor) leveraging cutting-edge AI models for maximum velocity and architectural cleanliness.'
          },
          {
            icon: <Shield className="text-neon-emerald w-8 h-8 mb-4" />,
            title: 'Security Research & Audits',
            desc: 'Deep-dive penetration testing and vulnerability research (Meta Whitehat rewarded for critical WhatsApp 2FA bypass) to safeguard digital assets before bad actors strike.'
          },
          {
            icon: <Server className="text-neon-purple w-8 h-8 mb-4" />,
            title: 'Cloud & Industrial Automation',
            desc: 'Building scalable modern backends on Google Cloud, Supabase, and Firebase, coupled with Python automation scripts bridging industrial operations with modern IT.'
          }
        ]
      },
      achievements: {
        title: 'Hall of Fame',
        items: [
          {
            badge: 'Meta / Facebook Whitehat',
            title: 'Critical 2FA Bypass Discovered',
            desc: 'Identified and reported a severe logic flaw allowing attackers to bypass Two-Factor Authentication on WhatsApp. Officially acknowledged and rewarded by the Meta Security Team.',
            year: '2024'
          },
          {
            badge: 'Google Certified',
            title: 'Google Cloud Developer',
            desc: 'Demonstrated mastery in deploying, scaling, and maintaining resilient cloud infrastructure and microservices on Google Cloud Platform.',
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
            title: 'Google IT Automation with Python',
            desc: 'Professional certification in automating complex system administration, data pipelines, and operational tasks using Python and Git.',
            year: '2024'
          }
        ]
      },
      work: {
        title: 'Deployed Systems',
        subtitle: 'A showcase of my recent production environments and engineering platforms.',
        items: [
          {
            title: 'Šta Klopati?',
            type: 'Full-Stack & Mobile Ecosystem',
            desc: 'A comprehensive local gastronomy platform featuring real-time restaurant directories, geolocation, dynamic Open/Closed schedule tracking, and vlog integrations. Live web portal and Android production app on Google Play Store (v5.0, targetSDK 36).',
            stack: ['Next.js 14', 'React', 'Tailwind CSS', 'Capacitor', 'Supabase', 'AdMob', 'Google Play'],
            link: 'https://klopati.rs',
            linkText: 'Visit App',
            accent: 'cyan',
            icon: 'smartphone'
          },
          {
            title: 'Berza Plastičara Srbije',
            type: 'B2B Industrial Platform & Mobile',
            desc: 'Specialized B2B marketplace engineered for the plastic recycling and manufacturing industry in Serbia. Features native Android Kotlin application with Jetpack Compose & Material 3, alongside an ultra-fast Zero-Bloat PWA (<55KB). Includes real-time Firestore database, instant 1-click WhatsApp/Viber direct buyer-seller connect, and client-side image optimization.',
            stack: ['Android Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase Firestore', 'Zero-Bloat PWA', 'B2B Matchmaking'],
            link: 'https://github.com/MrHouse111',
            linkText: 'View Platform',
            accent: 'emerald',
            icon: 'cpu'
          },
          {
            title: 'LDPE Extruder CAD Automation',
            type: 'Industrial Engineering & Automation',
            desc: 'Parametric CAD automation script and engineering specification suite for industrial LDPE plastic extrusion lines and regranulate processing. Bridges extensive shop-floor experience in operating large industrial presses and extruders with automated Python engineering calculations and 2D/3D technical schematics.',
            stack: ['Python', 'Parametric CAD', 'Extrusion Machinery', 'Industrial Engineering', 'Automation'],
            link: 'https://github.com/MrHouse111',
            linkText: 'Technical Specs',
            accent: 'purple',
            icon: 'settings'
          },
          {
            title: 'Corporate Web Solutions & SEO',
            type: 'Custom Architecture & SEO',
            desc: 'Custom-designed and deployed high-performance corporate websites. Laser-focused on Core Web Vitals, sub-second load times, fluid responsive design, and top-tier SEO architecture.',
            stack: ['WordPress', 'JavaScript', 'CSS3 / Tailwind', 'Core Web Vitals', 'Technical SEO'],
            link: 'https://github.com/MrHouse111',
            linkText: 'Learn More',
            accent: 'cyan',
            icon: 'layout'
          }
        ]
      },
      footer: {
        title: "Establish Connection",
        desc: 'Open for high-impact AI/Full-Stack software engineering, cybersecurity research, and visionary technology ventures.',
        copyright: '© 2026 Dušan Balešević (Mark House). All protocols secured.',
        langBtn: 'Prebaci na Srpski',
      },
    },
    sr: {
      nav: { home: 'Početna', services: 'Usluge', work: 'Radovi', achievements: 'Dostignuća', contact: 'Kontakt' },
      hero: {
        status: 'Dostupan za saradnju',
        name: 'DUŠAN BALEŠEVIĆ (MARK HOUSE)',
        role: 'AI-Native Developer & Security Architect',
        subRole: 'Kreiranje inteligentnih softverskih sistema, sigurne infrastrukture i robusnih digitalnih rešenja za Web, Android i Cloud.',
        btnContact: 'Pokreni Protokol',
        btnWork: 'Pregledaj Sisteme',
        btnLinkedin: 'Poveži se na LinkedIn-u',
      },
      skills: [
        'Next.js 14', 'React', 'Android Kotlin', 'Jetpack Compose', 'Tailwind CSS', 'Firebase', 'Supabase', 
        'Python', 'Node.js', 'PostgreSQL', 'Google Cloud', 'Gemini AI', 'Parametarski CAD', 'Burp Suite', 
        'Metasploit', 'Nmap', 'AI Integracije', 'Core Web Vitals'
      ],
      services: {
        title: 'Osnovni Protokoli',
        subtitle: 'Šta tačno donosim u tim i na projektima.',
        items: [
          {
            icon: <Cpu className="text-neon-cyan w-8 h-8 mb-4" />,
            title: 'AI-Driven Full-Stack & Mobile',
            desc: 'Brzi razvoj modernih veb i mobilnih aplikacija (Next.js, Kotlin Jetpack Compose, Capacitor) uz najnovije AI modele za maksimalnu efikasnost i besprekornu arhitekturu.'
          },
          {
            icon: <Shield className="text-neon-emerald w-8 h-8 mb-4" />,
            title: 'Security Research & Audits',
            desc: 'Duboko penetraciono testiranje i bezbednosni auditi (Meta Whitehat priznanje za kritičan WhatsApp 2FA bypass) radi zaštite sistema pre zlonamernih napada.'
          },
          {
            icon: <Server className="text-neon-purple w-8 h-8 mb-4" />,
            title: 'Cloud & Industrijska Automatizacija',
            desc: 'Izgradnja skalabilnih rešenja na modernim cloud platformama (Google Cloud, Supabase, Firebase) i Python automatizacija industrijskih i poslovnih procesa.'
          }
        ]
      },
      achievements: {
        title: 'Kuća Slavnih',
        items: [
          {
            badge: 'Meta / Facebook Whitehat',
            title: 'Otkriven Kritičan 2FA Bypass',
            desc: 'Identifikovao i prijavio ozbiljnu logičku grešku koja omogućava zaobilaženje dvofaktorske autentifikacije na WhatsApp-u. Zvanično nagrađeno i verifikovano od Meta Security Tima.',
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
            title: 'Google IT Automation with Python',
            desc: 'Profesionalni Google sertifikat za automatizaciju kompleksnih sistema, sistemske administracije i rad sa podacima pomoću Python-a.',
            year: '2024'
          }
        ]
      },
      work: {
        title: 'Lansirani Sistemi',
        subtitle: 'Prikaz mojih najnovijih produkcionih okruženja i inženjerskih platformi.',
        items: [
          {
            title: 'Šta Klopati?',
            type: 'Full-Stack Ekosistem & Mobilna Aplikacija',
            desc: 'Sveobuhvatna gastronomska platforma sa bazom ugostiteljskih objekata, geolokacijom, dinamičkim statusom radnog vremena (Otvoreno / Zatvoreno) i vlog integracijom. Produkciona veb platforma i Android aplikacija na Google Play Store-u (v5.0, targetSDK 36).',
            stack: ['Next.js 14', 'React', 'Tailwind CSS', 'Capacitor', 'Supabase', 'AdMob', 'Google Play'],
            link: 'https://klopati.rs',
            linkText: 'Poseti Aplikaciju',
            accent: 'cyan',
            icon: 'smartphone'
          },
          {
            title: 'Berza Plastičara Srbije',
            type: 'B2B Industrijska Platforma & Android',
            desc: 'Specijalizovana B2B berza za industriju plastike i reciklaže u Srbiji. Sastoji se od Native Android Kotlin aplikacije (Jetpack Compose, Material 3) i ultra-brzog Zero-Bloat PWA portala (<55KB). Sadrži katalog sirovina i mašina, instant 1-klik WhatsApp/Viber povezivanje kupaca i prodavaca, i real-time Firebase bazu.',
            stack: ['Android Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase Firestore', 'Zero-Bloat PWA', 'B2B Connect'],
            link: 'https://github.com/MrHouse111',
            linkText: 'Pogledaj Platformu',
            accent: 'emerald',
            icon: 'cpu'
          },
          {
            title: 'Automatizacija Ekstruzijske Linije',
            type: 'Industrijski Inženjering & CAD Automatizacija',
            desc: 'Inženjerski sistem i Python skripte za parametarsko generisanje 2D/3D tehničkih crteža i proizvodnih specifikacija za linije LDPE ekstrudera i preradu regranulata. Spaja višegodišnje direktno iskustvo u vođenju proizvodnje i radu na velikim industrijskim presama i ekstruderima sa programerskom automatizacijom.',
            stack: ['Python', 'Parametarski CAD', 'Industrijske Mašine', 'LDPE Reciklaža', 'Automatizacija'],
            link: 'https://github.com/MrHouse111',
            linkText: 'Tehnički Detalji',
            accent: 'purple',
            icon: 'settings'
          },
          {
            title: 'Web Rešenja za Klijente & SEO',
            type: 'Prilagođena Web Arhitektura & SEO',
            desc: 'Dizajnirao i postavio više namenskih web sajtova za preduzeća. Oštar fokus na performanse (Core Web Vitals), ultra-brz odziv, SEO optimizaciju i fluidan responzivan dizajn.',
            stack: ['WordPress', 'JavaScript', 'CSS3 / Tailwind', 'Core Web Vitals', 'Tehnički SEO'],
            link: 'https://github.com/MrHouse111',
            linkText: 'Saznaj Više',
            accent: 'cyan',
            icon: 'layout'
          }
        ]
      },
      footer: {
        title: "Uspostavi Koneciju",
        desc: 'Otvoren za full-stack i mobilni software inženjering, AI integracije, bezbednosne provere ili revolucionarne dugoročne projekte.',
        copyright: '© 2026 Dušan Balešević (Mark House). Svi protokoli osigurani.',
        langBtn: 'Switch to English',
      },
    }
  };

  const t = content[lang];
  const socialLinks = [
    { icon: <Facebook size={20} />, url: 'https://www.facebook.com/markhouse369/', label: 'Facebook' },
    { icon: <Github size={20} />, url: 'https://github.com/MrHouse111', label: 'GitHub' },
    { icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/mrhouse111/', label: 'LinkedIn' },
    { icon: <Mail size={20} />, url: 'mailto:dusanbalesevic7@gmail.com', label: 'Email' },
    { icon: <Smartphone size={20} />, url: 'tel:+381652583477', label: 'Phone' },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 font-sans selection:bg-neon-emerald selection:text-[#030712] overflow-x-hidden relative">
      {/* Dynamic Background Glows */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full mix-blend-screen filter blur-[150px] opacity-30 pointer-events-none animate-pulse-slow"></div>
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-neon-emerald/10 rounded-full mix-blend-screen filter blur-[150px] opacity-30 pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#030712]/75 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="bg-white/5 p-2 rounded-xl border border-white/10 group-hover:border-neon-cyan/50 transition-colors">
                <Terminal className="text-neon-cyan w-6 h-6" />
              </div>
              <span className="font-black text-2xl tracking-tighter text-white">
                MARK<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-emerald">HOUSE</span>
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="hover:text-neon-cyan text-slate-300 transition-colors px-2 py-1 text-sm font-semibold tracking-wide">{t.nav.home}</a>
              <a href="#services" className="hover:text-neon-cyan text-slate-300 transition-colors px-2 py-1 text-sm font-semibold tracking-wide">{t.nav.services}</a>
              <a href="#achievements" className="hover:text-neon-cyan text-slate-300 transition-colors px-2 py-1 text-sm font-semibold tracking-wide">{t.nav.achievements}</a>
              <a href="#work" className="hover:text-neon-cyan text-slate-300 transition-colors px-2 py-1 text-sm font-semibold tracking-wide">{t.nav.work}</a>
              <a href="#contact" className="hover:text-neon-cyan text-slate-300 transition-colors px-2 py-1 text-sm font-semibold tracking-wide">{t.nav.contact}</a>
              <a 
                href="https://www.linkedin.com/in/mrhouse111/" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A66C2]/20 border border-[#0A66C2]/40 text-[#38bdf8] hover:text-white hover:bg-[#0A66C2]/40 transition-all text-xs font-bold"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-slate-300 hover:text-white p-2">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        <div className={`md:hidden absolute w-full bg-[#030712]/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#home" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.home}</a>
            <a href="#services" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.services}</a>
            <a href="#achievements" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.achievements}</a>
            <a href="#work" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-base font-medium hover:bg-white/5 hover:text-neon-cyan">{t.nav.work}</a>
            <a href="#contact" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-base font-medium text-neon-emerald font-bold">{t.nav.contact}</a>
            <a href="https://www.linkedin.com/in/mrhouse111/" target="_blank" rel="noreferrer" className="block px-4 py-3 rounded-xl text-base font-medium text-[#38bdf8] bg-white/5">
              LinkedIn Profil
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center min-h-screen justify-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-emerald opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-emerald"></span>
          </span>
          {t.hero.status}
        </div>
        
        <h2 className="text-neon-cyan font-black tracking-[0.2em] text-sm mb-4 uppercase">{t.hero.name}</h2>
        
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-tight">
          <span className="block">{t.hero.role.split('&')[0]}</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neon-emerald via-neon-cyan to-neon-purple pb-2">&amp; {t.hero.role.split('&')[1]}</span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-slate-400 font-light mb-12 max-w-3xl leading-relaxed">
          {t.hero.subRole}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full max-w-2xl">
          <a href="#contact" className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)] backdrop-blur-md">
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-neon-emerald"></span>
            <span className="relative flex items-center gap-2">{t.hero.btnContact} <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
          </a>
          <a href="#work" className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-300 bg-transparent border border-white/10 rounded-2xl hover:text-white hover:border-neon-cyan/50 hover:bg-white/5 transition-all backdrop-blur-md">
            {t.hero.btnWork}
          </a>
          <a href="https://www.linkedin.com/in/mrhouse111/" target="_blank" rel="noreferrer" className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#0A66C2]/20 border border-[#0A66C2]/50 rounded-2xl hover:bg-[#0A66C2]/40 hover:border-[#0A66C2] transition-all backdrop-blur-md">
            <Linkedin className="w-5 h-5 mr-2 text-[#38bdf8] group-hover:text-white transition-colors" />
            {t.hero.btnLinkedin}
          </a>
        </div>
      </section>

      {/* Marquee Skills Section */}
      <div className="w-full bg-white/[0.02] border-y border-white/5 py-6 overflow-hidden relative flex z-10 backdrop-blur-sm">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030712] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030712] to-transparent z-10"></div>
        
        <div className="flex animate-marquee whitespace-nowrap">
          {[...t.skills, ...t.skills].map((skill, i) => (
            <span key={i} className="mx-8 text-xl font-black tracking-widest text-slate-500 uppercase flex items-center gap-4">
              {skill} <span className="w-2 h-2 rounded-full bg-neon-cyan/50"></span>
            </span>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">{t.services.title}</h2>
            <p className="text-xl text-slate-400">{t.services.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.services.items.map((srv, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.05] hover:-translate-y-2 transition-all duration-300 backdrop-blur-xl group">
                {srv.icon}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neon-cyan transition-colors">{srv.title}</h3>
                <p className="text-slate-400 leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-32 bg-white/[0.02] border-y border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-1.5 h-12 bg-neon-emerald rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">{t.achievements.title}</h2>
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
                    <p className="text-slate-400 leading-relaxed max-w-3xl">{ach.desc}</p>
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

      {/* Bento Grid Projects Section */}
      <section id="work" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">{t.work.title}</h2>
            <p className="text-xl text-slate-400">{t.work.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.work.items.map((proj, idx) => {
              const borderAccent = proj.accent === 'emerald' 
                ? 'hover:border-neon-emerald/40' 
                : proj.accent === 'purple' 
                ? 'hover:border-neon-purple/40' 
                : 'hover:border-neon-cyan/40';

              const badgeColor = proj.accent === 'emerald'
                ? 'bg-neon-emerald/10 text-neon-emerald border-neon-emerald/20'
                : proj.accent === 'purple'
                ? 'bg-neon-purple/10 text-neon-purple border-neon-purple/20'
                : 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20';

              const iconEl = proj.icon === 'cpu' 
                ? <Cpu className="text-white/20 group-hover:text-neon-emerald transition-colors w-10 h-10" />
                : proj.icon === 'settings'
                ? <Settings className="text-white/20 group-hover:text-neon-purple transition-colors w-10 h-10" />
                : proj.icon === 'layout'
                ? <Layout className="text-white/20 group-hover:text-neon-cyan transition-colors w-10 h-10" />
                : <Smartphone className="text-white/20 group-hover:text-neon-cyan transition-colors w-10 h-10" />;

              return (
                <div key={idx} className={`bg-white/[0.03] border border-white/10 rounded-3xl p-10 ${borderAccent} transition-all duration-500 backdrop-blur-xl group flex flex-col h-full`}>
                  <div className="flex justify-between items-start mb-8">
                    <div className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest border ${badgeColor}`}>
                      {proj.type}
                    </div>
                    {iconEl}
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">{proj.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-8 flex-grow text-base sm:text-lg">{proj.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.stack.map((tech, i) => (
                      <span key={i} className="px-3.5 py-1.5 bg-black/50 border border-white/5 rounded-xl text-xs sm:text-sm text-slate-300 font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-6 mt-auto">
                    <a href={proj.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white font-bold hover:text-neon-cyan transition-colors group/link">
                      {proj.linkText} <ExternalLink size={18} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative z-10 border-t border-white/5 bg-black/50 backdrop-blur-2xl pt-24 pb-12 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tight">{t.footer.title}</h2>
          <p className="text-slate-400 text-xl mb-12 max-w-xl mx-auto leading-relaxed">{t.footer.desc}</p>
          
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
            <p className="text-slate-500 font-medium">{t.footer.copyright}</p>
            <button
              onClick={toggleLang}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-xs font-black uppercase tracking-widest cursor-pointer"
            >
              <Globe size={16} /> {t.footer.langBtn}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
