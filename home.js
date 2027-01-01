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

  // ---------- 0.5 Calling Card Intro: 4-Phase Cinematic Strike -> Tension Pause -> Fracture -> Full-Screen Shatter ----------
  const ccIntro = document.getElementById("callingCardIntro");
  const ccStageBtn = document.getElementById("ccStageBtn");
  const ccCardWrap = document.getElementById("ccCardWrap");
  const ccCardImg = document.getElementById("ccCardImg");
  const ccDaggerWrap = document.getElementById("ccDaggerWrap");
  const ccDaggerImg = document.getElementById("ccDaggerImg");
  const ccShatterCanvas = document.getElementById("ccShatterCanvas");
  const replayIntroBtn = document.getElementById("replayIntroBtn");

  // Exact measured pixel tip of assets/images/intro-dagger.png (760x760 -> tip at 108, 654)
  const DAGGER_TIP_U = 0.1421;
  const DAGGER_TIP_V = 0.8605;
  // Exact unit direction vector of the blade (pointing down-left)
  const BLADE_DIR_X = -0.7045;
  const BLADE_DIR_Y = 0.7097;

  let introState = "idle"; // "idle" | "animating" | "gone"
  let shatterRaf = null;

  function dismissIntroImmediately() {
    if (shatterRaf) {
      cancelAnimationFrame(shatterRaf);
      shatterRaf = null;
    }
    introState = "gone";
    document.body.classList.remove("intro-locked");
    if (ccIntro) {
      ccIntro.classList.remove("is-animating");
      ccIntro.classList.add("is-gone");
    }
    if (ccShatterCanvas) {
      const ctx = ccShatterCanvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, ccShatterCanvas.width, ccShatterCanvas.height);
    }
  }

  function openCallingCardIntro() {
    if (!ccIntro) return;
    if (shatterRaf) {
      cancelAnimationFrame(shatterRaf);
      shatterRaf = null;
    }
    introState = "idle";
    window.scrollTo({ top: 0, behavior: "instant" });
    if (ccDaggerWrap) {
      ccDaggerWrap.style.marginRight = "";
      ccDaggerWrap.style.marginTop = "";
    }
    ccIntro.classList.remove("is-gone", "is-animating");
    document.body.classList.add("intro-locked");
  }

  // Deterministic pseudo-random helper so jagged shards look sharp & artistic every time
  function makeRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // Draw the exact Calling Card (image + white frame + shadow + ransom FELICE COLUCCI) onto a canvas context
  function drawCallingCardGraphic(ctx, cardCx, cardCy, cardW, cardH, cardAngleRad, recoilX, recoilY, scale) {
    ctx.save();
    ctx.translate(cardCx + recoilX, cardCy + recoilY);
    ctx.rotate(cardAngleRad);
    ctx.scale(scale, scale);

    const hw = cardW * 0.5;
    const hh = cardH * 0.5;

    // Hard Persona 5 black offset shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.88)";
    ctx.fillRect(-hw - 18, -hh + 24, cardW + 8, cardH + 8);

    // Crisp 4px white paper cutout frame
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-hw - 4, -hh - 4, cardW + 8, cardH + 8);

    // Calling card artwork
    if (ccCardImg && ccCardImg.complete && ccCardImg.naturalWidth > 0) {
      ctx.drawImage(ccCardImg, -hw, -hh, cardW, cardH);
    } else {
      ctx.fillStyle = "#e60012";
      ctx.fillRect(-hw, -hh, cardW, cardH);
    }

    // Matching ransom-cutout FEL[I]CE COL[U]CCI motto along bottom edge
    const fontSize = Math.max(20, Math.min(cardW * 0.072, 38));
    ctx.save();
    ctx.translate(0, hh * 0.72);
    ctx.rotate(-0.044);
    ctx.font = `400 ${fontSize}px "Anton", Impact, sans-serif`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    const tokens = [
      { text: "FEL", type: "plain" },
      { text: "I", type: "whiteBox" },
      { text: "CE", type: "plain" },
      { text: " ", type: "space" },
      { text: "COL", type: "plain" },
      { text: "U", type: "blackBox" },
      { text: "CCI", type: "plain" }
    ];

    let totalW = 0;
    const widths = tokens.map((tk) => {
      if (tk.type === "space") return fontSize * 0.36;
      const m = ctx.measureText(tk.text).width;
      return tk.type === "plain" ? m : m + fontSize * 0.32;
    });
    for (const wv of widths) totalW += wv;

    let cursorX = -totalW * 0.5;
    tokens.forEach((tk, idx) => {
      const wv = widths[idx];
      if (tk.type === "plain") {
        ctx.fillStyle = "#000000";
        ctx.fillText(tk.text, cursorX + 3.5, 3.5);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(tk.text, cursorX, 0);
      } else if (tk.type === "whiteBox" || tk.type === "blackBox") {
        ctx.save();
        ctx.translate(cursorX + wv * 0.5, tk.type === "whiteBox" ? -2 : 1);
        ctx.rotate(tk.type === "whiteBox" ? -0.14 : 0.12);
        const bh = fontSize * 1.06;
        ctx.fillStyle = "#000000";
        ctx.fillRect(-wv * 0.5 + 3, -bh * 0.5 + 3, wv, bh);
        ctx.fillStyle = tk.type === "whiteBox" ? "#ffffff" : "#0a0a0c";
        ctx.fillRect(-wv * 0.5, -bh * 0.5, wv, bh);
        ctx.strokeStyle = tk.type === "whiteBox" ? "#0a0a0c" : "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-wv * 0.5, -bh * 0.5, wv, bh);
        ctx.fillStyle = tk.type === "whiteBox" ? "#0a0a0c" : "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(tk.text, 0, 1);
        ctx.restore();
      }
      cursorX += wv;
    });
    ctx.restore();
    ctx.restore();
  }

  // Draw the dark radial Persona 5 intro backdrop onto a canvas context
  function drawIntroBackdrop(ctx, W, H) {
    ctx.fillStyle = "#0a0a0c";
    ctx.fillRect(0, 0, W, H);

    const maxR = Math.hypot(W, H) * 0.62;
    const radGrad = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, maxR);
    radGrad.addColorStop(0, "rgba(168, 0, 14, 0.34)");
    radGrad.addColorStop(0.62, "rgba(10, 10, 12, 0.98)");
    radGrad.addColorStop(1, "rgba(10, 10, 12, 1)");
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Persona conic speed wedges matching .cc-intro-bg
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.fillStyle = "rgba(255, 255, 255, 0.026)";
    const rayR = Math.hypot(W, H);
    const slices = 13;
    for (let i = 0; i < slices; i++) {
      const a0 = (i / slices) * Math.PI * 2;
      const a1 = a0 + (Math.PI / slices);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, rayR, a0, a1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Build jagged irregular Persona-5 fracture web & polygonal shards radiating EXACTLY from (ox, oy)
  function buildShatterMesh(W, H, ox, oy, cardW) {
    const rng = makeRng(0x50354343);
    const maxDist = Math.max(
      Math.hypot(ox, oy),
      Math.hypot(W - ox, oy),
      Math.hypot(ox, H - oy),
      Math.hypot(W - ox, H - oy)
    ) + 90;

    // Spokes radiating outward with irregular angular spacing
    const spokeCount = W < 640 ? 12 : 16;
    const baseAngles = [];
    for (let i = 0; i < spokeCount; i++) {
      const jitter = (rng() - 0.5) * ((Math.PI * 2) / spokeCount) * 0.52;
      baseAngles.push((i / spokeCount) * Math.PI * 2 + jitter);
    }
    baseAngles.sort((a, b) => a - b);

    // Concentric irregular rings: dense tiny shards near blade impact, huge dramatic chunks toward viewport edges
    const rScale = Math.min(cardW, W) * 0.12;
    const ringRadii = [
      Math.max(26, rScale * 0.65),
      Math.max(66, rScale * 1.65),
      Math.max(132, rScale * 3.15),
      Math.max(230, rScale * 5.0),
      Math.max(390, maxDist * 0.58),
      Math.max(620, maxDist * 0.84),
      maxDist * 1.15
    ];

    // Generate perturbed vertices for each ring
    const ringPts = ringRadii.map((baseR, rIdx) => {
      return baseAngles.map((baseA) => {
        const aJit = (rng() - 0.5) * (rIdx === 0 ? 0.28 : 0.22);
        const rJit = 1 + (rng() - 0.5) * (rIdx < 3 ? 0.42 : 0.34);
        const r = baseR * rJit;
        const a = baseA + aJit;
        return { x: ox + Math.cos(a) * r, y: oy + Math.sin(a) * r };
      });
    });

    const shards = [];
    const crackSegments = []; // { x1, y1, x2, y2, distNorm, width }

    function addShard(pts, ringIdx) {
      let cx = 0, cy = 0;
      for (const p of pts) { cx += p.x; cy += p.y; }
      cx /= pts.length;
      cy /= pts.length;

      const dx = cx - ox;
      const dy = cy - oy;
      const dist = Math.hypot(dx, dy);
      const distNorm = Math.min(dist / maxDist, 1);
      const dirX = dist > 1 ? dx / dist : (rng() - 0.5);
      const dirY = dist > 1 ? dy / dist : (rng() - 0.5);

      // Organic distance-driven release timing (center fractures first, spreads irregularly outward)
      const jitter = (rng() - 0.42) * 0.14;
      const startNorm = Math.max(0, Math.pow(distNorm, 0.78) * 0.72 + jitter);

      // Speed & tumble scaled for crisp, physical paper/glass Persona 5 feel
      const impulse = (140 + rng() * 210) * (1.25 - distNorm * 0.55);
      shards.push({
        pts,
        cx,
        cy,
        distNorm,
        ringIdx,
        startNorm,
        vx: dirX * impulse + (rng() - 0.5) * 90,
        vy: dirY * impulse - (40 + rng() * 90),
        gravity: 540 + rng() * 380,
        rotSpeed: (rng() - 0.5) * 5.6,
        rimColor: rng() > 0.38 ? "#ffffff" : "#e60012",
        duration: 0.42 + rng() * 0.24
      });
    }

    // Ring 0: triangular splinters directly touching the exact blade puncture point (ox, oy)
    for (let i = 0; i < spokeCount; i++) {
      const next = (i + 1) % spokeCount;
      const p1 = ringPts[0][i];
      const p2 = ringPts[0][next];
      addShard([{ x: ox, y: oy }, p1, p2], 0);
      crackSegments.push({ x1: ox, y1: oy, x2: p1.x, y2: p1.y, distNorm: 0.02, width: 3.4 });
      crackSegments.push({ x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, distNorm: 0.07, width: 2.2 });
    }

    // Outer rings: irregular quads & diagonal-split triangles for true comic jaggedness
    for (let r = 0; r < ringPts.length - 1; r++) {
      const inner = ringPts[r];
      const outer = ringPts[r + 1];
      const ringDistNorm = Math.min(ringRadii[r] / maxDist, 1);

      for (let i = 0; i < spokeCount; i++) {
        const next = (i + 1) % spokeCount;
        const a = inner[i];
        const b = inner[next];
        const c = outer[next];
        const d = outer[i];

        // Radial crack spoke + cross-crack edge
        crackSegments.push({
          x1: a.x, y1: a.y, x2: d.x, y2: d.y,
          distNorm: ringDistNorm,
          width: Math.max(1.6, 3.4 - r * 0.32)
        });
        crackSegments.push({
          x1: a.x, y1: a.y, x2: b.x, y2: b.y,
          distNorm: ringDistNorm + 0.04,
          width: Math.max(1.3, 2.5 - r * 0.24)
        });

        // Split ~45% of quads diagonally into sharp asymmetric triangular shards
        if (rng() < 0.45 && r < 4) {
          addShard([a, b, c], r + 1);
          addShard([a, c, d], r + 1);
          crackSegments.push({
            x1: a.x, y1: a.y, x2: c.x, y2: c.y,
            distNorm: ringDistNorm + 0.06,
            width: 1.8
          });
        } else {
          addShard([a, b, c, d], r + 1);
        }
      }
    }

    return { shards, crackSegments, maxDist };
  }

  // Draw the inked comic dagger positioned so its exact blade tip sits at (tipX, tipY)
  // If penetratePx > 0, clips the blade tip cleanly along the diagonal slit at (impactX, impactY)!
  function drawDaggerAtTip(ctx, tipX, tipY, daggerSize, extraRotRad, shadowLift, penetrateClip) {
    if (!ccDaggerImg || !ccDaggerImg.complete || ccDaggerImg.naturalWidth === 0) return;
    ctx.save();

    if (penetrateClip) {
      // Clip half-plane ABOVE-RIGHT of the puncture slit so the embedded blade tip visually enters the card!
      const { ix, iy, cardAngle } = penetrateClip;
      ctx.save();
      ctx.translate(ix, iy);
      ctx.rotate(cardAngle);
      ctx.beginPath();
      // Keep everything above y = +2 (surface slit line), hiding the tip that has plunged beneath the paper
      ctx.rect(-2000, -2000, 4000, 2002);
      ctx.clip();
      ctx.rotate(-cardAngle);
      ctx.translate(-ix, -iy);
    }

    ctx.translate(tipX, tipY);
    ctx.rotate(extraRotRad);

    // Dynamic contact shadow tightens as the dagger approaches the card surface
    ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
    ctx.shadowBlur = 4 + shadowLift * 14;
    ctx.shadowOffsetX = -6 - shadowLift * 12;
    ctx.shadowOffsetY = 8 + shadowLift * 16;

    const drawX = -DAGGER_TIP_U * daggerSize;
    const drawY = -DAGGER_TIP_V * daggerSize;
    ctx.drawImage(ccDaggerImg, drawX, drawY, daggerSize, daggerSize);

    if (penetrateClip) {
      ctx.restore();
    }
    ctx.restore();
  }

  function startCallingCardSequence() {
    if (!ccIntro || !ccShatterCanvas || !ccCardWrap || !ccDaggerWrap || introState !== "idle") return;
    introState = "animating";

    const W = window.innerWidth;
    const H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 1. Measure EXACT live DOM coordinates + exact current hover angle/scale for 0.0px handoff!
    const cardRect = ccCardWrap.getBoundingClientRect();
    const cardW = ccCardWrap.offsetWidth;
    const cardH = ccCardWrap.offsetHeight;
    const cardCx = cardRect.left + cardRect.width * 0.5;
    const cardCy = cardRect.top + cardRect.height * 0.5;
    let cardAngle = -6 * (Math.PI / 180);
    let baseCardScale = 1;
    const cardTransformStr = window.getComputedStyle(ccCardWrap).transform;
    if (cardTransformStr && cardTransformStr.startsWith("matrix(")) {
      const nums = cardTransformStr.slice(7, -1).split(",").map(Number);
      if (nums.length >= 4 && nums.every(Number.isFinite)) {
        cardAngle = Math.atan2(nums[1], nums[0]);
        baseCardScale = Math.hypot(nums[0], nums[1]);
      }
    }

    const daggerRect = ccDaggerWrap.getBoundingClientRect();
    const daggerSize = ccDaggerWrap.offsetWidth;
    // Exact current screen coordinates of the dagger's razor blade tip (accounts for live hover transform!)
    const startTipX = daggerRect.left + daggerRect.width * DAGGER_TIP_U;
    const startTipY = daggerRect.top + daggerRect.height * DAGGER_TIP_V;

    // Exact target impact point ON the Calling Card (dynamically proportional to card size!)
    const impactX = cardCx + cardW * baseCardScale * 0.06;
    const impactY = cardCy + cardH * baseCardScale * 0.02;

    // Penetration depth into the surface slit (proportional to dagger size)
    const penetratePx = Math.max(14, daggerSize * 0.078);
    const embeddedTipX = impactX + BLADE_DIR_X * penetratePx;
    const embeddedTipY = impactY + BLADE_DIR_Y * penetratePx;

    // Wind-up pull-back position along reverse blade axis (heavy anticipation!)
    const windupDist = Math.max(38, daggerSize * 0.2);
    const windupTipX = startTipX - BLADE_DIR_X * windupDist;
    const windupTipY = startTipY - BLADE_DIR_Y * windupDist;

    // 2. Configure full-viewport shatter canvas
    ccShatterCanvas.width = Math.round(W * dpr);
    ccShatterCanvas.height = Math.round(H * dpr);
    const ctx = ccShatterCanvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 3. Pre-render the static scene (backdrop + Calling Card + puncture slit) for Phase 3 & 4 shards
    const sceneCanvas = document.createElement("canvas");
    sceneCanvas.width = Math.round(W * dpr);
    sceneCanvas.height = Math.round(H * dpr);
    const sCtx = sceneCanvas.getContext("2d");
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawIntroBackdrop(sCtx, W, H);
    drawCallingCardGraphic(sCtx, cardCx, cardCy, cardW, cardH, cardAngle, 0, 0, baseCardScale);

    // Bake the puncture slit right at (impactX, impactY) into the scene snapshot so shards carry the torn hole
    sCtx.save();
    sCtx.translate(impactX, impactY);
    sCtx.rotate(cardAngle);
    sCtx.fillStyle = "#0a0a0c";
    sCtx.beginPath();
    sCtx.ellipse(0, 0, Math.max(14, daggerSize * 0.065), 4.5, -0.15, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.strokeStyle = "#e60012";
    sCtx.lineWidth = 2;
    sCtx.stroke();
    sCtx.restore();

    // 4. Generate irregular Persona 5 fracture mesh centered EXACTLY on (impactX, impactY)
    const { shards, crackSegments } = buildShatterMesh(W, H, impactX, impactY, cardW);

    // Pre-generate 6 tiny impact micro-cracks right around (impactX, impactY) for Phase 1–2
    const microRng = makeRng(0x1337BEEF);
    const microCracks = [];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + (microRng() - 0.5) * 0.4;
      const len1 = 18 + microRng() * 28;
      const len2 = len1 + 20 + microRng() * 42;
      const a2 = a + (microRng() - 0.5) * 0.45;
      microCracks.push({
        x1: impactX + Math.cos(a) * len1,
        y1: impactY + Math.sin(a) * len1,
        x2: impactX + Math.cos(a2) * len2,
        y2: impactY + Math.sin(a2) * len2
      });
    }

    // 5. Seamless DOM -> Canvas handoff on the exact same frame
    ccIntro.classList.add("is-animating");

    // Cinematic 4-phase timeline (ms)
    const T_WINDUP_END = 180;      // 0..180ms: Heavy pull-back anticipation
    const T_IMPACT = 340;          // 180..340ms: Fast decisive plunge to exact (impactX, impactY)
    const T_RECOIL_END = 480;      // 340..480ms: Physical card compression & vibration
    const T_PAUSE_END = 1230;      // 480..1230ms: 750ms cinematic tension pause with blade impaled!
    const T_CRACK_WAVE = 1650;     // 1230..1650ms: Jagged fractures race from blade tip across card & screen
    const T_SHATTER_END = 3050;    // 1380..3050ms: Progressive shard crumbling reveals live homepage behind!

    const startTime = performance.now();

    function drawPunctureSlit(c, alpha) {
      c.save();
      c.globalAlpha = alpha;
      c.translate(impactX, impactY);
      c.rotate(cardAngle);
      c.fillStyle = "#0a0a0c";
      c.beginPath();
      c.ellipse(0, 0, Math.max(14, daggerSize * 0.068), 5, -0.12, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 2;
      c.stroke();
      c.restore();
    }

    function drawMicroCracks(c, progress) {
      if (progress <= 0) return;
      c.save();
      c.lineCap = "round";
      c.lineJoin = "miter";
      for (const mc of microCracks) {
        const p1 = Math.min(progress * 1.6, 1);
        const p2 = Math.max(0, (progress - 0.45) / 0.55);

        const ex1 = impactX + (mc.x1 - impactX) * p1;
        const ey1 = impactY + (mc.y1 - impactY) * p1;
        const ex2 = mc.x1 + (mc.x2 - mc.x1) * p2;
        const ey2 = mc.y1 + (mc.y2 - mc.y1) * p2;

        // Bold Persona Red glow edge
        c.strokeStyle = "#e60012";
        c.lineWidth = 5;
        c.beginPath();
        c.moveTo(impactX, impactY);
        c.lineTo(ex1, ey1);
        if (p2 > 0) c.lineTo(ex2, ey2);
        c.stroke();

        // Razor jet-black core crack + white glint
        c.strokeStyle = "#0a0a0c";
        c.lineWidth = 2.6;
        c.stroke();
      }
      c.restore();
    }

    function frame(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, W, H);

      // ================================================================
      // PHASES 1 & 2: STRIKE + IMPACT RECOIL + 750ms TENSION PAUSE
      // ================================================================
      if (elapsed < T_PAUSE_END) {
        drawIntroBackdrop(ctx, W, H);

        let curTipX = startTipX;
        let curTipY = startTipY;
        let extraRot = 0;
        let shadowLift = 1;
        let recoilX = 0;
        let recoilY = 0;
        let cardScale = baseCardScale;
        let penetrated = false;
        let microProgress = 0;

        if (elapsed < T_WINDUP_END) {
          // Wind-up pull-back with ease-out cubic
          const u = elapsed / T_WINDUP_END;
          const ease = 1 - Math.pow(1 - u, 3);
          curTipX = startTipX + (windupTipX - startTipX) * ease;
          curTipY = startTipY + (windupTipY - startTipY) * ease;
          extraRot = 0.13 * ease;
          shadowLift = 1 + 0.45 * ease;
        } else if (elapsed < T_IMPACT) {
          // Heavy decisive strike straight into (embeddedTipX, embeddedTipY)
          const u = (elapsed - T_WINDUP_END) / (T_IMPACT - T_WINDUP_END);
          const ease = Math.pow(u, 2.7);
          curTipX = windupTipX + (embeddedTipX - windupTipX) * ease;
          curTipY = windupTipY + (embeddedTipY - windupTipY) * ease;
          extraRot = 0.13 * (1 - ease) - 0.04 * ease;
          shadowLift = 1.45 * (1 - ease);
          penetrated = u > 0.86;
        } else {
          // Impacted & embedded firmly inside the card!
          penetrated = true;
          curTipX = embeddedTipX;
          curTipY = embeddedTipY;
          extraRot = -0.04;
          shadowLift = 0.08;

          if (elapsed < T_RECOIL_END) {
            // Physical card compression + high-frequency damped recoil along impact axis
            const u = (elapsed - T_IMPACT) / (T_RECOIL_END - T_IMPACT);
            const damp = Math.exp(-5.2 * u);
            const osc = Math.sin(u * Math.PI * 3.5);
            recoilX = BLADE_DIR_X * 12 * damp * (0.4 + 0.6 * osc);
            recoilY = BLADE_DIR_Y * 12 * damp * (0.4 + 0.6 * osc);
            cardScale = baseCardScale * (1 - 0.036 * damp * Math.cos(u * Math.PI * 2));
            curTipX += recoilX * 0.7;
            curTipY += recoilY * 0.7;
            microProgress = 0.25 * Math.min(u * 2, 1);
          } else {
            // Phase 2: Dead-still cinematic pause of tension!
            // Last 420ms of the pause: tension cracks creep outward from the embedded blade
            const pauseU = (elapsed - T_RECOIL_END) / (T_PAUSE_END - T_RECOIL_END);
            microProgress = pauseU < 0.45 ? 0.25 : 0.25 + ((pauseU - 0.45) / 0.55) * 0.75;
          }
        }

        drawCallingCardGraphic(ctx, cardCx, cardCy, cardW, cardH, cardAngle, recoilX, recoilY, cardScale);

        if (penetrated) {
          drawPunctureSlit(ctx, 1);
          drawMicroCracks(ctx, microProgress);
        }

        drawDaggerAtTip(
          ctx,
          curTipX,
          curTipY,
          daggerSize,
          extraRot,
          shadowLift,
          penetrated ? { ix: impactX + recoilX, iy: impactY + recoilY, cardAngle } : null
        );

        shatterRaf = requestAnimationFrame(frame);
        return;
      }

      // ================================================================
      // PHASES 3 & 4: FRACTURE PROPAGATION -> FULL-SCREEN SHARD CRUMBLING
      // (Homepage underneath is ALREADY LIVE and emerges through every gap!)
      // ================================================================
      const shatterElapsed = elapsed - T_PAUSE_END;
      const shatterTotal = T_SHATTER_END - T_PAUSE_END;
      const globalProgress = Math.min(shatterElapsed / shatterTotal, 1);
      const crackWaveRadius = Math.min((elapsed - T_PAUSE_END) / (T_CRACK_WAVE - T_PAUSE_END), 1.15);

      let anyVisibleShard = false;

      // 1. Draw all still-intact shards in ONE single union clip pass (60fps, zero seams!)
      const intactShards = [];
      const detachedShards = [];

      for (const sh of shards) {
        const localT = (globalProgress - sh.startNorm) / sh.duration;
        if (localT <= 0) {
          anyVisibleShard = true;
          intactShards.push(sh);
        } else if (localT < 1) {
          detachedShards.push({ sh, localT });
        }
      }

      if (intactShards.length > 0) {
        ctx.save();
        ctx.beginPath();
        for (const sh of intactShards) {
          // Tiny 0.55px outward expansion eliminates sub-pixel antialiasing hairlines between intact neighbors
          for (let i = 0; i < sh.pts.length; i++) {
            const p = sh.pts[i];
            const dx = p.x - sh.cx;
            const dy = p.y - sh.cy;
            const d = Math.hypot(dx, dy) || 1;
            const px = p.x + (dx / d) * 0.55;
            const py = p.y + (dy / d) * 0.55;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
        }
        ctx.clip();
        ctx.drawImage(sceneCanvas, 0, 0, W, H);
        ctx.restore();
      }

      // 2. Draw glowing Persona 5 fracture lines ONLY across still-intact regions (never floating over empty holes!)
      if (intactShards.length > 0 && crackWaveRadius > 0 && globalProgress < 0.82) {
        const crackAlpha = Math.max(0, 1 - Math.max(0, globalProgress - 0.42) / 0.40);
        ctx.save();
        ctx.beginPath();
        for (const sh of intactShards) {
          ctx.moveTo(sh.pts[0].x, sh.pts[0].y);
          for (let i = 1; i < sh.pts.length; i++) ctx.lineTo(sh.pts[i].x, sh.pts[i].y);
          ctx.closePath();
        }
        ctx.clip();
        ctx.globalAlpha = crackAlpha;
        ctx.lineCap = "round";
        for (const seg of crackSegments) {
          if (seg.distNorm > crackWaveRadius) continue;
          const grow = Math.min(1, (crackWaveRadius - seg.distNorm) / 0.14);
          const ex = seg.x1 + (seg.x2 - seg.x1) * grow;
          const ey = seg.y1 + (seg.y2 - seg.y1) * grow;

          // Bold Persona Red fracture aura
          ctx.strokeStyle = "#e60012";
          ctx.lineWidth = seg.width + 2.4;
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          // Sharp white/black comic ink crack
          ctx.strokeStyle = seg.distNorm < 0.28 ? "#ffffff" : "#0a0a0c";
          ctx.lineWidth = seg.width * 0.75;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Draw detached flying shards (crumbling piece by piece with Persona ink rims!)
      for (const { sh, localT } of detachedShards) {
        anyVisibleShard = true;
        const dtSec = localT * 0.92;
        const tx = sh.vx * dtSec;
        const ty = sh.vy * dtSec + 0.5 * sh.gravity * dtSec * dtSec;
        const rot = sh.rotSpeed * dtSec;
        const sc = Math.max(0.15, 1 - localT * 0.42);
        const alpha = localT < 0.65 ? 1 : Math.max(0, 1 - (localT - 0.65) / 0.35);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(sh.cx + tx, sh.cy + ty);
        ctx.rotate(rot);
        ctx.scale(sc, sc);
        ctx.translate(-sh.cx, -sh.cy);

        ctx.beginPath();
        ctx.moveTo(sh.pts[0].x, sh.pts[0].y);
        for (let i = 1; i < sh.pts.length; i++) ctx.lineTo(sh.pts[i].x, sh.pts[i].y);
        ctx.closePath();

        // Hard drop shadow under flying fragment
        ctx.save();
        ctx.clip();
        ctx.drawImage(sceneCanvas, 0, 0, W, H);
        ctx.restore();

        // Sharp Persona 5 fractured paper/glass edge outline
        ctx.strokeStyle = sh.rimColor;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        ctx.restore();
      }

      // 4. Impaled dagger detaches and tumbles away right as the center of the card crumbles!
      const daggerFallT = Math.max(0, (shatterElapsed - 110) / 720);
      if (daggerFallT < 1) {
        const dtD = daggerFallT * 0.78;
        const dTx = BLADE_DIR_X * -75 * dtD;
        const dTy = -80 * dtD + 0.5 * 980 * dtD * dtD;
        const dRot = -0.04 - 2.4 * dtD;
        const dAlpha = daggerFallT < 0.6 ? 1 : Math.max(0, 1 - (daggerFallT - 0.6) / 0.4);

        ctx.save();
        ctx.globalAlpha = dAlpha;
        drawDaggerAtTip(
          ctx,
          embeddedTipX + dTx,
          embeddedTipY + dTy,
          daggerSize,
          dRot,
          0.35 + daggerFallT * 0.8,
          daggerFallT < 0.08 ? { ix: impactX, iy: impactY, cardAngle } : null
        );
        ctx.restore();
      }

      if (anyVisibleShard && elapsed < T_SHATTER_END + 250) {
        shatterRaf = requestAnimationFrame(frame);
      } else {
        dismissIntroImmediately();
      }
    }

    shatterRaf = requestAnimationFrame(frame);
  }

  // Skip intro automatically for reduced motion or direct deep-link anchors
  if (prefersReduced || (window.location.hash && window.location.hash !== "#top")) {
    dismissIntroImmediately();
  }

  if (ccStageBtn) {
    ccStageBtn.addEventListener("click", startCallingCardSequence);
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      triggerSlashWipe();
      setTimeout(openCallingCardIntro, 180);
    });
  }

  // Subtle dagger pointer-tracking tension on desktop while idle
  if (ccIntro && ccDaggerWrap && !prefersReduced) {
    ccIntro.addEventListener("pointermove", (e) => {
      if (introState !== "idle") return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 14;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 12;
      ccDaggerWrap.style.marginRight = `${-nx * 0.45}px`;
      ccDaggerWrap.style.marginTop = `${ny * 0.45}px`;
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
