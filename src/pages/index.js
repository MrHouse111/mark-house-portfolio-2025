import React, { useState, useRef, useEffect } from 'react';
import Head from 'next/head';
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  Play,
  Menu,
  X
} from 'lucide-react';

const YOUTUBE_ARCHIVE_URL = 'https://youtu.be/TYAM4iVIYBc';
const YOUTUBE_VIDEO_ID = 'TYAM4iVIYBc';

const DATA = {
  sr: {
    meta: {
      title: 'Dušan Balešević | AI & Security Inženjer, R&D',
      description:
        'Inženjerski i R&D portfolio Dušana Baleševića (GitHub pseudonim Mark House / @MrHouse111). Veštačka inteligencija, nelinearna korelacija kompleksnih sistema, sajber-bezbednost (Meta Bug Bounty nagrada 2.000 $, prijava #122212540058251853), Teslijanski pristup, naučno izučavanje Biblije i produkcione platforme.'
    },
    nav: {
      research: 'R&D',
      stack: 'Oblasti i stek',
      projects: 'Sistemi i kod',
      track: 'Priznanja',
      beyond: 'Teorija igara i IMDb',
      contact: 'Kontakt'
    },
    hero: {
      status: 'Otvoren za stratešku R&D saradnju i pionirske projekte',
      location: 'Nova Pazova, Srbija',
      name: 'Dušan Balešević',
      handleNote: 'Programerski i security-research pseudonim na GitHub-u: Mark House (@MrHouse111)',
      title: 'AI & Security Inženjer. Graditelj nekonvencionalnih sistema, istraživač Teslinog nasleđa i naučnog proučavanja Biblije.',
      lead: 'Ne prihvatam ulogu još jedne cigle u zidu, niti ciljam na male stvari poput običnog posla, funkcije ili unapred dodeljene uloge u tuđem šablonu. Ono što me izdvaja jeste sposobnost da uočim sistemske veze tamo gde ih većina ljudi uopšte ne vidi i da naizgled najluđe ideje sopstvenim rukama, inženjerskom disciplinom i kodom pretvorim u žive, dokazive sisteme. Nagrađen sam u okviru Meta / Facebook Bug Bounty programa (nagrada 2.000 $, WhatsApp prijava #122212540058251853) i nosilac sam Google AI i Cloud sertifikata.',
      ctaContact: 'Predlog za sastanak',
      ctaProjects: 'Sistemi i GitHub kod',
      ctaBounty: 'Meta Bug Bounty ($2,000)',
      captionRole: 'AI & Security Inženjer (Dev handle: Mark House)',
      captionLoc: 'Nova Pazova (15 min od Beograda i Šimanovaca)',
      metrics: [
        { k: 'Meta Whitehat / AppSec', v: 'WhatsApp Auth Bypass ($2,000 nagrada · #122212540058251853)' },
        { k: 'Google ekosistem', v: 'Developer Program Premium Tier (11 bedževa)' },
        { k: 'R&D korelacije', v: '2,5M+ tačaka / ~20 fizičkih i društvenih domena' },
        { k: 'Produkcija', v: 'Kotlin/Compose, Next.js 15, Python CAD i AI Agenti' }
      ]
    },
    rd: {
      index: '01 / LIČNI PEČAT, TESLIJANSKI PRISTUP, NAUČNO IZUČAVANJE BIBLIJE I R&D',
      heading: 'Spajanje Teslinog nasleđa, naučnog proučavanja Biblije i savremenog inženjerstva',
      intro1:
        'Većina ljudi prihvata postavljene granice i traži svoje sigurno mesto unutar postojećeg zida. Moj pristup je suprotan: zanima me ono što drugi previđaju ili proglašavaju nemogućim dok se ne iskodira, ne izmeri i ne dokaže u praksi.',
      intro2:
        'Pored dugogodišnjeg proučavanja naučnog rada Nikole Tesle, podjednako izučavam i Bibliju kroz rad naučnika prof. dr Tomislava Terzina, spajajući oba pristupa u jedinstvenu celinu. Prirodu, biološke informacije, tehniku i društvo ne posmatram kao slučajan šum, već kao duboko uređen i spregnut sistem zasnovan na zakonu informacije, rezonanciji, faznim kašnjenjima i preciznim uzročno-posledičnim vezama.',
      intro3:
        'Spajam realno iskustvo rukovođenja fabričkim pogonima i procesnom opremom sa punim ciklusom razvoja softvera: od niske arhitekture baze, mobilnih klijenata i bezbednosne revizije protokola, do više-agentnih AI orkestratora.',
      items: [
        {
          code: 'R&D-01',
          area: 'Nelinearna dinamika, geofizika i spregnuti kompleksni sistemi',
          title: 'Duboka korelacija raznorodnih fizičkih i društvenih procesa pomoću AI sistema',
          body: 'Polazeći od Tesline ideje da prividno nepovezani prirodni i ljudski procesi deluju kao spregnuti oscilatori unutar istog sistema, razvio sam eksperimentalni AI motor za otkrivanje posrednih, višestepeno povezanih zakonitosti između potpuno različitih oblasti. Prototip je već izgrađen i ispitan na više od 2,5 miliona istorijskih zapisa i preko 1,5 miliona nelinearnih hipoteza kroz skoro 20 domena: geomagnetnu i solarnu aktivnost, seizmičke i hidrološke oscilacije udaljenih slivova, atmosferske i barometarske šokove, kolektivnu ljudsku pažnju sa biološkim kašnjenjem i makro-tržišna kretanja. Svaki nalaz prolazi višegodišnju slepu proveru na zaključanim podacima uz stroge sintetičke šum-kontrole (Block-Bootstrap placebo test). Za širenje modela na hiljade globalnih senzorskih serija visoke rezolucije potrebna je ozbiljna HPC / GPU procesorska snaga, a puna eksperimentalna potvrda uočene zakonitosti na toj skali nosi potencijal fundamentalnog naučnog otkrića najvišeg svetskog (Nobel) ranga.',
          spec: 'Napomena: Zbog obima rezultata i prirode živog eksperimentalnog modela koji nije zahvalno svoditi na kratak javni opis, rad sistema i nalaze bih vrlo rado pokazao i prošao uživo na sastanku.'
        },
        {
          code: 'R&D-02',
          area: 'Defanzivni sajber R&D, autentifikacija i autonomni agenti',
          title: 'Bezbednost komunikacionih protokola, biometrijskih barijera i multi-agentnih AI mreža',
          body: 'Projektovanje zatvorenih više-agentnih AI radnih stanica sa lokalnim izvršnim mostovima i determinističkom kontrolom izlaza, uz dubinsku reviziju autentifikacionih i autorizacionih tokova u produkcionim aplikacijama. Praktični rad je zvanično potvrđen i nagrađen od strane kompanije Meta iznosom od 2.000 $ (prijava #122212540058251853) za samostalno otkrivanje višeplatformskog zaobilaženja PIN i biometrijske Chat Lock zaštite na aplikaciji WhatsApp (Android 15 i Windows 11 Desktop), što je potom ispravljeno u globalnom WhatsApp izdanju.',
          spec: 'Javni tehnički izveštaj i Meta arhiva dostupni su u repozitorijumu: github.com/MrHouse111/whatsapp-chat-lock-auth-bypass',
          repoUrl: 'https://github.com/MrHouse111/whatsapp-chat-lock-auth-bypass',
          repoLabel: 'Pogledaj Meta Bug Bounty tehnički repo (#122212540058251853)'
        },
        {
          code: 'R&D-03',
          area: 'Threat Intelligence i OSINT forenzika',
          title: 'Deep Web i Dark Web istraživanja i procena izloženosti sistema',
          body: 'Istraživački rad i razvoj namenskih analitičkih alata za dubinsko pretraživanje i praćenje Deep Web i Dark Web izvora, korelaciju kompromitovanih baza podataka, analizu izloženosti kredencijala i rano upozoravanje na bezbednosne pretnje po korporativnu i kritičnu infrastrukturu.',
          spec: 'Metodologija: Etičko bezbednosno istraživanje, forenzika curenja podataka i proaktivna odbrana.'
        }
      ]
    },
    stack: {
      index: '02 / TEHNIČKE OBLASTI I INŽENJERSKA ARHITEKTURA',
      heading: 'Četiri stuba praktične ekspertize: od AI modela do fabričkog pogona',
      sub: 'Kompletan razvojni raspon koji omogućava da se složen sistem postavi, obezbedi, poveže sa fizičkim procesima i isporuči bez oslanjanja na velike posredničke timove.',
      domains: [
        {
          code: 'DOMEN A',
          title: 'AI Sistemi, Nelinearna Analitika i Orkestracija Agenata',
          summary:
            'Projektovanje multi-agentnih inženjerskih okruženja sa paralelnim rutiranjem modela (Gemini API, Groq Llama, MCP protokol), lokalnim Python izvršnim mostovima i statističkim cevovodima sa anti-leakage i Block-Bootstrap placebo validacijom.',
          tags: ['Python', 'Google Gemini API', 'Multi-Agent MCP', 'Nelinearne serije', 'Block-Bootstrap', 'SQLite / PostgreSQL']
        },
        {
          code: 'DOMEN B',
          title: 'Sajber-Bezbednost, AppSec i Deep/Dark Web OSINT',
          summary:
            'Ispitivanje logičkih propusta u autentifikaciji, PIN/biometrijskim barijerama i međuprocesnim (Intent / Share) tokovima na mobilnim i desktop klijentima, uz OSINT forenziku kompromitovanih baza i zaštitu API ključeva.',
          tags: ['Auth & Biometric Audit', 'Meta Whitehat #122212540058251853', 'Deep/Dark Web OSINT', 'Firestore Security Rules', 'AppSec']
        },
        {
          code: 'DOMEN C',
          title: 'Produkciono Mobilno i Veb Inženjerstvo',
          summary:
            'Izrada kompletnih nacionalnih i B2B platformi od nule do Google Play i Edge produkcije: Native Android klijenti, ultra-brze Zero-Bloat PWA aplikacije (<55 KB), pozadinski audio striming i čat arhitekture bez registracije zasnovane na ID-ju uređaja.',
          tags: ['Kotlin', 'Jetpack Compose', 'Android SDK (Google Play)', 'Next.js 14/15', 'React 18/19', 'TypeScript', 'Tailwind CSS', 'Supabase / Firebase']
        },
        {
          code: 'DOMEN D',
          title: 'Industrijska Automatizacija, Polimeri i Parametarski CAD',
          summary:
            'Direktno iskustvo rukovođenja fabričkom ekstruzijom polimera i hemijsko-fizičkim postrojenjima za tretman voda (WWTP), pretočeno u Python alate za automatsko generisanje vektorskih ISO A0 mašinskih šema i procesnih proračuna.',
          tags: ['Python ReportLab A0 CAD', 'LDPE Ekstruzija i Termodinamika', 'Hidraulične prese i regranulacija', 'WWTP Procesna Kontrola']
        }
      ]
    },
    systems: {
      index: '03 / RAZVIJENI SISTEMI I JAVNI GITHUB REPOZITORIJUMI',
      heading: 'Produkcione platforme, otvoren inženjerski kod i unikatni tržišni modeli',
      featuredTag: 'GLAVNI MEDIJSKO-UGOSTITELJSKI I LOGISTIČKI EKOSISTEM',
      featuredTitle: 'ŠtaKlopati: Svi restorani, radio, gradski čat i oglasi za posao + centralizovani Habovi',
      featuredDesc:
        'Kompletno izgrađena produkciona platforma (Android aplikacija na Google Play prodavnici v5.0, veb portal i striming radio). Za razliku od svetskih aplikacija za dostavu koje zbog provizije od 30% rade samo sa malim brojem odabranih lokala, ŠtaKlopati daje besplatan osnovni upis svim restoranima u gradu, spajajući svakodnevnu publiku, lokalni medij, poslove i buduću logistiku u dve etape:',
      stage1Label: 'ETAPA 1 / POTVRĐEN PILOT, GRADSKI ČAT I OGLASI ZA POSAO',
      stage1Title: 'Ceo izbor restorana, Radio, Google-odobren čat bez registracije i gradski oglasi za posao',
      stage1Text:
        'U Novoj Pazovi je uspešno izveden živ pilot gde je pokrivena gotovo cela opština sa jelovnicima i sistem se odlično pokazao, dok su okolni gradovi već uneti u bazu i spremni za brzo širenje uz pozivni tim. Obični ljudi, radnici, direktori, porodice i mladi ulaze jer jedino ovde vide ceo izbor hrane u svom mestu, a aplikaciju otvaraju svakog dana i zbog pozadinskog Radija ŠtaKlopati, lokalnih gradskih oglasa za posao koji privlače i radnike i poslodavce, kao i unikatnog Gradskog čata sa profilima i DM inboksom (dojave o udesima, zastojima i patrolama, lokalno druženje i upoznavanje). Google je zvanično odobrio ovaj sistem profila i DM poruka jer radi bez registracije i ostavljanja ličnih podataka (telefon pri instalaciji dobija svoj ID i početni profil nalik Reddit-u, uz slobodnu izmenu imena i slike), čime platforma dopire do čitave populacije u državi koja više ne gleda TV, ne čita portale i ne sluša klasičan radio.',
      stage2Label: 'ETAPA 2 / CENTRALIZOVANA LOGISTIKA I NIŽI TROŠKOVI',
      stage2Title: 'Lokalni ŠtaKlopati Habovi: ujedinjeni dostavljači, autonomna EV vozila i dronovi',
      stage2Text:
        'Na izgrađenu nacionalnu bazu korisnika i lokala nadovezuju se lokalni ŠtaKlopati Habovi koji okupljaju glavne kuhinje brze hrane jednog grada na jednoj adresi. Iz Haba ujedinjeni dostavljači preuzimaju i razvoze porudžbine za sve kuhinje objedinjeno u istoj turi, čime se troškovi isporuke drastično smanjuju, dok sam objekat služi kao polazna baza za električna autonomna dostavna vozila na zemlji i krovni terminal za kargo dronove.',
      featuredStack: 'Android (Google Play v5.0) · Device-ID Chat & DM · Gradski Oglasi za Posao · Striming Radio · Next.js · Supabase',
      featuredBtn: 'Otvori ŠtaKlopati Partnerski Hub',
      featuredHref: '/staklopati/',
      tableHeading: 'Pojedinačni javni inženjerski repozitorijumi (GitHub: Mark House / @MrHouse111)',
      tableSub: 'Svaki projekat ispod vodi direktno na svoj posvećen javni GitHub repozitorijum sa izvornim kodom, tehničkom šemom ili arhivskom dokumentacijom.',
      otherProjects: [
        {
          name: 'Meta Bug Bounty ($2,000): WhatsApp Chat Lock Auth Bypass',
          repoSlug: 'MrHouse111/whatsapp-chat-lock-auth-bypass',
          domain: 'Sajber-bezbednost · Meta Whitehat nagrada 2.000 $ (prijava #122212540058251853)',
          desc: 'Kompletna tehnička analiza, koraci reprodukcije na Android 15 (Samsung Galaxy A54) i Windows 11 WhatsApp Desktop klijentu, arhitektura propusta u Share/Forward komponenti koja je zaobilazila biometrijsku/PIN zaštitu zaključanih čatova i Meta Bug Bounty arhiva (nagrada 2.000 $) objavljena nakon ispravke ranjivosti.',
          tech: 'AppSec · $2,000 Bounty · CWE-287 / CWE-863 · Android 15 · Windows 11',
          url: 'https://github.com/MrHouse111/whatsapp-chat-lock-auth-bypass'
        },
        {
          name: 'AI Office Multi-Agent Orchestrator & Python Bridge',
          repoSlug: 'MrHouse111/ai-office-multi-agent-orchestrator',
          domain: 'Više-agentna AI radna stanica i lokalni izvršni most',
          desc: 'Sopstveno IDE i orkestraciono okruženje za koordinaciju specijalizovanih AI agenata (Lead PM, Android/Kotlin, Web/Next.js, Mašinski CAD i Security/QA revizor) sa hibridnim rutiranjem između Google Gemini i Groq Llama modela, klijentskim trezorom ključeva i Python lokalnim mostom za fajl-sistem i build verifikaciju.',
          tech: 'React · Vite · Tailwind · Python Bridge · Gemini API · Groq Llama',
          url: 'https://github.com/MrHouse111/ai-office-multi-agent-orchestrator'
        },
        {
          name: 'Rekonstrukcija LDPE Ekstrudera i Parametarski A0 CAD',
          repoSlug: 'MrHouse111/ldpe-extruder-parametric-cad',
          domain: 'Mašinsko-softverski inženjering · Partner: Mikra Plus · Objekat: BRAĆA VUKOVIĆ DOO, Nova Pazova',
          partnerUrl: 'https://mikica-ravilic.vercel.app/',
          partnerLabel: 'Partner: Mikra Plus (mikica-ravilic.vercel.app)',
          desc: 'Kao fizičko lice i nezavisni partner firme Mikra Plus (inženjer Mikica, https://mikica-ravilic.vercel.app/), angažovan za tehničke crteže i zajedničku terensku rekonstrukciju i puštanje u rad linije za regranulaciju LDPE polimera na adresi Karađorđeva 103 (obrada kućišta tople seckalice, konusni reducir r160/r190 mm, prepravka ventilatora za zamenu sita, postolje silosa, trasa fi 110 i termička kalibracija 5 zona grejača 110 do 135 °C do prvih kvalitetnih granula bez slepljivanja), uz sopstveni Python generator ISO A0 (1189 x 841 mm) tehničkih nacrta.',
          tech: 'Python · ReportLab A0 PDF · Saradnja: Mikra Plus · 5-zonska kalibracija (110-135 °C)',
          url: 'https://github.com/MrHouse111/ldpe-extruder-parametric-cad'
        },
        {
          name: 'Berza Plastičara Srbije (Android + Zero-Bloat PWA)',
          repoSlug: 'MrHouse111/berza-plasticara-srbije',
          domain: 'B2B industrijska platforma za sektor polimera i mašina',
          desc: 'Namenska digitalna berza sirovina, regranulata i mašina za industriju plastike u Srbiji. Repozitorijum obuhvata kompletan Native Android klijent (Kotlin, Jetpack Compose, Material 3, Coroutines), Firestore bezbednosna pravila i izuzetno brzu Zero-Bloat PWA veb aplikaciju (<55 KB) sa Canvas kompresijom slika.',
          tech: 'Kotlin · Jetpack Compose · Material 3 · Firestore Rules · PWA (<55 KB)',
          url: 'https://github.com/MrHouse111/berza-plasticara-srbije'
        },
        {
          name: 'Davenetta Ceramics - B2B Platforma i Izložbeni Katalog',
          repoSlug: 'MrHouse111/davenetta-ceramics',
          domain: 'Produkciona dvojezična korporativna veb arhitektura',
          desc: 'Dvojezična (SR / EN) B2B veb platforma i katalog arhitektonske keramike sa brzim klijentskim filtriranjem 30 modela, nativnim HTML dialog specifikacijama, čistim Repository slojem podataka, WebP optimizacijom i 301 SEO mapiranjem.',
          tech: 'Next.js 15 · React 19 · TypeScript · Tailwind CSS v4',
          url: 'https://github.com/MrHouse111/davenetta-ceramics'
        },
        {
          name: 'Real-Time Operations & Dual-LLM Bot Engine',
          repoSlug: 'MrHouse111/LSPD-DISCOR-BOT',
          domain: 'Operativna automatizacija u realnom vremenu i glasovna analitika',
          desc: 'Robusni Node.js operativni sistem sa preko 30 komandi, dvostrukim AI asistentom (Gemini + Groq), automatskim snimanjem glasovnih sastanaka, analitikom smena, Canvas generisanjem grafike i dvostrukom SQLite / Firebase Firestore sinhronizacijom.',
          tech: 'Node.js · Discord.js v14 · Gemini & Groq AI · SQLite · Firestore',
          url: 'https://github.com/MrHouse111/LSPD-DISCOR-BOT'
        }
      ]
    },
    track: {
      index: '04 / AKREDITACIJE, GOOGLE DEVELOPER PROGRAM I ISKUSTVO',
      heading: 'Verifikovana priznanja i radna biografija',
      timeline: [
        {
          year: '2025',
          title: 'Meta / Facebook Bug Bounty Nagrada od 2.000 $ (Prijava #122212540058251853)',
          org: 'Meta Platforms Security Team · WhatsApp Security Advisory ($2,000 USD Award)',
          detail:
            'Samostalno identifikovao i odgovorno prijavio kritičan višeplatformski propust (WhatsApp Chat Lock Bypass via Share Function) na Android 15 i Windows 11 WhatsApp Desktop klijentima, kojim je bilo moguće zaobići PIN i biometrijsku zaštitu zaključanih razgovora. Zvanično trijažirano od strane Meta Security tima, ispravljeno i nagrađeno sa 2.000 $.'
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
          title: 'Samostalni AI, Full-Stack i Security Inženjer (GitHub handle: Mark House / @MrHouse111)',
          org: 'Arhitektura softverskih sistema i R&D · Nova Pazova',
          detail:
            'Kompletan razvoj produkcionih veb i mobilnih ekosistema od nule do Google Play objave (ŠtaKlopati, Berza Plastičara Srbije, Davenetta Ceramics, AI Office Multi-Agent Orchestrator), bezbednosna istraživanja i razvoj eksperimentalnog AI motora za nelinearnu korelaciju višemilionskih serija podataka.'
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
    beyond: {
      index: '05 / TEORIJA IGARA, PSIHOLOGIJA I MEDIJSKA PRODUKCIJA',
      heading: 'Ljudski faktor, strateško odlučivanje i iskustvo pred kamerama',
      sub: 'Inženjerski sistemi ne postoje u vakuumu: njihovu stvarnu snagu određuje koliko duboko autor razume ljudsko ponašanje, strategiju donošenja odluka i javnu komunikaciju.',
      hobbiesLabel: 'INTELEKTUALNI FOKUS I HOBIJI',
      hobbiesTitle: 'Psihologija, psihoterapija, socijalni inženjering, akademska Teorija igara i šah',
      hobbiesP1:
        'Van samog programiranja i hardvera, posvećeno izučavam psihologiju, psihoterapiju i socijalni inženjering: mehanizme ljudske motivacije, kognitivnih pristrasnosti, izgradnje poverenja i ponašanja pod pritiskom. U sajber-bezbednosti upravo ljudski faktor predstavlja tačku na kojoj najčešće popuštaju i tehnički najtvrđe barijere, dok u arhitekturi masovnih digitalnih proizvoda psihologija direktno određuje zašto publika neki sistem usvaja kao svakodnevnu naviku.',
      hobbiesP2:
        'Poseban akcenat stavljam na fakultetski predmet „Teorija igara" (matematičko i strateško modeliranje konflikta i saradnje, Nešova ravnoteža, igre sa asimetričnim informacijama i dizajn podsticaja). Šah mi je hobi kroz koji praktično izučavam principe teorije igara i posmatram kako se višestepene strategije i odluke prelamaju u stvarnom životu: od pregovora i tržišnog pozicioniranja do projektovanja više-agentnih AI sistema.',
      hobbiesTags: [
        'Teorija igara (univerzitetska oblast)',
        'Šah kao hobi za izučavanje teorije igara',
        'Psihologija i psihoterapija',
        'Socijalni inženjering i ljudski faktor'
      ],
      mediaLabel: 'TELEVIZIJSKA PRODUKCIJA I GLUMAČKI KREDIT (2014)',
      mediaTitle: 'Dušan Balešević („Baki") na IMDb-u: TV serija „Rok" (2014), epizoda „Skuter"',
      mediaP1:
        'Zvanično potpisan na globalnoj filmskoj i televizijskoj bazi IMDb (nm6779602) kao glumac za ulogu Sirka u epizodi „Skuter" televizijske serije „Rok" (2014), uz navedeni nadimak „Baki".',
      mediaP2:
        'Pored igrane produkcije na terenu, u istom periodu ostvario i neposredno iskustvo rada u televizijskom studiju pred kamerama (Info Kanal Nova Pazova). Prirodan odnos prema kameri, režiji i studijskoj dinamici predstavlja dodatnu sponu između tehničkog R&D razvoja i savremene medijske produkcije.',
      imdbBtn: 'Zvanični IMDb profil (nm6779602)',
      imdbUrl: 'https://www.imdb.com/name/nm6779602/',
      videoBtnReady: 'Pogledaj arhivski video snimak (YouTube)',
      videoPendingNote: 'Arhivski video snimak iz 2014. (YouTube objava u pripremi)',
      videoTag: 'ARHIVSKI VIDEO ZAPIS (2014) / YOUTUBE',
      videoTitle: 'Arhivski snimak iz TV produkcije (2014) - Dušan Balešević („Baki")',
      videoPlayLabel: 'Pokreni video u okviru stranice',
      videoDirectLabel: 'Otvori direktno na YouTube-u',
      galleryHeading: 'Restaurisani arhivski kadrovi sa snimanja serije „Rok" i iz TV studija (2014)',
      galleryHint: 'Klikni na bilo koji kadar za pun prikaz (1280 x 720 HD)',
      closeLabel: 'Zatvori prikaz',
      stills: [
        {
          src: '/media/rok-2014-skuter-2.jpg',
          tag: 'TV SERIJA ROK (2014) / EPIZODA SKUTER',
          title: 'Uloga Sirka (Dušan Balešević, nadimak „Baki")',
          caption: 'Arhivski kadar sa snimanja igrane epizode „Skuter" (2014), verifikovano na IMDb profilu nm6779602.'
        },
        {
          src: '/media/rok-2014-skuter-1.jpg',
          tag: 'TV SERIJA ROK (2014) / SCENA NA SETU',
          title: 'Dijaloška scena iz epizode „Skuter"',
          caption: 'Kadar sa terenskog snimanja TV serije „Rok" (2014), uloga Sirka (desno u kadru).'
        },
        {
          src: '/media/rok-2014-studio-2.jpg',
          tag: 'TV STUDIO / INFO KANAL NOVA PAZOVA',
          title: 'Dinamika i nastup pred studijskim kamerama',
          caption: 'Arhivski snimak iz televizijskog studija Info Kanal Nova Pazova (desno u kadru).'
        },
        {
          src: '/media/rok-2014-studio-1.jpg',
          tag: 'TV STUDIO / INFO KANAL NOVA PAZOVA',
          title: 'Vođenje razgovora u studijskom programu',
          caption: 'Studijska produkcija i rad pod televizijskom rasvetom, Info Kanal Nova Pazova.'
        }
      ]
    },
    contact: {
      index: '06 / DIREKTAN KONTAKT',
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
        'Engineering and R&D portfolio of Dušan Balešević (GitHub handle Mark House / @MrHouse111). Artificial intelligence, non-linear multi-domain data correlation, cybersecurity ($2,000 Meta Bug Bounty Award #122212540058251853), Teslian systems engineering, scientific Biblical study, and production platforms.'
    },
    nav: {
      research: 'R&D',
      stack: 'Domains & Stack',
      projects: 'Systems & Code',
      track: 'Credentials',
      beyond: 'Game Theory & IMDb',
      contact: 'Contact'
    },
    hero: {
      status: 'Open for strategic R&D collaboration and pioneering builds',
      location: 'Nova Pazova, Serbia',
      name: 'Dušan Balešević',
      handleNote: 'Developer & security-research handle on GitHub: Mark House (@MrHouse111)',
      title: 'AI & Security Engineer. Unconventional systems builder synthesizing Nikola Tesla’s legacy and scientific Biblical research.',
      lead: 'I refuse to be just another brick in the wall, and I do not aim for small conventional roles where one merely repeats someone else’s template. What sets my work apart is spotting systemic connections most people overlook and turning seemingly impossible ideas into working, verifiable software and engineering reality. Awarded a $2,000 bounty under the Meta / Facebook Bug Bounty program (WhatsApp Report #122212540058251853) and Google Certified in AI and Cloud.',
      ctaContact: 'Propose a meeting',
      ctaProjects: 'Systems & GitHub Code',
      ctaBounty: 'Meta Bug Bounty ($2,000)',
      captionRole: 'AI & Security Engineer (Dev handle: Mark House)',
      captionLoc: 'Nova Pazova, Serbia (15 min from Belgrade)',
      metrics: [
        { k: 'Meta Whitehat / AppSec', v: 'WhatsApp Auth Bypass ($2,000 Award · #122212540058251853)' },
        { k: 'Google Ecosystem', v: 'Developer Program Premium Tier (11 badges)' },
        { k: 'Correlation R&D', v: '2.5M+ data points across ~20 domains' },
        { k: 'Production Stack', v: 'Kotlin/Compose, Next.js 15, Python CAD & AI Agents' }
      ]
    },
    rd: {
      index: '01 / MINDSET, TESLIAN & BIBLICAL-SCIENTIFIC SYNTHESIS & RESEARCH',
      heading: 'Uniting Nikola Tesla’s legacy, scientific Biblical study, and modern systems engineering',
      intro1:
        'Most people accept predefined limits and settle into a safe slot inside an existing wall. My focus is the exact opposite: investigating what others overlook and building concrete systems that prove unconventional ideas in practice.',
      intro2:
        'Alongside long-term research into Nikola Tesla’s scientific work, I equally study the Bible through the scientific work of molecular biologist Prof. Dr. Tomislav Terzin, bringing both perspectives together into one coherent framework. Rather than viewing nature, biological information, physics, and human society as random noise, I approach them as a deeply ordered, coupled system governed by encoded information, resonance, phase lags, and exact causal laws.',
      intro3:
        'I combine hands-on industrial plant management with full-lifecycle software engineering: from database schemas, native mobile clients, and authentication auditing to multi-agent AI orchestrators.',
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
          area: 'Defensive cyber R&D, authentication & autonomous agents',
          title: 'Communication protocol security, biometric guards, and multi-agent AI networks',
          body: 'Engineering local-first multi-agent AI workstations with deterministic verification bridges alongside deep authentication and authorization auditing in production apps. Validated internationally and awarded a $2,000 USD bounty by Meta (Report #122212540058251853) for discovering a cross-platform PIN & biometric Chat Lock authentication bypass in WhatsApp across Android 15 and Windows 11 Desktop, subsequently patched upstream.',
          spec: 'Public technical writeup and Meta archive: github.com/MrHouse111/whatsapp-chat-lock-auth-bypass',
          repoUrl: 'https://github.com/MrHouse111/whatsapp-chat-lock-auth-bypass',
          repoLabel: 'Open Meta Bug Bounty Advisory Repo (#122212540058251853)'
        },
        {
          code: 'R&D-03',
          area: 'Threat Intelligence & OSINT forensics',
          title: 'Deep Web and Dark Web research & organizational exposure analysis',
          body: 'Development of analytical tooling for monitoring Deep Web and Dark Web sources, correlating compromised databases, auditing credential exposure, and providing early cyber-threat intelligence for infrastructure protection.',
          spec: 'Methodology: Ethical defensive security research, data breach forensics, and proactive defense.'
        }
      ]
    },
    stack: {
      index: '02 / TECHNICAL DOMAINS & ENGINEERING ARCHITECTURE',
      heading: 'Four pillars of hands-on execution: from AI engines to factory floors',
      sub: 'Full-spectrum technical capability enabling complex systems to be architected, secured, bridged with physical operations, and shipped end-to-end.',
      domains: [
        {
          code: 'DOMAIN A',
          title: 'AI Systems, Non-Linear Analytics & Multi-Agent Orchestration',
          summary:
            'Designing multi-agent engineering workstations with multi-LLM failover routing (Gemini API, Groq Llama, MCP), local Python execution bridges, and statistical discovery pipelines hardened with Block-Bootstrap synthetic placebo controls.',
          tags: ['Python', 'Google Gemini API', 'Multi-Agent MCP', 'Non-Linear Time Series', 'Block-Bootstrap', 'SQLite / PostgreSQL']
        },
        {
          code: 'DOMAIN B',
          title: 'Cybersecurity, AppSec & Deep/Dark Web OSINT',
          summary:
            'Auditing authentication logic, PIN/biometric barriers, and cross-component Intent/Share pipelines across mobile and desktop apps, paired with OSINT breach forensics and strict client-side secret isolation.',
          tags: ['Auth & Biometric Audit', 'Meta Whitehat #122212540058251853', 'Deep/Dark Web OSINT', 'Firestore Security Rules', 'AppSec']
        },
        {
          code: 'DOMAIN C',
          title: 'Production Mobile & Web Engineering',
          summary:
            'End-to-end delivery of consumer and B2B platforms to Google Play and Edge networks: Native Android apps, sub-55 KB Zero-Bloat PWAs, background audio streaming, and zero-registration Device-ID social/chat architectures.',
          tags: ['Kotlin', 'Jetpack Compose', 'Android SDK (Google Play)', 'Next.js 14/15', 'React 18/19', 'TypeScript', 'Tailwind CSS', 'Supabase / Firebase']
        },
        {
          code: 'DOMAIN D',
          title: 'Industrial Automation, Polymer Processes & Parametric CAD',
          summary:
            'Hands-on leadership of industrial polymer extrusion plants and chemical-physical wastewater treatment facilities (WWTP), translated into Python generators for vector ISO A0 engineering schematics.',
          tags: ['Python ReportLab A0 CAD', 'LDPE Extrusion & Thermodynamics', 'Hydraulic Presses & Regranulation', 'WWTP Process Control']
        }
      ]
    },
    systems: {
      index: '03 / ENGINEERED SYSTEMS & PUBLIC GITHUB REPOSITORIES',
      heading: 'Production platforms, open engineering repositories, and unique market models',
      featuredTag: 'FLAGSHIP LOCAL MEDIA, GASTRONOMY & LOGISTICS ECOSYSTEM',
      featuredTitle: 'ŠtaKlopati: All restaurants, Radio, zero-reg City Chat & local Job Ads + Delivery Hubs',
      featuredDesc:
        'A production digital platform (live Android app on Google Play v5.0, web portal, and streaming radio). Unlike global delivery apps that charge 30% commission and list only a small circle of venues, ŠtaKlopati offers free baseline listing to every restaurant in town, uniting daily local audience reach, job classifieds, and future logistics in two stages:',
      stage1Label: 'STAGE 1 / PROVEN PILOT, CITY CHAT & LOCAL JOB CLASSIFIEDS',
      stage1Title: 'Every restaurant in town, Radio, Google-approved zero-reg City Chat & City Job Ads',
      stage1Text:
        'A live pilot in Nova Pazova successfully onboarded nearly the entire municipality with full menus and strong traction, while neighboring towns are pre-seeded in the database ready for rapid call-team scaling. Workers, executives, families, and youth open the app because it is the only place showing the entire food offering in town, and return daily for background Radio ŠtaKlopati, local City Job Ads connecting employers and workers, and the City Chat with user profiles and 1-on-1 DM Inbox (live traffic/accident/patrol alerts, local socializing, and dating). Google officially approved this profile and DM architecture on Google Play because it requires zero registration or personal data (each phone receives an automatic install Device-ID with a Reddit-style starter profile customizable at any time), reaching audiences that no longer watch TV, read web portals, or listen to FM radio.',
      stage2Label: 'STAGE 2 / CENTRALIZED LOGISTICS & COST REDUCTION',
      stage2Title: 'Local ŠtaKlopati Hubs: unified couriers, electric autonomous vehicles & cargo drones',
      stage2Text:
        'Built atop nationwide user and restaurant adoption, local ŠtaKlopati Hubs bring a city’s primary fast-food kitchens under one roof. Unified couriers dispatch orders for all kitchens in batched routes to drastically cut delivery cost per order, while the facility simultaneously serves as a base for ground electric autonomous delivery vehicles and rooftop cargo drones.',
      featuredStack: 'Android (Google Play v5.0) · Device-ID Chat & DM · City Job Ads · Streaming Radio · Next.js · Supabase',
      featuredBtn: 'Open ŠtaKlopati Partner Hub',
      featuredHref: '/staklopati/',
      tableHeading: 'Dedicated Public Engineering Repositories (GitHub: Mark House / @MrHouse111)',
      tableSub: 'Every project below links directly to its own public GitHub repository containing source code, technical schematics, or verified advisory records.',
      otherProjects: [
        {
          name: 'Meta Bug Bounty ($2,000): WhatsApp Chat Lock Auth Bypass',
          repoSlug: 'MrHouse111/whatsapp-chat-lock-auth-bypass',
          domain: 'Cybersecurity · $2,000 Meta Whitehat Award (Report #122212540058251853)',
          desc: 'Complete technical root-cause writeup, cross-platform reproduction steps on Android 15 (Samsung Galaxy A54) and Windows 11 WhatsApp Desktop, analysis of the Share/Forward picker flaw bypassing PIN/biometric Chat Lock, and the Meta Bug Bounty ($2,000 award) advisory archive published post-remediation.',
          tech: 'AppSec · $2,000 Bounty · CWE-287 / CWE-863 · Android 15 · Windows 11',
          url: 'https://github.com/MrHouse111/whatsapp-chat-lock-auth-bypass'
        },
        {
          name: 'AI Office Multi-Agent Orchestrator & Python Bridge',
          repoSlug: 'MrHouse111/ai-office-multi-agent-orchestrator',
          domain: 'Multi-agent engineering IDE & local execution bridge',
          desc: 'Custom multi-agent IDE workspace coordinating specialized engineering agents (Lead PM, Android/Kotlin, Web/Next.js, Mechanical CAD, Security/QA) with hybrid Gemini + Groq Llama failover routing, client-side credential isolation, and a Python local filesystem/build bridge.',
          tech: 'React · Vite · Tailwind · Python Bridge · Gemini API · Groq Llama',
          url: 'https://github.com/MrHouse111/ai-office-multi-agent-orchestrator'
        },
        {
          name: 'LDPE Extruder Reconstruction & Parametric A0 CAD',
          repoSlug: 'MrHouse111/ldpe-extruder-parametric-cad',
          domain: 'Mechanical & software engineering · Partner: Mikra Plus · Facility: BRACA VUKOVIC DOO, Nova Pazova',
          partnerUrl: 'https://mikica-ravilic.vercel.app/',
          partnerLabel: 'Partner: Mikra Plus (mikica-ravilic.vercel.app)',
          desc: 'Independent engineering partner (individual contractor) working jointly with Mikra Plus (engineer Mikica, https://mikica-ravilic.vercel.app/), engaged for ISO A0 technical drawings and joint field reconstruction/commissioning of an LDPE regranulation line at Karadjordjeva 103 (hot die-face pelletizer rework, r160/r190 mm conical reducer, lower blower screen-access modification, silo stand, fi 110 pipeline routing, and 5-zone thermal calibration 110 to 135 C producing uniform non-agglomerating pellets), paired with a Python ISO A0 (1189 x 841 mm) PDF schematic generator.',
          tech: 'Python · ReportLab A0 PDF · Partner: Mikra Plus · 5-Zone Calibration (110-135 C)',
          url: 'https://github.com/MrHouse111/ldpe-extruder-parametric-cad'
        },
        {
          name: 'Serbian Plastics Exchange (Berza Plastičara Srbije)',
          repoSlug: 'MrHouse111/berza-plasticara-srbije',
          domain: 'B2B industrial marketplace (Android + Zero-Bloat PWA)',
          desc: 'Specialized digital exchange for polymer raw materials, regranulates, and machinery in Serbia, combining a full Native Android client (Kotlin, Jetpack Compose, Material 3), declarative Firestore security rules, and an ultra-fast Zero-Bloat PWA (<55 KB) with client-side Canvas image compression.',
          tech: 'Kotlin · Jetpack Compose · Material 3 · Firestore Rules · PWA (<55 KB)',
          url: 'https://github.com/MrHouse111/berza-plasticara-srbije'
        },
        {
          name: 'Davenetta Ceramics - B2B Platform & Architectural Catalog',
          repoSlug: 'MrHouse111/davenetta-ceramics',
          domain: 'Production bilingual enterprise web architecture',
          desc: 'Bilingual (SR / EN) corporate web platform and architectural ceramics catalog featuring instant filtering across 30 models, native HTML dialog technical specs, decoupled repository data layer, WebP optimization, and legacy 301 SEO mapping.',
          tech: 'Next.js 15 · React 19 · TypeScript · Tailwind CSS v4',
          url: 'https://github.com/MrHouse111/davenetta-ceramics'
        },
        {
          name: 'Real-Time Operations & Dual-LLM Bot Engine',
          repoSlug: 'MrHouse111/LSPD-DISCOR-BOT',
          domain: 'Real-time operations automation & voice analytics',
          desc: 'Full-featured Node.js operations engine with 30+ slash commands, dual Gemini + Groq AI assistant, voice meeting recorder, shift analytics, Canvas graphics generation, and dual SQLite / Firebase Firestore persistence.',
          tech: 'Node.js · Discord.js v14 · Gemini & Groq AI · SQLite · Firestore',
          url: 'https://github.com/MrHouse111/LSPD-DISCOR-BOT'
        }
      ]
    },
    track: {
      index: '04 / ACCREDITATIONS, GOOGLE DEVELOPER PROGRAM & CAREER',
      heading: 'Verified recognition and industrial track record',
      timeline: [
        {
          year: '2025',
          title: 'Meta / Facebook Bug Bounty $2,000 USD Award (Report #122212540058251853)',
          org: 'Meta Platforms Security Team · WhatsApp Security Advisory ($2,000 Bounty)',
          detail:
            'Independently discovered and responsibly disclosed a cross-platform authentication bypass (WhatsApp Chat Lock Bypass via Share Function) across Android 15 and Windows 11 WhatsApp Desktop clients, enabling unauthenticated enumeration and media delivery into PIN/biometric-locked threads. Triaged, patched upstream, and awarded $2,000 by Meta.'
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
          title: 'Independent AI, Full-Stack & Security Engineer (GitHub handle: Mark House / @MrHouse111)',
          org: 'Software Architecture & R&D · Nova Pazova',
          detail:
            'End-to-end engineering of production web and mobile ecosystems (ŠtaKlopati, Serbian Plastics Exchange, Davenetta Ceramics, AI Office Multi-Agent Orchestrator), security research, and development of a multi-domain non-linear AI correlation engine across 2.5M+ data points.'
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
    beyond: {
      index: '05 / GAME THEORY, PSYCHOLOGY & TELEVISION PRODUCTION',
      heading: 'Human-factor dynamics, strategic decision-making, and on-camera experience',
      sub: 'Complex technical systems do not operate in a vacuum: their real-world impact depends on understanding human motivation, multi-step strategic incentives, and media communication.',
      hobbiesLabel: 'INTELLECTUAL DISCIPLINES & HOBBIES',
      hobbiesTitle: 'Psychology, psychotherapy, social engineering, academic Game Theory, and Chess',
      hobbiesP1:
        'Beyond software and industrial engineering, my core personal studies span psychology, psychotherapy, and social engineering: analyzing human motivation, cognitive biases, trust formation, and decision-making under pressure. In cybersecurity, the human layer is frequently where technically rigid defenses fail; in consumer platforms, behavioral psychology governs whether an app becomes a daily habit.',
      hobbiesP2:
        'My primary academic focus within this space is university-level Game Theory (mathematical modeling of conflict and cooperation, Nash equilibria, asymmetric-information games, and incentive design). Chess is a personal hobby through which I study Game Theory principles in practice and observe how multi-step strategic decisions play out in real life, negotiations, market positioning, and multi-agent AI system design.',
      hobbiesTags: [
        'Game Theory (university curriculum focus)',
        'Chess as a hobby for studying Game Theory',
        'Psychology & psychotherapy',
        'Social engineering & human factors'
      ],
      mediaLabel: 'TELEVISION PRODUCTION & ACTING CREDIT (2014)',
      mediaTitle: 'Dušan Balešević ("Baki") on IMDb: TV Series "Rok" (2014), episode "Skuter"',
      mediaP1:
        'Officially credited on IMDb (nm6779602) as an actor for the role of Sirko in the episode "Skuter" of the television series "Rok" (2014), listed alongside the nickname "Baki".',
      mediaP2:
        'Alongside scripted on-location filming, this period also included live television studio work in front of the camera (Info Kanal Nova Pazova), bridging hands-on media production familiarity with engineering and R&D presentation.',
      imdbBtn: 'Official IMDb Profile (nm6779602)',
      imdbUrl: 'https://www.imdb.com/name/nm6779602/',
      videoBtnReady: 'Watch archival video clip (YouTube)',
      videoPendingNote: '2014 archival video clip (YouTube upload in preparation)',
      videoTag: 'ARCHIVAL VIDEO FOOTAGE (2014) / YOUTUBE',
      videoTitle: '2014 Television Production Archival Video - Dušan Balešević ("Baki")',
      videoPlayLabel: 'Play video inline',
      videoDirectLabel: 'Open directly on YouTube',
      galleryHeading: 'Restored archival stills from "Rok" (2014) and television studio production',
      galleryHint: 'Click any frame for full 1280 x 720 HD view',
      closeLabel: 'Close preview',
      stills: [
        {
          src: '/media/rok-2014-skuter-2.jpg',
          tag: 'TV SERIES ROK (2014) / EPISODE SKUTER',
          title: 'Role of Sirko (Dušan Balešević, nickname "Baki")',
          caption: 'Restored production frame from the episode "Skuter" (2014), credited on IMDb profile nm6779602.'
        },
        {
          src: '/media/rok-2014-skuter-1.jpg',
          tag: 'TV SERIES ROK (2014) / ON-SET SCENE',
          title: 'Dialogue scene from episode "Skuter"',
          caption: 'On-location filming of the 2014 TV series "Rok", portraying Sirko (right).'
        },
        {
          src: '/media/rok-2014-studio-2.jpg',
          tag: 'TV STUDIO / INFO KANAL NOVA PAZOVA',
          title: 'On-camera television studio presentation',
          caption: 'Archival broadcast frame from Info Kanal Nova Pazova studio (right).'
        },
        {
          src: '/media/rok-2014-studio-1.jpg',
          tag: 'TV STUDIO / INFO KANAL NOVA PAZOVA',
          title: 'Studio talk-format production',
          caption: 'Multi-camera studio hosting and discussion at Info Kanal Nova Pazova.'
        }
      ]
    },
    contact: {
      index: '06 / DIRECT CONTACT',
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
  const [lang, setLang] = useState('en');
  const [langCue, setLangCue] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeStillIdx, setActiveStillIdx] = useState(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const lightboxRef = useRef(null);
  const t = DATA[lang];

  useEffect(() => {
    const timer = setTimeout(() => {
      setLangCue(false);
    }, 11000);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleLang = () => {
    setLang((p) => (p === 'en' ? 'sr' : 'en'));
    setLangCue(false);
  };

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return undefined;
    // Progressive enhancement light-dismiss fallback for browsers without native dialog closedBy (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
    return undefined;
  }, []);

  const openStillModal = (idx) => {
    setActiveStillIdx(idx);
    if (lightboxRef.current && !lightboxRef.current.open) {
      lightboxRef.current.showModal();
    }
  };

  const activeStill = activeStillIdx !== null ? t.beyond.stills[activeStillIdx] : null;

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
          <div className="mx-auto flex min-h-[64px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
            <a href="#top" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
              <span className="text-sm font-bold tracking-tight text-white">
                DUŠAN BALEŠEVIĆ
              </span>
              <span className="hidden xl:inline text-slate-600">/</span>
              <span className="hidden xl:inline font-mono text-xs text-slate-400">
                AI &amp; Security
              </span>
            </a>

            <div className="hidden lg:flex items-center justify-end gap-6 xl:gap-8">
              <nav aria-label="Primary" className="flex items-center gap-4 xl:gap-6 text-[13px] font-medium text-slate-300">
                <a href="#rd" className="whitespace-nowrap py-1 hover:text-white transition-colors">{t.nav.research}</a>
                <a href="#stack" className="whitespace-nowrap py-1 hover:text-white transition-colors">{t.nav.stack}</a>
                <a href="#projects" className="whitespace-nowrap py-1 hover:text-white transition-colors">{t.nav.projects}</a>
                <a href="#track" className="whitespace-nowrap py-1 hover:text-white transition-colors">{t.nav.track}</a>
                <a href="#beyond" className="whitespace-nowrap py-1 hover:text-white transition-colors">{t.nav.beyond}</a>
                <a href="#contact" className="whitespace-nowrap py-1 hover:text-white transition-colors">{t.nav.contact}</a>
              </nav>

              <span className="h-4 w-px bg-line shrink-0" aria-hidden="true" />

              <div className="flex shrink-0 items-center gap-3.5">
                <div className="relative">
                  <button
                    type="button"
                    onClick={handleToggleLang}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-md border px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
                      langCue
                        ? 'lang-flash-active border-sky-400 font-semibold text-white'
                        : 'border-line bg-panel text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {lang === 'en' ? 'EN | SR' : 'SR | EN'}
                  </button>
                  {langCue ? (
                    <div className="lang-callout-bounce absolute right-0 top-full mt-3 z-50 w-max max-w-[calc(100vw-2rem)]">
                      <div className="relative rounded-md border border-sky-400 bg-[#0D1626] px-3 py-2 shadow-xl shadow-sky-950/60">
                        <span className="absolute -top-1.5 right-6 h-2.5 w-2.5 rotate-45 border-l border-t border-sky-400 bg-[#0D1626]" />
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={handleToggleLang}
                            className="text-left font-mono text-[11px] font-semibold text-sky-300 hover:text-white transition cursor-pointer"
                          >
                            SR / EN · Prebaci na srpski jezik
                          </button>
                          <button
                            type="button"
                            onClick={() => setLangCue(false)}
                            aria-label="Close language hint"
                            className="p-0.5 text-slate-400 hover:text-white cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-slate-200 transition"
                >
                  {t.hero.ctaContact}
                </a>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
              <div className="relative">
                <button
                  type="button"
                  onClick={handleToggleLang}
                  className={`inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-md border px-2.5 py-1.5 font-mono text-xs transition ${
                    langCue
                      ? 'lang-flash-active border-sky-400 font-semibold text-white'
                      : 'border-line bg-panel text-slate-300'
                  }`}
                >
                  {lang === 'en' ? 'EN | SR' : 'SR | EN'}
                </button>
                {langCue ? (
                  <div className="lang-callout-bounce absolute right-0 top-full mt-2.5 z-50 w-max max-w-[calc(100vw-2rem)]">
                    <div className="relative rounded-md border border-sky-400 bg-[#0D1626] px-3 py-2 shadow-xl shadow-sky-950/70">
                      <span className="absolute -top-1.5 right-6 h-2.5 w-2.5 rotate-45 border-l border-t border-sky-400 bg-[#0D1626]" />
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleToggleLang}
                          className="text-left font-mono text-[11px] font-semibold text-sky-300"
                        >
                          Prebaci na Srpski (SR | EN)
                        </button>
                        <button
                          type="button"
                          onClick={() => setLangCue(false)}
                          aria-label="Close language hint"
                          className="p-1 text-slate-400"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-md border border-line bg-panel text-slate-200 hover:text-white"
                aria-label="Menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileOpen ? (
            <nav aria-label="Mobile" className="border-t border-line bg-panel px-4 py-3 space-y-1 lg:hidden">
              <a href="#rd" onClick={() => setMobileOpen(false)} className="flex min-h-[42px] items-center text-sm text-slate-200">{t.nav.research}</a>
              <a href="#stack" onClick={() => setMobileOpen(false)} className="flex min-h-[42px] items-center text-sm text-slate-200">{t.nav.stack}</a>
              <a href="#projects" onClick={() => setMobileOpen(false)} className="flex min-h-[42px] items-center text-sm text-slate-200">{t.nav.projects}</a>
              <a href="#track" onClick={() => setMobileOpen(false)} className="flex min-h-[42px] items-center text-sm text-slate-200">{t.nav.track}</a>
              <a href="#beyond" onClick={() => setMobileOpen(false)} className="flex min-h-[42px] items-center text-sm text-slate-200">{t.nav.beyond}</a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="flex min-h-[42px] items-center text-sm font-semibold text-sky-400">{t.nav.contact}</a>
            </nav>
          ) : null}
        </header>

        {/* HERO SECTION */}
        <section id="top" className="mx-auto max-w-6xl px-4 pt-9 pb-14 sm:px-6 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 lg:pt-2">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  <span>{t.hero.status}</span>
                </span>
                <span className="hidden sm:inline text-slate-600">/</span>
                <span className="font-mono">{t.hero.location}</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] leading-[1.12]">
                {t.hero.name}
              </h1>

              <p className="mt-2 font-mono text-xs text-slate-400 break-words">
                {t.hero.handleNote}
              </p>

              <p className="mt-4 text-base font-medium text-sky-400 sm:text-xl leading-snug max-w-2xl">
                {t.hero.title}
              </p>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-6 sm:leading-7 text-slate-300 max-w-2xl">
                {t.hero.lead}
              </p>

              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-200 transition"
                >
                  {t.hero.ctaContact}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-line bg-panel px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:text-white transition"
                >
                  {t.hero.ctaProjects}
                </a>
                <a
                  href="https://github.com/MrHouse111/whatsapp-chat-lock-auth-bypass"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-md border border-sky-400/40 bg-panel px-3.5 py-2.5 text-xs sm:text-sm font-medium text-sky-400 hover:border-sky-400 hover:text-sky-300 transition whitespace-nowrap"
                >
                  {t.hero.ctaBounty} <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href="https://github.com/MrHouse111"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-line px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition whitespace-nowrap"
                >
                  GitHub (@MrHouse111) <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mrhouse111/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-line px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition whitespace-nowrap"
                >
                  LinkedIn <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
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
        <section id="rd" className="border-t border-line bg-[#0C0F15] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-sky-400">{t.rd.index}</p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl leading-snug">
                  {t.rd.heading}
                </h2>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {t.rd.intro1}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {t.rd.intro2}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {t.rd.intro3}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-5">
                {t.rd.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-line bg-panel p-5 sm:p-7"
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
                    <p className="mt-4 border-l-2 border-sky-400/60 pl-3 font-mono text-xs text-slate-400 leading-relaxed [overflow-wrap:anywhere]">
                      {item.spec}
                    </p>
                    {item.repoUrl ? (
                      <div className="mt-4 pt-2">
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-400 hover:text-sky-300 transition"
                        >
                          <span>{item.repoLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: TEHNIČKE OBLASTI I INŽENJERSKA ARHITEKTURA (4 Domenske Matrice) */}
        <section id="stack" className="border-t border-line bg-graphite py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs text-sky-400">{t.stack.index}</p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.stack.heading}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400 sm:text-[15px]">
              {t.stack.sub}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {t.stack.domains.map((dom, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-line bg-panel p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold text-sky-400">{dom.code}</p>
                    <h3 className="mt-2 text-lg font-bold text-white">{dom.title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-slate-300">{dom.summary}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {dom.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded border border-line bg-graphite px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 03: PRODUKCIONI SISTEMI I JAVNI GITHUB REPOZITORIJUMI */}
        <section id="projects" className="border-t border-line bg-[#0C0F15] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs text-sky-400">{t.systems.index}</p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.systems.heading}
            </h2>

            {/* Glavni projekat: ŠtaKlopati */}
            <div className="mt-8 sm:mt-10 rounded-lg border border-line bg-panel p-5 sm:p-9">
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

            {/* Tabelarni inženjerski pregled 6 pojedinačnih javnih GitHub repozitorijuma */}
            <div className="mt-14">
              <h3 className="text-lg font-bold text-white">
                {t.systems.tableHeading}
              </h3>
              <p className="mt-1 text-sm text-slate-400 mb-6">
                {t.systems.tableSub}
              </p>
              <div className="divide-y divide-line border-y border-line">
                {t.systems.otherProjects.map((p, i) => (
                  <div
                    key={i}
                    className="py-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start"
                  >
                    <div className="lg:col-span-4 min-w-0">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-start gap-1.5 text-base font-bold text-white hover:text-sky-400 transition"
                      >
                        <span>{p.name}</span>
                        <ArrowUpRight className="h-4 w-4 mt-1 text-sky-400 flex-shrink-0" />
                      </a>
                      <p className="font-mono text-xs text-sky-400/90 mt-1 [overflow-wrap:anywhere]">{p.repoSlug}</p>
                      <p className="font-mono text-[11px] text-slate-400 mt-0.5">{p.domain}</p>
                      {p.partnerUrl ? (
                        <a
                          href={p.partnerUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-sky-400 hover:text-sky-300 transition [overflow-wrap:anywhere]"
                        >
                          <span>{p.partnerLabel}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0" />
                        </a>
                      ) : null}
                    </div>
                    <div className="lg:col-span-5 min-w-0">
                      <p className="text-sm leading-6 text-slate-300 break-words">{p.desc}</p>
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

        {/* SECTION 04: BIOGRAFIJA, AKREDITACIJE I GOOGLE BUILDERS HUB BEDŽEVI */}
        <section id="track" className="border-t border-line bg-graphite py-14 sm:py-20">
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

        {/* SECTION 05: TEORIJA IGARA, PSIHOLOGIJA, ŠAH I VERIFIKOVAN IMDB / TV PORTFOLIO */}
        <section id="beyond" className="border-t border-line bg-[#0C0F15] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs text-sky-400">{t.beyond.index}</p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.beyond.heading}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400 sm:text-[15px]">
              {t.beyond.sub}
            </p>

            {/* Dva stuba: 1) Psihologija, Socijalni inženjering, Teorija igara i Šah | 2) IMDb & TV Produkcija */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6 rounded-lg border border-line bg-panel p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold text-sky-400">
                    {t.beyond.hobbiesLabel}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                    {t.beyond.hobbiesTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {t.beyond.hobbiesP1}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {t.beyond.hobbiesP2}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {t.beyond.hobbiesTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded border border-line bg-graphite px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-lg border border-line bg-panel p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-semibold text-sky-400">
                      {t.beyond.mediaLabel}
                    </p>
                    <span className="rounded border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                      IMDb nm6779602
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                    {t.beyond.mediaTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {t.beyond.mediaP1}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {t.beyond.mediaP2}
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={t.beyond.imdbUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 transition"
                  >
                    {t.beyond.imdbBtn}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {YOUTUBE_ARCHIVE_URL ? (
                    <a
                      href={YOUTUBE_ARCHIVE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/40 bg-graphite px-4 py-2 text-xs font-semibold text-sky-400 hover:border-sky-400 hover:text-sky-300 transition"
                    >
                      {t.beyond.videoBtnReady}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-md border border-line bg-graphite px-3.5 py-2 font-mono text-[11px] text-slate-400">
                      {t.beyond.videoPendingNote}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Kompaktna traka: mali video isečak (levo) + 4 minijaturna arhivska kadra (desno) */}
            <div className="mt-7 rounded-lg border border-line bg-panel p-4 sm:p-5">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline mb-4">
                <h3 className="text-sm font-bold text-white">
                  {t.beyond.galleryHeading}
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  {t.beyond.galleryHint}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                {YOUTUBE_VIDEO_ID ? (
                  <div className="lg:col-span-4 w-full max-w-sm mx-auto lg:mx-0">
                    <div className="overflow-hidden rounded-md border border-line bg-black">
                      <div className="relative aspect-video w-full bg-black">
                        {videoPlaying ? (
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                            title={t.beyond.videoTitle}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="h-full w-full border-0"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setVideoPlaying(true)}
                            aria-label={t.beyond.videoPlayLabel}
                            className="group relative flex h-full w-full items-center justify-center overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-sky-400 cursor-pointer"
                          >
                            <img
                              src="/media/rok-2014-skuter-2.jpg"
                              alt={t.beyond.videoTitle}
                              width={1280}
                              height={720}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-90"
                            />
                            <div className="absolute inset-0 bg-black/35" />
                            <div className="absolute inline-flex items-center gap-2 rounded border border-sky-400/60 bg-[#0A0C10]/90 px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition group-hover:border-sky-400">
                              <span className="flex h-6 w-6 items-center justify-center rounded bg-sky-400 text-slate-950">
                                <Play className="h-3 w-3 fill-current ml-0.5" />
                              </span>
                              <span>{t.beyond.videoPlayLabel}</span>
                            </div>
                          </button>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-line bg-[#0D1016] px-3 py-2">
                        <span className="font-mono text-[10px] text-slate-400 truncate">
                          {t.beyond.videoTag}
                        </span>
                        <a
                          href={YOUTUBE_ARCHIVE_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-sky-400 hover:text-sky-300 flex-shrink-0"
                        >
                          YouTube
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className={YOUTUBE_VIDEO_ID ? 'lg:col-span-8' : 'lg:col-span-12'}>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {t.beyond.stills.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => openStillModal(idx)}
                        className="group text-left overflow-hidden rounded-md border border-line bg-graphite hover:border-sky-400/50 transition focus:outline-none focus:ring-2 focus:ring-sky-400 cursor-pointer"
                      >
                        <div className="overflow-hidden bg-black">
                          <img
                            src={item.src}
                            alt={item.title}
                            width={1280}
                            height={720}
                            loading="lazy"
                            decoding="async"
                            className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="border-t border-line px-2.5 py-2">
                          <p className="font-mono text-[10px] text-sky-400 leading-tight">{item.tag}</p>
                          <p className="mt-1 text-[11px] font-medium text-slate-200 leading-snug">{item.title}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nativni HTML <dialog> za uveličan prikaz arhivskog kadra (1280x720) */}
        <dialog
          ref={lightboxRef}
          {...{ closedby: 'any' }}
          aria-labelledby="media-lightbox-title"
          onClose={() => setActiveStillIdx(null)}
          className="m-auto w-[94vw] max-w-4xl rounded-lg border border-line bg-panel p-0 text-slate-200 shadow-2xl"
        >
          {activeStill ? (
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-line bg-[#0D1016] px-4 py-3 sm:px-5">
                <div>
                  <p className="font-mono text-[11px] text-sky-400">{activeStill.tag}</p>
                  <h1 id="media-lightbox-title" className="text-sm font-bold text-white sm:text-base">
                    {activeStill.title}
                  </h1>
                </div>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    className="inline-flex items-center gap-1.5 rounded border border-line bg-graphite px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-slate-500 hover:text-white transition cursor-pointer"
                  >
                    <span>{t.beyond.closeLabel}</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
              <div className="bg-black">
                <img
                  src={activeStill.src}
                  alt={activeStill.title}
                  width={1280}
                  height={720}
                  decoding="async"
                  className="aspect-video w-full h-auto object-contain"
                />
              </div>
              <div className="border-t border-line bg-[#0D1016] px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-300">{activeStill.caption}</p>
                <a
                  href={t.beyond.imdbUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs font-semibold text-amber-300 hover:text-amber-200 transition"
                >
                  IMDb nm6779602 ↗
                </a>
              </div>
            </div>
          ) : null}
        </dialog>

        {/* SECTION 06: DIREKTAN KONTAKT */}
        <footer id="contact" className="border-t border-line bg-graphite py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-lg border border-line bg-panel p-5 sm:p-10">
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

                <div className="lg:col-span-5 space-y-3 min-w-0">
                  <a
                    href="mailto:dusanbalesevic7@gmail.com"
                    className="flex min-h-[54px] items-center justify-between gap-3 rounded-md border border-line bg-graphite px-4 py-3.5 hover:border-sky-400/60 transition"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-400">{t.contact.emailLabel}</p>
                      <p className="font-mono text-xs sm:text-sm font-semibold text-white [overflow-wrap:anywhere]">dusanbalesevic7@gmail.com</p>
                    </div>
                    <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  </a>

                  <a
                    href="tel:+381654002972"
                    className="flex min-h-[54px] items-center justify-between gap-3 rounded-md border border-line bg-graphite px-4 py-3.5 hover:border-sky-400/60 transition"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-400">{t.contact.phoneLabel}</p>
                      <p className="font-mono text-xs sm:text-sm font-semibold text-white">+381 65 400 2972 (065/400-2972)</p>
                    </div>
                    <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
                <div>
                  <span className="text-slate-300 font-medium">{t.contact.locationLabel}:</span>{' '}
                  <span>{t.contact.locationVal}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono">
                  <a
                    href="https://github.com/MrHouse111"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white transition"
                  >
                    GitHub (@MrHouse111) ↗
                  </a>
                  <a
                    href="https://github.com/MrHouse111/whatsapp-chat-lock-auth-bypass"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white transition"
                  >
                    Meta Advisory #122212540058251853 ↗
                  </a>
                  <a
                    href="https://www.imdb.com/name/nm6779602/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white transition"
                  >
                    IMDb (nm6779602) ↗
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
