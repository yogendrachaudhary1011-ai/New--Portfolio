import type { Locale } from "./types";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALES: Locale[] = ["en", "cs"];

export const dictionaries = {
  "en": {
    "nav": {
      "work": "Work",
      "personal": "Personal",
      "about": "About",
      "contact": "Get in touch",
      "role": "Digital Product Designer",
      "openMenu": "Open menu",
      "closeMenu": "Close menu"
    },
    "personal": {
      "eyebrow": "Outside the brief",
      "title": "Personal projects, experiments,\nand self‑initiated work.",
      "lede": "Projects without a brief. Curiosity, experiments, and making things for the joy of it.",
      "enter": "Enter",
      "pieces": "pieces",
      "back": "Personal"
    },
    "hero": {
      "beforePlace": "Designer based in",
      "place": "Prague",
      "afterPlace": ".",
      "rest": [
        "Shaping digital products,",
        "websites and design systems",
        "with clarity and character."
      ],
      "meta": {
        "basedLabel": "Based",
        "based": "Prague, Czechia",
        "focusLabel": "Focus",
        "focus": "Product UX/UI, Design Systems",
        "languagesLabel": "Languages",
        "languages": "Czech, English",
        "openForLabel": "Open for",
        "openFor": "Smaller freelance work"
      }
    },
    "work": {
      "filterAll": "All",
      "filterLabels": {
        "ux-ui": "UX/UI",
        "branding": "Branding"
      },
      "pageHeading": "A closer look at the work I’ve helped shape",
      "pageIntro": "Selected projects across product design, websites, systems and brand-led experiences — independently and as part of agency teams.",
      "moreProjects": "More projects"
    },
    "about": {
      "intro": {
        "heading": "I design digital products with a focus on clarity, character, and real-world usability.",
        "paragraphs": [
          "I am a UX/UI designer based in Prague. I design websites, applications, design systems, and visual directions for products that need to work not only visually, but also practically.",
          "I got into digital products through websites. During high school, I started with frontend development, but over time I realized that I was more interested in design than coding itself — how an interface should look, how people move through it, and what feeling stays with them after using the product."
        ],
        "imageAlt": "Kristian working at a desk"
      },
      "sections": [
        {
          "heading": "From websites through 3D to UX/UI",
          "paragraphs": [
            "My path to design was not completely straightforward. Alongside websites, I spent a lot of time during high school working with 3D graphics, and for a while I thought 3D would become my main career path. Gradually, it started to connect more and more with web design, visual communication, and digital products.",
            "I also explored visual identities, logos, graphic materials, photography, motion design, and more advanced photo post-production. Today, I do not see these disciplines as separate worlds. Instead, they help me look at design more broadly — not only as an interface, but as a whole where function, visual character, atmosphere, and detail meet.",
            "Today, 3D is more of a complementary and personal discipline for me than a professional focus, but I still enjoy coming back to it. The same goes for other visual experiments that help me keep the desire to create alive beyond client work."
          ]
        },
        {
          "heading": "First experiences",
          "paragraphs": [
            "My first work opportunities came while I was still studying. In 2022, I worked on projects such as the website for Akkodis Czech Republic and the real estate platform Gaudi.cz. One of my first UI experiences was also designing an AR application for the Faculty of Education at Charles University.",
            "Later, I had the opportunity to lead a design team during the development of a new website for the Ministry of Education, Youth and Sports. At the time, it was one of my biggest experiences — not only because of the design work itself, but mainly because of teamwork, responsibility, and the need to keep direction on a larger digital project.",
            "During school, I also worked as a graphic designer at the Greendot agency, where I created digital and print materials, smaller website designs, 2D graphics, and 3D visuals for the web.",
            "Separately from Greendot, I later worked on designs for the sports platform Sportelo, where I focused on the visual direction, website, booking system, and mobile app. That project helped move me closer to UX/UI and product design."
          ]
        },
        {
          "heading": "Today",
          "paragraphs": [
            "Today, I work as a UX/UI designer at Veevoy, a software agency focused on custom digital product development, often in healthcare and medical projects.",
            "I work on web systems, mobile applications, portals, B2B tools, and design systems. Beyond designing screens, I also work on structure, components, prototypes, visual direction, client communication, and collaboration with developers.",
            "I enjoy working on products that are not simple at first glance. Healthcare portals, financial applications, internal systems, or B2B SaaS tools often require more than just nice UI. They need clear structure, a calm interface, practical decisions, and design that still makes sense when it meets the technical reality of development."
          ],
          "image": {
            "src": "/images/about/working.jpeg",
            "alt": "My desk — laptop, camera and headphones"
          }
        },
        {
          "heading": "Beyond screens",
          "paragraphs": [
            "Outside of work, I like to stay active and find balance away from the digital world. I played floorball for ten years, and sport is still an important part of my life. These days, I like going to the gym, playing tennis, padel, or trying almost anything that gets me moving.",
            "I enjoy travelling and photographing experiences, places, and moments that would otherwise quickly disappear. Photography is another way for me to train attention to detail, composition, light, and atmosphere.",
            "Music also plays a big role in my life. I listen to music during almost every activity — while working, travelling, doing sports, or just going through an ordinary day. It helps me focus, reset my mind, or create the right mood for whatever I am doing.",
            "These things may not be directly connected to UX/UI, but they influence how I think, create, and perceive the world around me."
          ]
        }
      ],
      "skills": {
        "skillsHeading": "Skills",
        "toolsHeading": "Tools",
        "sectionLabel": "Skills and tools"
      },
      "music": {
        "heading": "Albums on repeat"
      }
    },
    "home": {
      "selectedWork": "Selected work",
      "kindWords": "Kind words",
      "thingsWorthSharing": "Things worth sharing",
      "scrollLeft": "Scroll left",
      "scrollRight": "Scroll right",
      "services": {
        "heading": "What I do",
        "ctaLine": "Have a project in mind? Let’s talk.",
        "ctaButton": "Get in touch"
      }
    },
    "emailCta": {
      "kicker": "Let’s work together"
    },
    "footer": {
      "designedBy": "Designed and built by {name}",
      "prague": "Prague",
      "privacy": "Privacy"
    },
    "contact": {
      "heading": "Let’s build something worth shipping.",
      "intro": "Briefs, collaborations, or a quick question — drop a note. I read everything and usually reply within a couple of working days.",
      "nameLabel": "Name",
      "namePlaceholder": "Your name",
      "emailLabel": "Email",
      "emailPlaceholder": "you@domain.com",
      "subjectLabel": "Subject",
      "subjectPlaceholder": "What’s it about?",
      "messageLabel": "Message",
      "messagePlaceholder": "Tell me a bit about the project, timeline, or anything useful.",
      "submit": "Send message",
      "sending": "Sending…",
      "consentPrefix": "By sending this message, you agree to my ",
      "privacyLink": "Privacy Policy",
      "consentSuffix": ".",
      "errors": {
        "name": "Please enter your name.",
        "email": "Please enter your email.",
        "emailInvalid": "That email doesn’t look right.",
        "message": "Please add a short message."
      },
      "toast": {
        "success": "Thanks — your message is on its way.",
        "genericError": "Something went wrong. Please try again.",
        "networkError": "Network error. Please try again."
      }
    }
  },
  "cs": {
    "nav": {
      "work": "Práce",
      "personal": "Osobní",
      "about": "O mně",
      "contact": "Spojme se",
      "role": "Designér digitálních produktů",
      "openMenu": "Otevřít menu",
      "closeMenu": "Zavřít menu"
    },
    "personal": {
      "eyebrow": "Mimo zadání",
      "title": "Osobní projekty, experimenty\na tvorba bez briefu.",
      "lede": "Projekty bez briefu. Jen zvědavost, chuť tvořit a prostor zkoušet věci po svém.",
      "enter": "Vstoupit",
      "pieces": "kousků",
      "back": "Osobní"
    },
    "hero": {
      "beforePlace": "Designér z",
      "place": "Prahy",
      "afterPlace": ".",
      "rest": [
        "Tvořím digitální produkty,",
        "weby a designové systémy",
        "s jasnou strukturou a charakterem."
      ],
      "meta": {
        "basedLabel": "Sídlo",
        "based": "Praha, Česko",
        "focusLabel": "Zaměření",
        "focus": "Produktové UX/UI, designové systémy",
        "languagesLabel": "Jazyky",
        "languages": "Čeština, angličtina",
        "openForLabel": "Otevřený pro",
        "openFor": "Menší freelance projekty"
      }
    },
    "work": {
      "filterAll": "Vše",
      "filterLabels": {
        "ux-ui": "UX/UI",
        "branding": "Branding"
      },
      "pageHeading": "Bližší pohled na práce, na kterých jsem se podílel",
      "pageIntro": "Vybrané projekty z produktového designu, webů, systémů a značkových řešení — samostatně i jako součást agenturních týmů.",
      "moreProjects": "Více projektů"
    },
    "about": {
      "intro": {
        "heading": "Navrhuji digitální produkty s důrazem na jasnost, charakter a reálnou použitelnost.",
        "paragraphs": [
          "Jsem UX/UI designér z Prahy. Navrhuji weby, aplikace, design systémy a vizuální směry pro produkty, které musí fungovat nejen vizuálně, ale i prakticky.",
          "K digitálním produktům jsem se dostal přes weby. Na střední jsem začínal s frontend developmentem, ale postupně jsem zjistil, že mě víc než samotné kódování zajímá design — jak má rozhraní vypadat, jak se v něm člověk orientuje a jaký pocit z produktu zůstane po jeho použití."
        ],
        "imageAlt": "Kristian při práci u stolu"
      },
      "sections": [
        {
          "heading": "Od webů přes 3D až k UX/UI",
          "paragraphs": [
            "Moje cesta k designu nebyla úplně přímá. Vedle webů jsem se během střední dlouho věnoval 3D grafice a nějakou dobu jsem si myslel, že právě 3D bude moje hlavní kariérní cesta. Postupně se mi ale začalo čím dál víc propojovat s webdesignem, vizuální komunikací a digitálními produkty.",
            "Vyzkoušel jsem si také tvorbu vizuálních identit, log, grafických materiálů, fotografii, motion design nebo pokročilejší postprodukci. Dnes tyto disciplíny nevnímám jako oddělené světy. Naopak mi pomáhají dívat se na design šířeji — nejen jako na rozhraní, ale jako na celek, kde se potkává funkce, vizuální charakter, atmosféra a detail.",
            "3D je pro mě dnes spíš doplňková a osobní disciplína než pracovní zaměření, ale pořád se k němu rád vracím. Stejně jako k dalším vizuálním experimentům, které mi pomáhají udržet chuť tvořit i mimo klientské zadání."
          ]
        },
        {
          "heading": "První zkušenosti",
          "paragraphs": [
            "První pracovní příležitosti přišly už během školy. V roce 2022 jsem se dostal k projektům jako web pro Akkodis Česko nebo realitní platforma Gaudi.cz. Jednou z mých prvních zkušeností s UI byla také tvorba AR aplikace pro Pedagogickou fakultu Univerzity Karlovy.",
            "Později jsem dostal možnost vést design tým při vývoji nového webu pro MŠMT. Byla to pro mě v té době jedna z největších zkušeností — nejen kvůli samotnému designu, ale hlavně kvůli týmové spolupráci, zodpovědnosti a nutnosti udržet směr u většího digitálního projektu.",
            "Během školy jsem také pracoval jako grafický designér v agentuře Greendot, kde jsem vytvářel digitální i tiskové materiály, menší návrhy webů, 2D grafiku a 3D vizuály pro web.",
            "Samostatně mimo Greendot jsem se později dostal také k návrhu pro sportovní platformu Sportelo, kde jsem pracoval na vizuálním směru, webu, rezervačním systému a aplikaci. Tenhle projekt mě posunul blíž k UX/UI a produktovému designu."
          ]
        },
        {
          "heading": "Dnes",
          "paragraphs": [
            "Dnes působím jako UX/UI designér ve Veevoy, softwarové agentuře zaměřené na custom vývoj digitálních produktů, často v oblasti healthcare a medicínských projektů.",
            "Pracuji na webových systémech, mobilních aplikacích, portálech, B2B nástrojích i design systémech. Kromě samotného návrhu obrazovek řeším strukturu, komponenty, prototypy, vizuální směr, komunikaci s klienty a spolupráci s vývojáři.",
            "Baví mě práce na produktech, které nejsou jednoduché na první pohled. Zdravotnické portály, finanční aplikace, interní systémy nebo B2B SaaS nástroje často vyžadují víc než jen hezké UI. Potřebují jasnou strukturu, klidné rozhraní, praktická rozhodnutí a design, který dává smysl i ve chvíli, kdy narazí na technickou realitu vývoje."
          ],
          "image": {
            "src": "/images/about/working.jpeg",
            "alt": "Můj pracovní stůl — notebook, foťák a sluchátka"
          }
        },
        {
          "heading": "Mimo obrazovky",
          "paragraphs": [
            "Mimo práci se rád hýbu a hledám rovnováhu mimo digitální svět. Deset let jsem hrál florbal a sport je pro mě pořád důležitá součást života. Dnes rád zajdu do fitka, na tenis, padel nebo si vyzkouším cokoliv, co mě dostane do pohybu.",
            "Baví mě cestovat a fotit zážitky, místa a momenty, které by jinak rychle zmizely. Fotka je pro mě další způsob, jak trénovat pozornost k detailu, kompozici, světlu a atmosféře.",
            "Velkou roli pro mě hraje i hudba. Poslouchám ji skoro při každé aktivitě — při práci, cestování, sportu i běžném dni. Pomáhá mi soustředit se, přepnout hlavu nebo jen vytvořit správnou náladu pro to, co právě dělám.",
            "Tyhle věci možná nejsou přímo UX/UI, ale ovlivňují to, jak přemýšlím, tvořím a vnímám svět kolem sebe."
          ]
        }
      ],
      "skills": {
        "skillsHeading": "Dovednosti",
        "toolsHeading": "Nástroje",
        "sectionLabel": "Dovednosti a nástroje"
      },
      "music": {
        "heading": "Alba, která mi hrají dokola"
      }
    },
    "home": {
      "selectedWork": "Vybrané práce",
      "kindWords": "Co o mně říkají",
      "thingsWorthSharing": "Co stojí za sdílení",
      "scrollLeft": "Posunout doleva",
      "scrollRight": "Posunout doprava",
      "services": {
        "heading": "Co dělám",
        "ctaLine": "Máte v hlavě projekt? Pojďme se domluvit.",
        "ctaButton": "Spojme se"
      }
    },
    "emailCta": {
      "kicker": "Spolupracujme"
    },
    "footer": {
      "designedBy": "Navrhl a postavil {name}",
      "prague": "Praha",
      "privacy": "Soukromí"
    },
    "contact": {
      "heading": "Pojďme vytvořit něco, co stojí za spuštění.",
      "intro": "Brief, spolupráce nebo jen rychlá otázka — napište mi. Čtu všechny zprávy a obvykle odpovídám během pár pracovních dnů.",
      "nameLabel": "Jméno",
      "namePlaceholder": "Vaše jméno",
      "emailLabel": "E-mail",
      "emailPlaceholder": "vy@domena.cz",
      "subjectLabel": "Předmět",
      "subjectPlaceholder": "Čeho se zpráva týká?",
      "messageLabel": "Zpráva",
      "messagePlaceholder": "Napište mi něco o projektu, timeline nebo čemkoliv důležitém.",
      "submit": "Odeslat zprávu",
      "sending": "Odesílám…",
      "consentPrefix": "Odesláním zprávy souhlasíte se ",
      "privacyLink": "Zásadami ochrany osobních údajů",
      "consentSuffix": ".",
      "errors": {
        "name": "Zadejte prosím své jméno.",
        "email": "Zadejte prosím svůj e-mail.",
        "emailInvalid": "Tento e-mail nevypadá správně.",
        "message": "Napište prosím krátkou zprávu."
      },
      "toast": {
        "success": "Díky — zpráva je na cestě.",
        "genericError": "Něco se pokazilo. Zkuste to prosím znovu.",
        "networkError": "Chyba sítě. Zkuste to prosím znovu."
      }
    }
  }
} as const;

export type Dictionary = (typeof dictionaries)["en"];
