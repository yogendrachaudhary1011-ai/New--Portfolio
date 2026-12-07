import type { Locale } from "./types";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALES: Locale[] = ["en", "ne"];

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
      "back": "Personal",
      "empty": "Nothing here yet.",
      "filters": {
        "all": "All",
        "sport": "Sport",
        "people": "People",
        "nature": "Nature & Urban",
        "product": "Product",
        "other": "Other"
      }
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
        "languages": "English, Nepali",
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
      "moreProjects": "More projects",
      "viewProject": "view project",
      "comingSoon": "Soon",
      "metaLabels": {
        "scope": "Scope",
        "role": "Role",
        "client": "Client",
        "year": "Year"
      },
      "comparisonDefaults": {
        "before": "Before",
        "after": "After"
      }
    },
    "articles": {
      "moreArticles": "More articles"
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
      "playSlideshow": "Play slideshow",
      "pauseSlideshow": "Pause slideshow",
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
    },
    "privacy": {
      "eyebrow": "Legal",
      "title": "Privacy Policy",
      "lastUpdated": "Last updated: 2 May 2026",
      "intro": "This page explains what personal data is collected when you use {name}’s portfolio site, why it is processed, and what your rights are under the EU General Data Protection Regulation (Regulation (EU) 2016/679, “GDPR”).",
      "dataControllerHeading": "Data controller",
      "dataControllerPrefix": "{name}, an independent designer based in {location}. The simplest way to reach me is by email at ",
      "dataControllerSuffix": ".",
      "dataProcessedHeading": "What data is processed and why",
      "contactFormSubheading": "Contact form",
      "contactFormPara1BeforeLink": "When you submit the form on ",
      "contactFormPara1Mid": ", your name, email address, optional subject, and message are stored securely in Cloud Firestore so I can review and respond to your inquiry. You can also reach out directly via ",
      "contactFormPara1AfterEmail": ".",
      "contactFormLawfulBasis": "The lawful basis for email correspondence is legitimate interest (Art. 6(1)(f) GDPR) — you actively initiated contact, and only the data necessary to reply is processed. If the conversation moves toward a possible engagement, processing for that conversation falls under Art. 6(1)(b) (steps prior to entering a contract).",
      "cookiesSubheading": "Cookies & tracking",
      "cookiesBody": "This site runs without third-party analytics beacons, tracking pixels, or advertising cookies. Minimal browser storage is used only to remember whether the opening intro has been seen and your selected language preference, while Firebase Authentication cookies/tokens are used solely for administrator sign-in.",
      "retentionHeading": "Retention",
      "retentionBody": "Messages sent via email are kept as long as needed to handle our conversation and any reasonable follow-up, and no longer than 24 months from the last interaction — unless a contractual or legal obligation requires longer retention. You can ask for earlier deletion at any time.",
      "rightsHeading": "Your rights",
      "rightsIntro": "Under the GDPR you have the right to:",
      "rightsItems": [
        "access the data I hold about you;",
        "have inaccurate data corrected;",
        "request deletion (“right to be forgotten”);",
        "restrict or object to processing;",
        "receive your data in a portable format;"
      ],
      "rightsComplaintPrefix": "lodge a complaint with the Czech supervisory authority, ",
      "rightsComplaintAuthority": "Úřad pro ochranu osobních údajů",
      "rightsComplaintUrl": "https://uoou.gov.cz",
      "rightsContactPrefix": "To exercise any of these rights, email ",
      "rightsContactSuffix": ".",
      "changesHeading": "Changes",
      "changesBody": "This policy may be updated from time to time. The “Last updated” date at the top reflects the current version."
    }
  },
  "ne": {
    "nav": {
      "work": "कामहरू",
      "personal": "व्यक्तिगत",
      "about": "मेरो बारेमा",
      "contact": "सम्पर्क गर्नुहोस्",
      "role": "डिजिटल प्रोडक्ट डिजाइनर",
      "openMenu": "मेनु खोल्नुहोस्",
      "closeMenu": "मेनु बन्द गर्नुहोस्"
    },
    "personal": {
      "eyebrow": "ब्रिफ बाहिर",
      "title": "व्यक्तिगत परियोजनाहरू, प्रयोगहरू,\nर स्व-प्रेरित सिर्जनाहरू।",
      "lede": "कुनै औपचारिक ब्रिफ बिनाका परियोजनाहरू। जिज्ञासा, प्रयोग र सिर्जनाको आनन्दका लागि बनाइएका कामहरू।",
      "enter": "हेर्नुहोस्",
      "pieces": "कृतिहरू",
      "back": "व्यक्तिगत",
      "empty": "यहाँ अहिलेसम्म केही छैन।",
      "filters": {
        "all": "सबै",
        "sport": "खेलकुद",
        "people": "मानिसहरू",
        "nature": "प्रकृति र शहर",
        "product": "प्रोडक्ट",
        "other": "अन्य"
      }
    },
    "hero": {
      "beforePlace": "डिजाइनर — कार्यस्थल",
      "place": "प्राग",
      "afterPlace": "।",
      "rest": [
        "स्पष्टता र मौलिकताका साथ",
        "डिजिटल प्रोडक्ट, वेबसाइट",
        "र डिजाइन प्रणाली निर्माण गर्दै।"
      ],
      "meta": {
        "basedLabel": "स्थान",
        "based": "प्राग, चेकिया",
        "focusLabel": "मुख्य क्षेत्र",
        "focus": "प्रोडक्ट UX/UI, डिजाइन प्रणाली",
        "languagesLabel": "भाषाहरू",
        "languages": "नेपाली, अंग्रेजी",
        "openForLabel": "उपलब्धता",
        "openFor": "साना फ्रिल्यान्स परियोजनाहरू"
      }
    },
    "work": {
      "filterAll": "सबै",
      "filterLabels": {
        "ux-ui": "UX/UI",
        "branding": "ब्रान्डिङ"
      },
      "pageHeading": "मैले आकार दिन मद्दत गरेका कामहरूको नजिकको झलक",
      "pageIntro": "प्रोडक्ट डिजाइन, वेबसाइट, डिजाइन प्रणाली र ब्रान्ड-केन्द्रित अनुभवहरूका छानिएका परियोजनाहरू — स्वतन्त्र रूपमा तथा एजेन्सी टिमहरूसँग।",
      "moreProjects": "थप परियोजनाहरू",
      "viewProject": "परियोजना हेर्नुहोस्",
      "comingSoon": "छिट्टै",
      "metaLabels": {
        "scope": "कार्यक्षेत्र",
        "role": "भूमिका",
        "client": "क्लाइन्ट",
        "year": "वर्ष"
      },
      "comparisonDefaults": {
        "before": "पहिले",
        "after": "पछि"
      }
    },
    "articles": {
      "moreArticles": "थप लेखहरू"
    },
    "about": {
      "intro": {
        "heading": "म स्पष्टता, मौलिकता र वास्तविक उपयोगितामा केन्द्रित डिजिटल प्रोडक्टहरू डिजाइन गर्छु।",
        "paragraphs": [
          "म प्रागमा रहेर काम गर्ने UX/UI डिजाइनर हुँ। दृश्य रूपमा मात्र आकर्षक नभई व्यावहारिक रूपमा पनि सहज चल्ने वेबसाइट, एप्लिकेसन, डिजाइन प्रणाली र भिजुअल दिशा तयार पार्नु मेरो काम हो।",
          "वेबसाइटमार्फत मेरो डिजिटल प्रोडक्ट डिजाइन यात्रा सुरु भयो। हाईस्कुलमा मैले फ्रन्टएन्ड डेभलपमेन्टबाट सुरु गरेको थिएँ, तर बिस्तारै मलाई कोडिङभन्दा डिजाइन — इन्टरफेस कस्तो देखिनुपर्छ, प्रयोगकर्ता कसरी अघि बढ्छन् र प्रोडक्ट प्रयोग गरिसकेपछि कस्तो अनुभूति रहन्छ भन्ने कुरामा बढी रुचि जाग्न थाल्यो।"
        ],
        "imageAlt": "डेस्कमा काम गर्दै क्रिस्टियान"
      },
      "sections": [
        {
          "heading": "वेबसाइटदेखि 3D हुँदै UX/UI सम्म",
          "paragraphs": [
            "डिजाइनतर्फको मेरो यात्रा पूर्ण रूपमा सिधा थिएन। हाईस्कुलको समयमा वेबसाइटसँगै मैले 3D ग्राफिक्समा धेरै समय बिताएँ, र केही समय त 3D नै मेरो मुख्य करियर बन्नेछ भन्ने सोचेको थिएँ। बिस्तारै यो वेब डिजाइन, भिजुअल कम्युनिकेसन र डिजिटल प्रोडक्टहरूसँग अझ नजिकबाट जोडिन थाल्यो।",
            "मैले भिजुअल आइडेन्टिटी, लोगो, ग्राफिक सामग्री, फोटोग्राफी, मोसन डिजाइन र फोटो पोस्ट-प्रोडक्सन पनि अन्वेषण गरें। आज म यी विधालाई अलग-अलग संसारका रूपमा देख्दिनँ। बरु यिनले मलाई डिजाइनलाई अझ फराकिलो दृष्टिकोणले हेर्न मद्दत गर्छन् — केवल इन्टरफेस मात्र होइन, कार्यक्षमता, भिजुअल पहिचान, वातावरण र सूक्ष्म विवरणको संगमका रूपमा।",
            "आज 3D मेरो लागि व्यावसायिक मुख्य क्षेत्रभन्दा पनि पूरक र व्यक्तिगत सिर्जनात्मक विधा बनेको छ, तर म अझै पनि यसमा रमाउँदै फर्किन्छु। अन्य भिजुअल प्रयोगहरूले पनि क्लाइन्टको कामबाहेक सिर्जना गर्ने उत्साह जीवित राख्न मद्दत गर्छन्।"
          ]
        },
        {
          "heading": "सुरुवाती अनुभवहरू",
          "paragraphs": [
            "अध्ययनकै क्रममा मैले कामका सुरुवाती अवसरहरू प्राप्त गरें। सन् २०२२ मा Akkodis Czech Republic को वेबसाइट र रियल इस्टेट प्लेटफर्म Gaudi.cz जस्ता परियोजनामा काम गरें। चार्ल्स युनिभर्सिटीको शिक्षा संकायका लागि AR एप्लिकेसन डिजाइन गर्नु मेरो सुरुवाती UI अनुभवमध्ये एक थियो।",
            "पछि मैले शिक्षा, युवा तथा खेलकुद मन्त्रालयको नयाँ वेबसाइट निर्माणका क्रममा डिजाइन टिमको नेतृत्व गर्ने अवसर पाएँ। त्यो समयमा डिजाइन मात्र होइन, टिमवर्क, जिम्मेवारी र ठूलो डिजिटल परियोजनामा स्पष्ट दिशा कायम राख्ने अनुभव मेरो लागि निकै महत्त्वपूर्ण रह्यो।",
            "पढाइको समयमा मैले Greendot एजेन्सीमा ग्राफिक डिजाइनरका रूपमा पनि काम गरें, जहाँ डिजिटल र प्रिन्ट सामग्री, साना वेबसाइट डिजाइन, 2D ग्राफिक्स र वेबका लागि 3D भिजुअलहरू तयार पारें।",
            "Greendot बाहेक स्वतन्त्र रूपमा मैले पछि खेलकुद प्लेटफर्म Sportelo का लागि भिजुअल दिशा, वेबसाइट, बुकिङ प्रणाली र मोबाइल एपको डिजाइनमा काम गरें। त्यो परियोजनाले मलाई UX/UI र प्रोडक्ट डिजाइनतर्फ अझ नजिक ल्यायो।"
          ]
        },
        {
          "heading": "आजको दिन",
          "paragraphs": [
            "हाल म Veevoy मा UX/UI डिजाइनरका रूपमा कार्यरत छु — यो विशेषगरी स्वास्थ्य सेवा र मेडिकल क्षेत्रका कस्टम डिजिटल प्रोडक्ट विकासमा केन्द्रित सफ्टवेयर एजेन्सी हो।",
            "म वेब सिस्टम, मोबाइल एप्लिकेसन, पोर्टल, B2B टुल र डिजाइन प्रणालीहरूमा काम गर्छु। स्क्रिन डिजाइन गर्नुका साथै संरचना, कम्पोनेन्ट, प्रोटोटाइप, भिजुअल दिशा, क्लाइन्ट संवाद र डेभलपरहरूसँगको सहकार्यमा पनि सक्रिय रहन्छु।",
            "पहिलो नजरमा जटिल देखिने प्रोडक्टहरूमा काम गर्न मलाई मन पर्छ। हेल्थकेयर पोर्टल, वित्तीय एप्लिकेसन, आन्तरिक प्रणाली वा B2B SaaS टुलहरूलाई आकर्षक UI मात्र होइन — स्पष्ट संरचना, शान्त इन्टरफेस, व्यावहारिक निर्णय र विकासको प्राविधिक यथार्थसँग मेल खाने डिजाइन चाहिन्छ।"
          ],
          "image": {
            "src": "/images/about/working.jpeg",
            "alt": "मेरो कार्यडेस्क — ल्यापटप, क्यामेरा र हेडफोन"
          }
        },
        {
          "heading": "स्क्रिनभन्दा बाहिर",
          "paragraphs": [
            "कामबाहेक म सक्रिय रहन र डिजिटल संसारबाहिर सन्तुलन खोज्न मन पराउँछु। मैले दश वर्षसम्म फ्लोरबल खेलें र खेलकुद अझै पनि मेरो जीवनको महत्त्वपूर्ण हिस्सा हो। आजकल म जिम जाने, टेनिस वा प्याडल खेल्ने तथा शरीर चलायमान राख्ने हरेक गतिविधिमा रमाउँछु।",
            "मलाई यात्रा गर्न र नत्र छिट्टै हराएर जाने अनुभव, स्थान र क्षणहरूलाई क्यामेरामा कैद गर्न मन पर्छ। फोटोग्राफी मेरो लागि सूक्ष्म विवरण, कम्पोजिसन, प्रकाश र वातावरणप्रतिको ध्यान अभ्यास गर्ने अर्को माध्यम हो।",
            "संगीतले पनि मेरो जीवनमा ठूलो भूमिका खेल्छ। काम गर्दा, यात्रा गर्दा, खेलकुद गर्दा वा सामान्य दिन बिताउँदा — लगभग हरेक गतिविधिमा म संगीत सुन्छु। यसले ध्यान केन्द्रित गर्न, मन ताजा राख्न वा कामअनुसारको सही मुड सिर्जना गर्न मद्दत गर्छ।",
            "यी कुराहरू प्रत्यक्ष रूपमा UX/UI सँग नजोडिए पनि, यिनले मेरो सोच, सिर्जना र संसारलाई हेर्ने दृष्टिकोणलाई गहिरो प्रभाव पार्छन्।"
          ]
        }
      ],
      "skills": {
        "skillsHeading": "सीपहरू",
        "toolsHeading": "टुलहरू",
        "sectionLabel": "सीप र टुलहरू"
      },
      "music": {
        "heading": "दोहोरिएर सुन्ने एल्बमहरू"
      }
    },
    "home": {
      "selectedWork": "छानिएका कामहरू",
      "kindWords": "प्रशंसाका शब्दहरू",
      "thingsWorthSharing": "साझा गर्न लायक लेखहरू",
      "scrollLeft": "बायाँ स्क्रोल गर्नुहोस्",
      "scrollRight": "दायाँ स्क्रोल गर्नुहोस्",
      "playSlideshow": "स्लाइडशो चलाउनुहोस्",
      "pauseSlideshow": "स्लाइडशो रोक्नुहोस्",
      "services": {
        "heading": "म के गर्छु",
        "ctaLine": "मनमा कुनै परियोजना छ? कुराकानी गरौं।",
        "ctaButton": "सम्पर्क गर्नुहोस्"
      }
    },
    "emailCta": {
      "kicker": "सँगै काम गरौं"
    },
    "footer": {
      "designedBy": "{name} द्वारा डिजाइन र निर्माण गरिएको",
      "prague": "प्राग",
      "privacy": "गोपनीयता"
    },
    "contact": {
      "heading": "प्रकाशन योग्य उत्कृष्ट काम सँगै निर्माण गरौं।",
      "intro": "परियोजना ब्रिफ, सहकार्य वा छोटो प्रश्नका लागि — सन्देश पठाउनुहोस्। म सबै सन्देश पढ्छु र सामान्यतया केही कार्यदिनभित्र जवाफ दिन्छु।",
      "nameLabel": "नाम",
      "namePlaceholder": "तपाईंको नाम",
      "emailLabel": "इमेल",
      "emailPlaceholder": "you@domain.com",
      "subjectLabel": "विषय",
      "subjectPlaceholder": "सन्देश केको बारेमा हो?",
      "messageLabel": "सन्देश",
      "messagePlaceholder": "परियोजना, समयसीमा वा आवश्यक जानकारीबारे अलिकति लेख्नुहोस्।",
      "submit": "सन्देश पठाउनुहोस्",
      "sending": "पठाउँदै छ…",
      "consentPrefix": "यो सन्देश पठाएर तपाईं मेरो ",
      "privacyLink": "गोपनीयता नीति",
      "consentSuffix": " सँग सहमत हुनुहुन्छ।",
      "errors": {
        "name": "कृपया आफ्नो नाम लेख्नुहोस्।",
        "email": "कृपया आफ्नो इमेल ठेगाना लेख्नुहोस्।",
        "emailInvalid": "यो इमेल ठेगाना मिलेको जस्तो देखिँदैन।",
        "message": "कृपया छोटो सन्देश लेख्नुहोस्।"
      },
      "toast": {
        "success": "धन्यवाद — तपाईंको सन्देश पठाइयो।",
        "genericError": "केही त्रुटि भयो। कृपया फेरि प्रयास गर्नुहोस्।",
        "networkError": "नेटवर्क समस्या देखियो। कृपया फेरि प्रयास गर्नुहोस्।"
      }
    },
    "privacy": {
      "eyebrow": "कानुनी जानकारी",
      "title": "गोपनीयता नीति",
      "lastUpdated": "अन्तिम अद्यावधिक: २ मे २०२६",
      "intro": "यो पृष्ठले {name} को पोर्टफोलियो वेबसाइट प्रयोग गर्दा कुन व्यक्तिगत डेटा संकलन गरिन्छ, किन प्रशोधन गरिन्छ र EU General Data Protection Regulation (GDPR) अन्तर्गत तपाईंका अधिकारहरू के-के छन् भन्ने स्पष्ट पार्छ।",
      "dataControllerHeading": "डेटा नियन्त्रक",
      "dataControllerPrefix": "{name}, {location} मा रहेर काम गर्ने स्वतन्त्र डिजाइनर। मलाई सम्पर्क गर्ने सबैभन्दा सरल माध्यम इमेल हो: ",
      "dataControllerSuffix": "।",
      "dataProcessedHeading": "कुन डेटा र किन प्रशोधन गरिन्छ",
      "contactFormSubheading": "सम्पर्क फारम",
      "contactFormPara1BeforeLink": "तपाईंले ",
      "contactFormPara1Mid": " पृष्ठमा फारम पठाउँदा, तपाईंको नाम, इमेल ठेगाना, वैकल्पिक विषय र सन्देश Cloud Firestore मा सुरक्षित रूपमा भण्डारण गरिन्छ ताकि म तपाईंको जिज्ञासा हेरेर जवाफ दिन सकूँ। तपाईं प्रत्यक्ष रूपमा ",
      "contactFormPara1AfterEmail": " मा पनि इमेल गर्न सक्नुहुन्छ।",
      "contactFormLawfulBasis": "इमेल संवादको कानुनी आधार वैध हित (GDPR Art. 6(1)(f)) हो — तपाईंले स्वयं सम्पर्क सुरु गर्नुभएको छ र जवाफ दिन आवश्यक डेटा मात्र प्रशोधन गरिन्छ। यदि संवाद सम्भावित सहकार्यतर्फ अघि बढ्छ भने, त्यस्तो प्रशोधन Art. 6(1)(b) (सम्झौता अघिका चरणहरू) अन्तर्गत पर्छ।",
      "cookiesSubheading": "कुकीज र ट्र्याकिङ",
      "cookiesBody": "यो वेबसाइट तेस्रो-पक्ष एनालिटिक्स, ट्र्याकिङ पिक्सेल वा विज्ञापन कुकीज बिना नै चल्छ। न्यूनतम ब्राउजर स्टोरेज केवल सुरुवाती एनिमेसन देखिएको छ कि छैन र तपाईंले छान्नुभएको भाषा सम्झन मात्र प्रयोग हुन्छ, जबकि Firebase Authentication कुकीज/टोकन प्रशासक लगइनका लागि मात्र प्रयोग गरिन्छ।",
      "retentionHeading": "डेटा भण्डारण अवधि",
      "retentionBody": "हाम्रो संवाद र उचित फलो-अप व्यवस्थापन गर्न आवश्यक समयसम्म, र पछिल्लो संवादको मितिबाट बढीमा २४ महिनासम्म मात्र सन्देशहरू सुरक्षित राखिन्छ — जबसम्म कुनै कानुनी वा सम्झौतागत दायित्वले लामो समय राख्न आवश्यक नपरोस्। तपाईं जुनसुकै बेला समयअघि नै मेटाउन अनुरोध गर्न सक्नुहुन्छ।",
      "rightsHeading": "तपाईंका अधिकारहरू",
      "rightsIntro": "GDPR अन्तर्गत तपाईंसँग निम्न अधिकारहरू छन्:",
      "rightsItems": [
        "मसँग रहेको तपाईंको डेटामा पहुँच पाउने;",
        "अशुद्ध डेटा सच्याउने;",
        "डेटा मेटाउन अनुरोध गर्ने (“बिर्सिने अधिकार”);",
        "प्रशोधन सीमित गर्ने वा आपत्ति जनाउने;",
        "पोर्टेबल ढाँचामा आफ्नो डेटा प्राप्त गर्ने;"
      ],
      "rightsComplaintPrefix": "चेक सुपरभाइजरी निकायमा उजुरी दर्ता गर्ने, ",
      "rightsComplaintAuthority": "Úřad pro ochranu osobních údajů",
      "rightsComplaintUrl": "https://uoou.gov.cz",
      "rightsContactPrefix": "यीमध्ये कुनै पनि अधिकार प्रयोग गर्न इमेल गर्नुहोस्: ",
      "rightsContactSuffix": "।",
      "changesHeading": "परिवर्तनहरू",
      "changesBody": "यो नीति समय-समयमा अद्यावधिक हुन सक्छ। शीर्षमा रहेको “अन्तिम अद्यावधिक” मितिले हालको संस्करण जनाउँछ।"
    }
  }
} as const;

export type Dictionary = (typeof dictionaries)["en"];
