(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 0. Full EN / IT Localization + RPG Skills Data (100% Verified Facts) ----------
  const TRANSLATIONS = {
    en: {
      "meta.description": "Felice Colucci, Computer Engineering student at Federico II and Apple Developer Academy learner in Naples building playful native apps.",
      "aria.nav": "Primary",
      "aria.lang": "Language selector",
      "aria.lisseTabs": "Lisse cursor material",
      "aria.lisseShapes": "Lisse cursor state",
      "intro.hint": "Click or tap to break the seal",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.story": "Story",
      "nav.contact": "Contact",
      "nav.menu": "MENU",
      "nav.commandSelect": "COMMAND SELECT",
      "hero.nameplate": "NAPLES · FEDERICO II · APPLE DEVELOPER ACADEMY",
      "hero.subtitle": "Playful software built in Naples.",
      "hero.copy": "I'm Felice Colucci, a Computer Engineering student at Federico II and Apple Developer Academy learner crafting tactile apps inspired by great games.",
      "hero.cta": "Explore my projects",
      "hero.contactCta": "Send a calling card",
      "projects.headingRest": "ROJECTS",
      "projects.tag": "MISSION LOG · SHIPPED APPS",
      "projects.intro": "Native Swift software built with care for macOS and iOS. Inspect each app's craft, materials, and mechanics below.",
      "lisse.idleSpec": "0% CPU IDLE",
      "lisse.mat.glass": "Glass",
      "lisse.mat.metal": "Metal",
      "lisse.mat.clay": "Clay",
      "lisse.shape.pointer": "Pointer",
      "lisse.shape.hand": "Hand",
      "lisse.shape.text": "Text",
      "lisse.shape.resize": "Resize",
      "lisse.specSigned": "Notarized DMG",
      "lisse.meta": "macOS 26+ · Open source · v1.0.1",
      "lisse.desc": "An elastic, Liquid Glass cursor for macOS written natively in Swift. Ninety-six aligned contour vertices melt smoothly between pointer, hand, text, and window resize states, pausing automatically at 0% CPU when still.",
      "lisse.cta": "Download for macOS",
      "lisse.source": "View source on GitHub",
      "snowball.meta": "iOS · App Store",
      "snowball.desc": "A minimalist physics puzzle built around your iPhone's gyroscope and microphone. Roll, grow, melt, jump, and blow your way across handcrafted snowy courses.",
      "snowball.specFree": "12 Free Levels",
      "snowball.c1": "TILT GRAVITY",
      "snowball.c2": "GROW & SMASH",
      "snowball.c3": "MIC BREEZE",
      "snowball.cta": "Download on the App Store",
      "snowball.more": "Learn more",
      "snowball.support": "Support",
      "skills.headingRest": "KILLS & EQUIP",
      "skills.tag": "RPG LOADOUT · VERIFIED TOOLKIT",
      "skills.cat.apple": "Apple & Native",
      "skills.cat.web": "Web & Core",
      "skills.cat.qa": "Game QA & Tools",
      "skills.cat.languages": "Languages",
      "skills.hint": "SELECT A SKILL TO INSPECT",
      "story.code": "DOSSIER · FILE 01",
      "story.headingRest": "EYOND THE CODE",
      "story.stat1k": "BASE",
      "story.stat1v": "Naples, IT",
      "story.stat2k": "DEGREE",
      "story.stat2v": "Computer Eng. @ Federico II",
      "story.stat3k": "ACADEMY",
      "story.stat4k": "DIPLOMA",
      "story.intro": "Good software borrows its energy from everything outside the IDE: the worlds you explore, the stories that linger, and the places that push you out of your comfort zone.",
      "story.c1.badge": "2025 – PRESENT",
      "story.c1.meta": "Naples · Federico II & Apple Developer Academy",
      "story.c1.title": "Two classrooms, one obsession",
      "story.c1.body": "I study Computer Engineering at Università degli Studi di Napoli Federico II while training at the Apple Developer Academy. One gives me the systems thinking behind low-level performance; the other pushes me to ship native Swift apps with care.",
      "story.c2.badge": "GAME CRAFT",
      "story.c2.meta": "Zelda · Bloodborne · Persona · The Last of Us Part II",
      "story.c2.title": "Discovery, feel, and coherence",
      "story.c2.body": "Video games shape how I think about interaction. I love the quiet thrill of exploration in Zelda, Bloodborne, and soulslikes, the tight ludonarrative coherence of The Last of Us Part II, and how Persona turns even a menu transition into a bold visual statement.",
      "story.c3.badge": "VISUAL DIET",
      "story.c3.meta": "Vinland Saga · JoJo · Attack on Titan · Evangelion",
      "story.c3.title": "Stories that stay with you",
      "story.c3.body": "Outside games, anime and manga are a huge part of my visual and narrative diet. I gravitate toward works with unmistakable identity and emotional weight: from the slow redemption of Vinland Saga and the psychological tension of Evangelion and Attack on Titan to the fearless style of JoJo.",
      "story.c4.badge": "2023 – 2025",
      "story.c4.meta": "Cape Town · Salamanca · Lisbon",
      "story.c4.title": "A year in South Africa",
      "story.c4.body": "In 2023 an Intercultura scholarship took me to Cape Town for a full exchange year, followed by study and work stints in Spain and Portugal. Living far from home taught me to adapt fast, stay curious, and look at familiar problems from a different angle.",
      "contact.kicker": "CALLING CARD · TAKE ACTION",
      "contact.firstLetter": "L",
      "contact.headingRest": "ET'S MAKE SOMETHING WORTH PLAYING WITH.",
      "contact.copy": "Always happy to talk about Swift, macOS and iOS engineering, internships, or your favorite soulslike boss.",
      "contact.copyBtn": "Copy felicolux@gmail.com",
      "contact.copied": "Copied felicolux@gmail.com",
      "contact.mail": "Open mail app",
      "footer.copy": "© 2027 Felice Colucci · Naples, Italy",
      "footer.top": "Back to top ↑"
    },
    it: {
      "meta.description": "Felice Colucci, studente di Ingegneria Informatica alla Federico II e learner all'Apple Developer Academy di Napoli. Sviluppo app native per macOS e iOS.",
      "aria.nav": "Navigazione principale",
      "aria.lang": "Selettore lingua",
      "aria.lisseTabs": "Materiale del cursore Lisse",
      "aria.lisseShapes": "Stato del cursore Lisse",
      "intro.hint": "Clicca o tocca per rompere il sigillo",
      "nav.projects": "Progetti",
      "nav.skills": "Skills",
      "nav.story": "Chi sono",
      "nav.contact": "Contatti",
      "nav.menu": "MENU",
      "nav.commandSelect": "SELEZIONE COMANDO",
      "hero.nameplate": "NAPOLI · FEDERICO II · APPLE DEVELOPER ACADEMY",
      "hero.subtitle": "App e codice nati a Napoli.",
      "hero.copy": "Sono Felice Colucci: studio Ingegneria Informatica alla Federico II, sono learner all'Apple Developer Academy e sviluppo app native ispirate ai videogiochi.",
      "hero.cta": "Scopri i progetti",
      "hero.contactCta": "Invia una Calling Card",
      "projects.headingRest": "ROGETTI",
      "projects.tag": "MISSIONI · APP PUBBLICATE",
      "projects.intro": "App native in Swift curate nei dettagli per macOS e iOS. Esplora materiali, interfacce e meccaniche qui sotto.",
      "lisse.idleSpec": "0% CPU DA FERMO",
      "lisse.mat.glass": "Vetro",
      "lisse.mat.metal": "Metallo",
      "lisse.mat.clay": "Argilla",
      "lisse.shape.pointer": "Freccia",
      "lisse.shape.hand": "Mano",
      "lisse.shape.text": "Testo",
      "lisse.shape.resize": "Ridim.",
      "lisse.specSigned": "DMG Notarizzato",
      "lisse.meta": "macOS 26+ · Open source · v1.0.1",
      "lisse.desc": "Un cursore elastico in stile Liquid Glass per macOS, sviluppato in Swift nativo. Le forme si trasformano con fluidità tra puntatore, mano, selezione testo e ridimensionamento, azzerando il consumo di CPU quando il cursore è fermo.",
      "lisse.cta": "Scarica per macOS",
      "lisse.source": "Codice su GitHub",
      "snowball.meta": "iOS · App Store",
      "snowball.desc": "Un puzzle game minimalista basato sulla fisica, che sfrutta giroscopio e microfono dell'iPhone. Rotola, cresci, sciogliti, salta e soffia per superare livelli innevati disegnati uno a uno.",
      "snowball.specFree": "12 Livelli Gratis",
      "snowball.c1": "GRAVITÀ TILT",
      "snowball.c2": "CRESCI & ROMPI",
      "snowball.c3": "SOFFIO MIC",
      "snowball.cta": "Scarica su App Store",
      "snowball.more": "Scopri di più",
      "snowball.support": "Supporto",
      "skills.headingRest": "KILLS & EQUIP",
      "skills.tag": "MENU RPG · STRUMENTI REALI",
      "skills.cat.apple": "Apple & Nativo",
      "skills.cat.web": "Web & Basi",
      "skills.cat.qa": "Game QA & Tool",
      "skills.cat.languages": "Lingue",
      "skills.hint": "SELEZIONA UNA SKILL PER I DETTAGLI",
      "story.code": "DOSSIER · FILE 01",
      "story.headingRest": "LTRE IL CODICE",
      "story.stat1k": "BASE",
      "story.stat1v": "Napoli, IT",
      "story.stat2k": "LAUREA",
      "story.stat2v": "Ing. Informatica @ Federico II",
      "story.stat3k": "ACADEMY",
      "story.stat4k": "DIPLOMA",
      "story.intro": "Dietro un buon software c'è molto di ciò che vivi fuori dall'editor: i mondi che esplori, le storie che ti segnano e i posti che ti cambiano lo sguardo.",
      "story.c1.badge": "2025 – OGGI",
      "story.c1.meta": "Napoli · Federico II e Apple Developer Academy",
      "story.c1.title": "Due aule, la stessa passione",
      "story.c1.body": "Studio Ingegneria Informatica alla Federico II di Napoli e frequento l'Apple Developer Academy. L'università mi dà basi solide su sistemi e prestazioni; l'Academy mi spinge a curare il design e pubblicare app native in Swift.",
      "story.c2.badge": "GAME CRAFT",
      "story.c2.meta": "Zelda · Bloodborne · Persona · The Last of Us Part II",
      "story.c2.title": "Scoperta, game feel e coerenza",
      "story.c2.body": "I videogiochi influenzano tantissimo il mio modo di progettare le interfacce. Amo il senso di esplorazione e scoperta di Zelda, Bloodborne e dei soulslike, la forte coerenza ludo-narrativa di The Last of Us Part II e come Persona riesca a rendere memorabile perfino un semplice menu.",
      "story.c3.badge": "IMMAGINARIO",
      "story.c3.meta": "Vinland Saga · JoJo · Attack on Titan · Evangelion",
      "story.c3.title": "Storie che lasciano il segno",
      "story.c3.body": "Oltre ai videogiochi, seguo molto anime e manga. Mi colpiscono le opere con un'identità visiva fortissima e storie che non hanno paura di osare: dal percorso di Vinland Saga all'intensità di Evangelion e Attack on Titan, fino allo stile inconfondibile di JoJo.",
      "story.c4.badge": "2023 – 2025",
      "story.c4.meta": "Città del Capo · Salamanca · Lisbona",
      "story.c4.title": "Un anno in Sudafrica",
      "story.c4.body": "Nel 2023 una borsa di studio Intercultura mi ha portato a Città del Capo per un anno scolastico all'estero, a cui si sono aggiunte esperienze di studio e lavoro in Spagna e Portogallo. Vivere lontano da casa mi ha insegnato ad adattarmi in fretta e a guardare le cose da punti di vista diversi.",
      "contact.kicker": "CALLING CARD · CONTATTI",
      "contact.firstLetter": "C",
      "contact.headingRest": "OSTRUIAMO QUALCOSA CHE VALGA LA PENA PROVARE.",
      "contact.copy": "Scrivimi pure se ti va di parlare di Swift, sviluppo macOS e iOS, uno stage o del tuo boss preferito nei soulslike.",
      "contact.copyBtn": "Copia felicolux@gmail.com",
      "contact.copied": "Email copiata",
      "contact.mail": "Invia una mail",
      "footer.copy": "© 2027 Felice Colucci · Napoli, Italia",
      "footer.top": "Torna su ↑"
    }
  };

  // Verified RPG Skills Data (strictly grounded in CV + shipped projects)
  const SKILLS_DATA = {
    apple: {
      title: { en: "APPLE & NATIVE", it: "APPLE & NATIVO" },
      items: [
        {
          name: "Swift",
          rank: { en: "MAIN", it: "MAIN" },
          sub: { en: "macOS & iOS", it: "macOS & iOS" },
          note: {
            en: "Primary language used to build and ship Lisse (macOS) and Snowball: Tilt Puzzle (iOS).",
            it: "Linguaggio principale con cui ho sviluppato e pubblicato Lisse (macOS) e Snowball: Tilt Puzzle (iOS)."
          }
        },
        {
          name: "SwiftUI",
          rank: { en: "CORE", it: "CORE" },
          sub: { en: "Native UI & Controls", it: "UI Nativa" },
          note: {
            en: "Used for clean, tactile settings interfaces and responsive native Apple experiences.",
            it: "Usato per interfacce pulite, reattive e coerenti con le linee guida native Apple."
          }
        },
        {
          name: "AppKit & QuartzCore",
          rank: { en: "SYSTEM", it: "SISTEMA" },
          sub: { en: "120Hz Overlays", it: "Overlay 120Hz" },
          note: {
            en: "Powers Lisse's low-level macOS window overlay, spring physics loop, and 0% idle CPU sleep.",
            it: "Cuore di Lisse su macOS: overlay di sistema, fisica a molla a 120Hz e 0% di CPU da fermo."
          }
        },
        {
          name: "Sensors & Game Feel",
          rank: { en: "iOS", it: "iOS" },
          sub: { en: "Gyroscope & Mic", it: "Giroscopio & Mic" },
          note: {
            en: "Explored in Snowball: Tilt Puzzle using iPhone motion sensors and microphone input for physical puzzles.",
            it: "Esplorato in Snowball: Tilt Puzzle usando giroscopio e microfono dell'iPhone per puzzle fisici."
          }
        }
      ]
    },
    web: {
      title: { en: "WEB & CORE", it: "WEB & BASI" },
      items: [
        {
          name: "HTML & CSS",
          rank: { en: "CORE", it: "CORE" },
          sub: { en: "Layout & Motion", it: "Layout & Stile" },
          note: {
            en: "Web fundamentals applied to personal sites, GitHub Pages, and expressive CSS interfaces.",
            it: "Fondamenti web applicati a siti personali, GitHub Pages e interfacce ad alto impatto visivo."
          }
        },
        {
          name: "JavaScript & Canvas",
          rank: { en: "UI", it: "UI" },
          sub: { en: "Interactive 2D", it: "2D Interattivo" },
          note: {
            en: "Drives interactive browser playgrounds, spring simulations, and lightweight scroll choreography.",
            it: "Alimentano i playground interattivi del sito, le simulazioni fisiche e le animazioni allo scroll."
          }
        },
        {
          name: "Git & GitHub",
          rank: { en: "DAILY", it: "OGNI GIORNO" },
          sub: { en: "Releases & Pages", it: "Release & Pages" },
          note: {
            en: "Version control, open-source releases, signed macOS distribution, and static GitHub Pages deploys.",
            it: "Versioning, release open source, distribuzione macOS firmata e deploy su GitHub Pages."
          }
        },
        {
          name: "Cisco IT Essentials",
          rank: { en: "CERT", it: "CERT" },
          sub: { en: "Hardware & ICT", it: "Hardware & ICT" },
          note: {
            en: "Certified ICT foundation earned alongside Computer Engineering coursework at Federico II.",
            it: "Certificazione IT Essentials conseguita prima del percorso in Ingegneria Informatica alla Federico II."
          }
        }
      ]
    },
    qa: {
      title: { en: "GAME QA & TOOLS", it: "GAME QA & TOOL" },
      items: [
        {
          name: "JIRA",
          rank: { en: "QA", it: "QA" },
          sub: { en: "Bug Tracking", it: "Bug Tracking" },
          note: {
            en: "Self-taught practice writing structured bug reports focused on gameplay consistency, UI glitches, and localization.",
            it: "Pratica nella stesura di bug report strutturati su coerenza di gameplay, glitch UI ed errori di localizzazione."
          }
        },
        {
          name: "TestRail",
          rank: { en: "BASIC", it: "BASE" },
          sub: { en: "Test Cases", it: "Test Case" },
          note: {
            en: "Applied in personal QA practice projects to organize repeatable gameplay and interface test cases.",
            it: "Usato in progetti personali di QA per organizzare test case replicabili su interfacce e giochi."
          }
        },
        {
          name: "Canva & Prezi",
          rank: { en: "VISUAL", it: "VISUAL" },
          sub: { en: "Presentations", it: "Presentazioni" },
          note: {
            en: "Used for visual storytelling, public speaking decks, and school/international summit presentations.",
            it: "Usati per storytelling visivo, presentazioni in pubblico e progetti come NextGenAI."
          }
        },
        {
          name: "Camtasia",
          rank: { en: "VIDEO", it: "VIDEO" },
          sub: { en: "Video Editing", it: "Montaggio" },
          note: {
            en: "Video editing experience used for storytelling projects and app/presentation media.",
            it: "Esperienza di montaggio video maturata su progetti narrativi e presentazioni."
          }
        }
      ]
    },
    languages: {
      title: { en: "LANGUAGES", it: "LINGUE" },
      items: [
        {
          name: "Italian",
          rank: { en: "NATIVE", it: "MADRELINGUA" },
          sub: { en: "Mother tongue", it: "Lingua madre" },
          note: {
            en: "Born and based in Naples, Italy.",
            it: "Nato e cresciuto a Napoli."
          }
        },
        {
          name: "English",
          rank: { en: "C1 / C2", it: "C1 / C2" },
          sub: { en: "Reading C2 · Writing C1", it: "Lettura C2 · Scrittura C1" },
          note: {
            en: "Honed through a full exchange year in Cape Town, South Africa, and daily work at the Apple Developer Academy.",
            it: "Affinato con un intero anno scolastico a Città del Capo in Sudafrica e nel lavoro quotidiano in Academy."
          }
        },
        {
          name: "Spanish",
          rank: { en: "B1 / B2", it: "B1 / B2" },
          sub: { en: "Independent", it: "Intermedio" },
          note: {
            en: "Strengthened during a 3-week study stay at Enforex in Salamanca, Spain.",
            it: "Potenziato durante un soggiorno studio di 3 settimane presso Enforex a Salamanca, in Spagna."
          }
        },
        {
          name: "Japanese",
          rank: { en: "A1", it: "A1" },
          sub: { en: "Beginner", it: "Base" },
          note: {
            en: "Basic foundations sparked by a long-time passion for Japanese games, anime, and manga.",
            it: "Prime basi nate dalla passione per videogiochi, anime e manga giapponesi."
          }
        }
      ]
    }
  };

  let currentLang = "en";
  let activeSkillCategory = "apple";
  let activeSkillIndex = 0;
  let updateLisseReadout = null;

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || "";
  }

  // ---------- 0.5 Calling Card Intro (Dagger Strike + Slash Reveal) ----------
  const ccIntro = document.getElementById("callingCardIntro");
  const ccStageBtn = document.getElementById("ccStageBtn");
  const ccDaggerWrap = document.getElementById("ccDaggerWrap");
  const replayIntroBtn = document.getElementById("replayIntroBtn");
  let introDismissed = false;

  function dismissIntroImmediately() {
    introDismissed = true;
    document.body.classList.remove("intro-locked");
    if (ccIntro) ccIntro.classList.add("is-gone");
  }

  function triggerCallingCardStrike() {
    if (!ccIntro || introDismissed) return;
    introDismissed = true;
    ccIntro.classList.add("is-piercing");

    setTimeout(() => {
      triggerSlashWipe();
    }, 220);

    setTimeout(() => {
      ccIntro.classList.add("is-gone");
      ccIntro.classList.remove("is-piercing");
      document.body.classList.remove("intro-locked");
    }, 390);
  }

  function openCallingCardIntro() {
    if (!ccIntro) return;
    introDismissed = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    ccIntro.classList.remove("is-gone", "is-piercing");
    document.body.classList.add("intro-locked");
  }

  // Skip intro automatically for reduced motion or direct deep-link anchors
  if (prefersReduced || (window.location.hash && window.location.hash !== "#top")) {
    dismissIntroImmediately();
  }

  if (ccStageBtn) {
    ccStageBtn.addEventListener("click", triggerCallingCardStrike);
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      triggerSlashWipe();
      setTimeout(openCallingCardIntro, 180);
    });
  }

  // Subtle dagger pointer-tracking tension on desktop
  if (ccIntro && ccDaggerWrap && !prefersReduced) {
    ccIntro.addEventListener("pointermove", (e) => {
      if (introDismissed) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 16;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 14;
      ccDaggerWrap.style.marginRight = `${-nx * 0.4}px`;
      ccDaggerWrap.style.marginTop = `${ny * 0.4}px`;
    }, { passive: true });
  }

  // ---------- 1. Persona 5 Slash Transition Helper ----------
  const p5Transition = document.getElementById("p5Transition");
  let wipeTimer = null;
  function triggerSlashWipe() {
    if (!p5Transition || prefersReduced) return;
    p5Transition.classList.remove("is-running");
    void p5Transition.offsetWidth;
    p5Transition.classList.add("is-running");
    clearTimeout(wipeTimer);
    wipeTimer = setTimeout(() => {
      p5Transition.classList.remove("is-running");
    }, 430);
  }

  // ---------- 2. RPG Skills Menu Renderer ----------
  const rpgPanelTitle = document.getElementById("rpgPanelTitle");
  const rpgSkillGrid = document.getElementById("rpgSkillGrid");
  const rpgSpeaker = document.getElementById("rpgSpeaker");
  const rpgComment = document.getElementById("rpgComment");

  function renderSkillMenu() {
    const cat = SKILLS_DATA[activeSkillCategory] || SKILLS_DATA.apple;
    if (rpgPanelTitle) {
      rpgPanelTitle.textContent = cat.title[currentLang] || cat.title.en;
    }

    document.querySelectorAll(".rpg-cat-btn").forEach((btn) => {
      const isAct = btn.dataset.cat === activeSkillCategory;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    if (activeSkillIndex >= cat.items.length) activeSkillIndex = 0;

    if (rpgSkillGrid) {
      rpgSkillGrid.innerHTML = "";
      cat.items.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rpg-skill-item" + (idx === activeSkillIndex ? " is-selected" : "");
        btn.innerHTML = `
          <span class="rpg-skill-top">
            <span class="rpg-skill-name">${item.name}</span>
            <span class="rpg-skill-rank">${item.rank[currentLang]}</span>
          </span>
          <span class="rpg-skill-sub">${item.sub[currentLang]}</span>
        `;
        btn.addEventListener("click", () => {
          activeSkillIndex = idx;
          updateSelectedSkillUI(cat);
        });
        btn.addEventListener("mouseenter", () => {
          activeSkillIndex = idx;
          updateSelectedSkillUI(cat);
        });
        rpgSkillGrid.appendChild(btn);
      });
    }

    updateSelectedSkillUI(cat);
  }

  function updateSelectedSkillUI(cat) {
    const selected = cat.items[activeSkillIndex] || cat.items[0];
    if (rpgSkillGrid) {
      rpgSkillGrid.querySelectorAll(".rpg-skill-item").forEach((el, idx) => {
        el.classList.toggle("is-selected", idx === activeSkillIndex);
      });
    }
    if (rpgSpeaker && selected) rpgSpeaker.textContent = selected.name.toUpperCase();
    if (rpgComment && selected) rpgComment.textContent = selected.note[currentLang];
  }

  document.querySelectorAll(".rpg-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.cat;
      if (next && SKILLS_DATA[next]) {
        activeSkillCategory = next;
        activeSkillIndex = 0;
        renderSkillMenu();
      }
    });
  });

  // ---------- 3. Apply Language (EN / IT) ----------
  function applyLanguage(lang, persist = true, withWipe = false) {
    const nextLang = lang === "it" ? "it" : "en";
    if (withWipe && nextLang !== currentLang) {
      triggerSlashWipe();
    }
    currentLang = nextLang;
    document.documentElement.lang = currentLang;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    // Update ransom initial letters that differ between EN and IT
    const storyRansom = document.querySelector("#story .ransom-inline");
    if (storyRansom) storyRansom.textContent = currentLang === "it" ? "O" : "B";
    const contactFirst = document.getElementById("contactFirstLetter");
    if (contactFirst) contactFirst.textContent = t("contact.firstLetter");

    const primaryNav = document.getElementById("primaryNav");
    if (primaryNav) primaryNav.setAttribute("aria-label", t("aria.nav"));
    document.querySelectorAll(".lang-switch").forEach((sw) => {
      sw.setAttribute("aria-label", t("aria.lang"));
    });
    const lisseTabsEl = document.getElementById("lisseMaterialTabs");
    if (lisseTabsEl) lisseTabsEl.setAttribute("aria-label", t("aria.lisseTabs"));
    const lisseShapesEl = document.getElementById("lisseShapeTabs");
    if (lisseShapesEl) lisseShapesEl.setAttribute("aria-label", t("aria.lisseShapes"));

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderSkillMenu();

    if (typeof updateLisseReadout === "function") {
      updateLisseReadout();
    }

    if (persist) {
      try {
        localStorage.setItem("felicolux_lang", currentLang);
      } catch {
        // Ignore storage errors
      }
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang || "en", true, true);
    });
  });

  try {
    const saved = localStorage.getItem("felicolux_lang");
    if (saved === "it" || saved === "en") {
      currentLang = saved;
    }
  } catch {
    // Ignore storage errors
  }

  // ---------- 4. Mobile Camp Menu Drawer ----------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("drawer-open", open);
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer?.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });
  }

  document.querySelectorAll(".drawer-cmd").forEach((link) => {
    link.addEventListener("click", () => {
      setDrawerOpen(false);
      if (link.getAttribute("href")?.startsWith("#")) {
        triggerSlashWipe();
      }
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  // Trigger slash wipe on desktop internal anchor navigation
  document.querySelectorAll('.site-nav a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      triggerSlashWipe();
    });
  });

  // ---------- 5. Scroll Progress, Active Section Highlight, Parallax & Dossier Rail ----------
  const scrollMeter = document.getElementById("scrollMeter");
  const siteHeader = document.getElementById("siteHeader");
  const hero = document.getElementById("top");
  const heroRedWedge = document.getElementById("heroRedWedge");
  const heroStarburst = document.getElementById("heroStarburst");
  const heroVisualStage = document.getElementById("heroVisualStage");
  const chapterList = document.getElementById("chapterList");
  const chapterRailFill = document.getElementById("chapterRailFill");

  const trackedSections = ["projects", "skills", "story", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    const pivot = window.scrollY + window.innerHeight * 0.35;
    let activeId = "projects";
    for (const sec of trackedSections) {
      if (pivot >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
    document.querySelectorAll("[data-section]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-section") === activeId);
    });
  }

  let scrollScheduled = false;
  function onScrollFrame() {
    scrollScheduled = false;
    const y = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const ratio = Math.min(Math.max(y / maxScroll, 0), 1);

    if (scrollMeter) {
      scrollMeter.style.width = `${ratio * 100}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 24);
    }

    updateActiveNav();

    if (!prefersReduced && hero) {
      const h = hero.offsetHeight || 800;
      if (y < h * 1.2) {
        const shift = (y / h) * 60;
        if (heroRedWedge) {
          heroRedWedge.style.transform = `translate3d(${shift * 0.6}px, ${shift * 0.25}px, 0)`;
        }
        if (heroStarburst) {
          heroStarburst.style.transform = `translate3d(${shift * 0.9}px, ${-shift * 0.3}px, 0) rotate(${shift * 0.08}deg)`;
        }
      }
    }

    if (chapterList && chapterRailFill) {
      const rect = chapterList.getBoundingClientRect();
      const pivot = window.innerHeight * 0.62;
      const fill = Math.min(Math.max((pivot - rect.top) / Math.max(rect.height, 1), 0), 1);
      chapterRailFill.style.height = `${fill * 100}%`;
    }
  }

  window.addEventListener("scroll", () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();

  // Subtle Hero Visual Parallax on Pointer Move
  if (heroVisualStage && !prefersReduced) {
    window.addEventListener("pointermove", (e) => {
      if (window.scrollY > (hero?.offsetHeight || 900)) return;
      const dx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 18;
      const dy = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 14;
      heroVisualStage.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }, { passive: true });
  }

  // ---------- 6. Scroll Reveal ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- 7. Hero Kinetic Canvas (Persona 5 Comic Stars + Diagonal Speed Lines) ----------
  const heroCanvas = document.getElementById("heroCanvas");
  if (heroCanvas) {
    const ctx = heroCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    let mx = 0.5;
    let my = 0.5;
    let cx = 0.5;
    let cy = 0.5;
    let angle = 0;

    const stars = [
      { x: 0.04, y: 0.22, r: 16, speed: 0.012, fill: "#ffffff", stroke: "#0a0a0c", desktopOnly: false },
      { x: 0.48, y: 0.14, r: 12, speed: 0.014, fill: "#e60012", stroke: "#0a0a0c", desktopOnly: true },
      { x: 0.51, y: 0.86, r: 15, speed: -0.011, fill: "#ffffff", stroke: "#0a0a0c", desktopOnly: true },
      { x: 0.05, y: 0.86, r: 12, speed: -0.010, fill: "#e60012", stroke: "#ffffff", desktopOnly: true }
    ];

    function resizeHero() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = heroCanvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      heroCanvas.width = Math.round(w * dpr);
      heroCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawHero();
    }

    function drawFiveStar(x, y, outerR, rot, fill, stroke) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      const innerR = outerR * 0.44;
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (Math.PI / 5) * i;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    }

    function drawHero() {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      // Subtle diagonal comic speed-lines
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 2;
      const shiftX = (cx - 0.5) * 40;
      for (let i = -2; i < 9; i++) {
        const sx = i * (w / 7) + shiftX;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx - h * 0.34, h);
        ctx.stroke();
      }
      ctx.restore();

      for (const s of stars) {
        if (s.desktopOnly && w < 720) continue;
        const sx = s.x * w + (cx - 0.5) * (s.r * 2.2);
        const sy = s.y * h + (cy - 0.5) * (s.r * 2.2);
        drawFiveStar(sx, sy, s.r, angle * s.speed * 16, s.fill, s.stroke);
      }
    }

    let heroRaf = null;
    function tickHero() {
      cx += (mx - cx) * 0.08;
      cy += (my - cy) * 0.08;
      angle += 0.014;
      drawHero();
      if (window.scrollY < (hero?.offsetHeight || 900) * 1.15 && !prefersReduced) {
        heroRaf = requestAnimationFrame(tickHero);
      } else {
        heroRaf = null;
      }
    }

    window.addEventListener("pointermove", (e) => {
      mx = e.clientX / Math.max(window.innerWidth, 1);
      my = e.clientY / Math.max(window.innerHeight, 1);
    }, { passive: true });

    window.addEventListener("scroll", () => {
      if (!heroRaf && !prefersReduced && window.scrollY < (hero?.offsetHeight || 900)) {
        heroRaf = requestAnimationFrame(tickHero);
      }
    }, { passive: true });

    window.addEventListener("resize", resizeHero);
    resizeHero();
    if (!prefersReduced) heroRaf = requestAnimationFrame(tickHero);
  }

  // ---------- 8. Lisse macOS Studio Material & State Inspector ----------
  const lisseStudio = document.getElementById("lisseStudio");
  const lisseMacroWrap = document.getElementById("lisseMacroWrap");
  const lisseMacroPath = document.getElementById("lisseMacroPath");
  const lisseStateTag = document.getElementById("lisseStateTag");

  if (lisseStudio && lisseMacroPath) {
    const LISSE_SHAPES = {
      pointer: {
        d: "M36 16 L36 96 L56 78 L69 104 L82 97 L69 72 L94 71 Z",
        label: { en: "POINTER · 96 VERTICES", it: "FRECCIA · 96 VERTICI" }
      },
      hand: {
        d: "M52 16 C57 16 61 20 61 26 L61 48 L67 45 C72 44 76 47 76 52 L82 50 C87 50 91 54 91 60 L91 74 C91 92 78 104 60 104 C44 104 34 94 29 82 L22 68 C20 63 23 58 28 57 C33 56 37 59 41 64 L44 68 L44 26 C44 20 47 16 52 16 Z",
        label: { en: "POINTING HAND · MORPH", it: "MANO · MORPH FLUIDO" }
      },
      text: {
        d: "M42 18 L78 18 L78 28 L66 28 L66 92 L78 92 L78 102 L42 102 L42 92 L54 92 L54 28 L42 28 Z",
        label: { en: "I-BEAM TEXT · MORPH", it: "SELEZIONE TESTO · MORPH" }
      },
      resize: {
        d: "M16 60 L38 40 L38 52 L82 52 L82 40 L104 60 L82 80 L82 68 L38 68 L38 80 Z",
        label: { en: "WINDOW RESIZE · MORPH", it: "RIDIMENSIONAMENTO · MORPH" }
      }
    };

    let currentShape = "pointer";

    function triggerMorphPop() {
      if (!lisseMacroWrap || prefersReduced) return;
      lisseMacroWrap.classList.remove("is-morphing");
      void lisseMacroWrap.offsetWidth;
      lisseMacroWrap.classList.add("is-morphing");
    }

    function syncLisseUI() {
      const shapeData = LISSE_SHAPES[currentShape] || LISSE_SHAPES.pointer;
      lisseMacroPath.setAttribute("d", shapeData.d);
      if (lisseStateTag) {
        lisseStateTag.textContent = shapeData.label[currentLang] || shapeData.label.en;
      }
    }

    lisseStudio.querySelectorAll("#lisseMaterialTabs .studio-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const mat = tab.dataset.mat || "glass";
        lisseStudio.dataset.mat = mat;
        lisseStudio.querySelectorAll("#lisseMaterialTabs .studio-tab").forEach((tEl) => {
          const active = tEl === tab;
          tEl.classList.toggle("is-active", active);
          tEl.setAttribute("aria-selected", String(active));
        });
        triggerMorphPop();
      });
    });

    lisseStudio.querySelectorAll("#lisseShapeTabs .studio-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        currentShape = tab.dataset.shape || "pointer";
        lisseStudio.dataset.shape = currentShape;
        lisseStudio.querySelectorAll("#lisseShapeTabs .studio-tab").forEach((tEl) => {
          const active = tEl === tab;
          tEl.classList.toggle("is-active", active);
          tEl.setAttribute("aria-selected", String(active));
        });
        syncLisseUI();
        triggerMorphPop();
      });
    });

    updateLisseReadout = syncLisseUI;
    syncLisseUI();
  }

  // ---------- 10. Copy Email Action ----------
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyLabel = document.getElementById("copyEmailLabel");
  if (copyBtn) {
    let copyTimer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "felicolux@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (copyLabel) copyLabel.textContent = t("contact.copied");
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          if (copyLabel) copyLabel.textContent = t("contact.copyBtn");
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Apply initial language & render RPG skills menu
  applyLanguage(currentLang, false, false);
})();
