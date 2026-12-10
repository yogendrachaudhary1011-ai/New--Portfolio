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
      "role": "UI/UX Designer · Junior Product Designer",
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
      "beforePlace": "Designer in",
      "place": "Kathmandu",
      "afterPlace": ".",
      "rest": [
        "Crafting B2B SaaS,",
        "responsive websites",
        "& mobile products."
      ],
      "meta": {
        "basedLabel": "Based",
        "based": "Kathmandu, Nepal",
        "focusLabel": "Focus",
        "focus": "B2B SaaS, Web & Mobile UI/UX, Design Systems",
        "languagesLabel": "Languages",
        "languages": "English, Nepali",
        "openForLabel": "Open for",
        "openFor": "Product Design Roles & Freelance"
      }
    },
    "work": {
      "filterAll": "All",
      "filterLabels": {
        "ux-ui": "UX/UI",
        "branding": "Branding"
      },
      "pageHeading": "A closer look at the work I’ve helped shape",
      "pageIntro": "Selected projects across B2B SaaS products, responsive websites, and mobile applications — with a focus on usability, structured workflows, and scalable design systems.",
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
        "heading": "Transforming complex problems into intuitive, functional, and visually cohesive digital experiences.",
        "paragraphs": [
          "I am Yogendra Chaudhary, a UI/UX Designer and Junior Product Designer based in Kathmandu, Nepal. My work spans B2B SaaS products, responsive websites, and mobile applications, with a strong focus on usability, structured workflows, and scalable design systems.",
          "Across data-heavy accounting modules, two-sided service marketplaces, and responsive web portals, I aim to make intricate user journeys feel calm, predictable, and easy to act on."
        ],
        "imageAlt": "Yogendra Chaudhary — design workspace"
      },
      "sections": [
        {
          "heading": "Experience",
          "paragraphs": [
            "UI/UX Design Intern at Aarawan Media & Tech | Kathmandu, Nepal (14 Jun – 17 Sep 2026). I contributed to interface design and refinement across team-based product projects, focusing on clarity, usability, and consistent interaction patterns.",
            "I supported usability testing and interface reviews, applying feedback to improve screen layouts and user flows, while collaborating closely with developers and the product team to communicate design decisions and ensure accurate implementation.",
            "I also created and refined reusable interface elements in Figma to keep visual language and interactions consistent across evolving product surfaces."
          ]
        },
        {
          "heading": "Product scope & craft",
          "paragraphs": [
            "In my product work, I design end-to-end flows—ranging from party management, purchasing, vouchers, fiscal-year closing, and role permissions in B2B SaaS tools, to puja, yatra, consultation, and multi-step university registration journeys.",
            "I pay close attention to system completeness: structured data tables, search and pagination, confirmation patterns for irreversible actions, and edge states including empty, pending, locked, and error views.",
            "Alongside Figma, Adobe Photoshop, Adobe Illustrator, and Canva, I incorporate AI tools such as Claude, ChatGPT, and Figma AI to support research synthesis, design documentation, content structure, and smoother developer handoff."
          ]
        },
        {
          "heading": "Education",
          "paragraphs": [
            "I am currently completing a Bachelor of Business Studies (4th year, running) at Makawanpur Multiple Campus in Hetauda, Makawanpur.",
            "Studying business fundamentals alongside UI/UX design gives me practical context around financial workflows, operational constraints, and stakeholder goals when designing software for real teams."
          ],
          "image": {
            "src": "/images/about/working.jpeg",
            "alt": "Design workspace — laptop and studio tools"
          }
        },
        {
          "heading": "Working together",
          "paragraphs": [
            "I am open to Junior Product Designer and UI/UX Designer roles as well as collaborative web, mobile, and B2B SaaS projects.",
            "You can explore my work at yogendrach.vercel.app, connect on LinkedIn (linkedin.com/in/yogendrach), call +977 9843688407, or write directly to yogendrachaudhary2061@gmail.com."
          ]
        }
      ],
      "skills": {
        "skillsHeading": "UI & UX Skills",
        "toolsHeading": "Delivery & AI Tools",
        "sectionLabel": "Skills and tools"
      },
      "music": {
        "heading": "Visual inspiration"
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
        "ctaLine": "Have a product or project in mind? Let’s talk.",
        "ctaButton": "Get in touch"
      }
    },
    "emailCta": {
      "kicker": "Let’s work together"
    },
    "footer": {
      "designedBy": "Designed and built by {name}",
      "prague": "Kathmandu",
      "privacy": "Privacy"
    },
    "contact": {
      "heading": "Let’s build something intuitive together.",
      "intro": "Open to UI/UX & Junior Product Design roles, B2B SaaS products, and web or mobile collaborations. Call +977 9843688407, email yogendrachaudhary2061@gmail.com, or send a note below.",
      "nameLabel": "Name",
      "namePlaceholder": "Your name",
      "emailLabel": "Email",
      "emailPlaceholder": "you@domain.com",
      "subjectLabel": "Subject",
      "subjectPlaceholder": "What’s it about?",
      "messageLabel": "Message",
      "messagePlaceholder": "Tell me a bit about the role, product, timeline, or anything useful.",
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
      "lastUpdated": "Last updated: 9 December 2026",
      "intro": "This page explains what personal information is collected when you use {name}’s portfolio website, why it is handled, and how you can request updates or deletion.",
      "dataControllerHeading": "Site owner & contact",
      "dataControllerPrefix": "{name}, a UI/UX & Junior Product Designer based in {location}. The simplest way to reach me is by email at ",
      "dataControllerSuffix": " or by phone at +977 9843688407.",
      "dataProcessedHeading": "What data is processed and why",
      "contactFormSubheading": "Contact form",
      "contactFormPara1BeforeLink": "When you submit the form on ",
      "contactFormPara1Mid": ", your name, email address, optional subject, and message are stored securely in Cloud Firestore so I can review and respond to your inquiry. You can also reach out directly via ",
      "contactFormPara1AfterEmail": ".",
      "contactFormLawfulBasis": "Details you submit are used strictly to reply to your inquiry or discuss potential product design work and collaboration opportunities. They are never sold, rented, or shared with third-party marketers.",
      "cookiesSubheading": "Cookies & browser storage",
      "cookiesBody": "This site runs without third-party analytics trackers, advertising pixels, or marketing cookies. Minimal browser storage is used only for basic interface preferences, while Firebase Authentication tokens are used exclusively for administrator sign-in.",
      "retentionHeading": "Retention",
      "retentionBody": "Messages sent via the contact form are kept only as long as needed to handle our conversation and reasonable follow-up, and can be deleted immediately upon request.",
      "rightsHeading": "Your choices",
      "rightsIntro": "At any time, you may:",
      "rightsItems": [
        "request confirmation of any contact message details stored from your submission;",
        "ask to correct or update your contact information;",
        "request permanent deletion of any messages you have sent;",
        "ask to end follow-up correspondence;"
      ],
      "rightsComplaintPrefix": "or verify removal directly via ",
      "rightsComplaintAuthority": "yogendrachaudhary2061@gmail.com",
      "rightsComplaintUrl": "mailto:yogendrachaudhary2061@gmail.com",
      "rightsContactPrefix": "To request access or deletion, simply email ",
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
      "role": "UI/UX डिजाइनर · जुनियर प्रोडक्ट डिजाइनर",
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
      "beforePlace": "डिजाइनर —",
      "place": "काठमाडौं",
      "afterPlace": "।",
      "rest": [
        "B2B SaaS, वेब र",
        "मोबाइल प्रोडक्टका",
        "सहज अनुभव बनाउँदै।"
      ],
      "meta": {
        "basedLabel": "स्थान",
        "based": "काठमाडौं, नेपाल",
        "focusLabel": "मुख्य क्षेत्र",
        "focus": "B2B SaaS, वेब र मोबाइल UI/UX, डिजाइन प्रणाली",
        "languagesLabel": "भाषाहरू",
        "languages": "नेपाली, अंग्रेजी",
        "openForLabel": "उपलब्धता",
        "openFor": "प्रोडक्ट डिजाइन र फ्रिल्यान्स"
      }
    },
    "work": {
      "filterAll": "सबै",
      "filterLabels": {
        "ux-ui": "UX/UI",
        "branding": "ब्रान्डिङ"
      },
      "pageHeading": "मैले आकार दिन मद्दत गरेका कामहरूको नजिकको झलक",
      "pageIntro": "B2B SaaS प्रोडक्ट, रेस्पोन्सिभ वेबसाइट र मोबाइल एप्लिकेसनका छानिएका परियोजनाहरू — उपयोगिता, व्यवस्थित कार्यप्रवाह र विस्तारयोग्य डिजाइन प्रणालीमा केन्द्रित।",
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
        "heading": "जटिल समस्यालाई सहज, व्यावहारिक र दृश्यात्मक रूपमा एकीकृत डिजिटल अनुभवमा रूपान्तरण गर्दै।",
        "paragraphs": [
          "म योगेन्द्र चौधरी, काठमाडौंमा रहेर काम गर्ने UI/UX डिजाइनर तथा जुनियर प्रोडक्ट डिजाइनर हुँ। मेरो काम B2B SaaS प्रोडक्ट, रेस्पोन्सिभ वेबसाइट र मोबाइल एप्लिकेसनहरूमा फैलिएको छ, जहाँ उपयोगिता, व्यवस्थित कार्यप्रवाह र विस्तारयोग्य डिजाइन प्रणालीमा विशेष ध्यान दिइन्छ।",
          "एकाउन्टिङ SaaS मोड्युल, दुई-पक्षीय सेवा मार्केटप्लेस र रेस्पोन्सिभ वेब पोर्टलहरूमा जटिल प्रयोगकर्ता यात्रालाई स्पष्ट, सहज र प्रयोगमैत्री बनाउनु मेरो मुख्य लक्ष्य हो।"
        ],
        "imageAlt": "योगेन्द्र चौधरी — डिजाइन कार्यडेस्क"
      },
      "sections": [
        {
          "heading": "अनुभव",
          "paragraphs": [
            "UI/UX Design Intern — Aarawan Media & Tech | काठमाडौं, नेपाल (१४ जुन – १७ सेप्टेम्बर २०२६)। टिम-आधारित प्रोडक्ट परियोजनाहरूमा स्पष्टता, उपयोगिता र एकरूप अन्तरक्रिया ढाँचामा केन्द्रित हुँदै इन्टरफेस डिजाइन र परिमार्जनमा योगदान गरें।",
            "मैले युजेबिलिटी परीक्षण र इन्टरफेस समीक्षामा सहयोग गर्दै प्राप्त सुझावअनुसार स्क्रिन लेआउट र युजर फ्लो सुधार गरें, साथै डिजाइन निर्णयहरू स्पष्ट रूपमा सञ्चार गर्न र सटीक कार्यान्वयनका लागि डेभलपर तथा प्रोडक्ट टिमसँग नजिकबाट सहकार्य गरें।",
            "सम्पूर्ण प्रोडक्ट अनुभवमा एकरूपता कायम राख्न Figma मा पुनः प्रयोग गर्न मिल्ने इन्टरफेस तत्वहरू निर्माण र परिमार्जन गरें।"
          ]
        },
        {
          "heading": "प्रोडक्ट अनुभव र कार्यशैली",
          "paragraphs": [
            "B2B SaaS एकाउन्टिङ प्रणाली, सेवा मार्केटप्लेस र विश्वविद्यालय वेबसाइटहरूमा मैले पार्टी म्यानेजमेन्ट, खरिद, भौचर, रोल र अनुमति, दर्ता फ्लो तथा दुई-पक्षीय बुकिङ यात्राहरू डिजाइन गरेको छु।",
            "संरचित डेटा तालिका, फिल्टर, पेजिनेसन, संवेदनशील कार्यका लागि कन्फर्मेसन ढाँचा र empty, pending, locked तथा error जस्ता सम्पूर्ण इन्टरफेस अवस्थाहरूमा मेरो विशेष ध्यान रहन्छ।",
            "Figma, Adobe Photoshop, Adobe Illustrator र Canva सँगै रिसर्च संश्लेषण, डिजाइन डकुमेन्टेसन, कन्टेन्ट संरचना र डेभलपर ह्यान्डअफका लागि Claude, ChatGPT र Figma AI जस्ता आधुनिक AI टुलहरूको प्रभावकारी उपयोग गर्छु।"
          ]
        },
        {
          "heading": "शिक्षा",
          "paragraphs": [
            "म हाल हेटौंडा, मकवानपुरस्थित मकवानपुर बहुमुखी क्याम्पस (Makawanpur Multiple Campus) मा Bachelor of Business Studies (चौथो वर्ष अध्ययनरत) पूरा गरिरहेको छु।",
            "व्यावसायिक अध्ययन र UI/UX डिजाइनको संयोजनले वास्तविक व्यवसायका वित्तीय कार्यप्रवाह र प्रयोगकर्ताको आवश्यकता बुझेर व्यावहारिक सफ्टवेयर डिजाइन गर्न मद्दत गर्दछ।"
          ],
          "image": {
            "src": "/images/about/working.jpeg",
            "alt": "डिजाइन कार्यडेस्क — ल्यापटप र टुलहरू"
          }
        },
        {
          "heading": "सहकार्य र सम्पर्क",
          "paragraphs": [
            "म UI/UX डिजाइनर तथा जुनियर प्रोडक्ट डिजाइनरको भूमिकाका साथै वेब, मोबाइल र SaaS सहकार्यका लागि उपलब्ध छु।",
            "सम्पर्कका लागि yogendrachaudhary2061@gmail.com मा इमेल वा +977 9843688407 मा कल गर्न, वा linkedin.com/in/yogendrach मा जोडिन सक्नुहुन्छ।"
          ]
        }
      ],
      "skills": {
        "skillsHeading": "UI र UX सीपहरू",
        "toolsHeading": "टुल र AI प्रविधि",
        "sectionLabel": "सीप र टुलहरू"
      },
      "music": {
        "heading": "भिजुअल प्रेरणा"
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
      "prague": "काठमाडौं",
      "privacy": "गोपनीयता"
    },
    "contact": {
      "heading": "सहज र उत्कृष्ट डिजिटल अनुभव सँगै निर्माण गरौं।",
      "intro": "UI/UX तथा जुनियर प्रोडक्ट डिजाइन अवसर, B2B SaaS वा वेब र मोबाइल सहकार्यका लागि — +977 9843688407 मा सम्पर्क गर्नुहोस्, yogendrachaudhary2061@gmail.com मा इमेल पठाउनुहोस् वा तल सन्देश लेख्नुहोस्।",
      "nameLabel": "नाम",
      "namePlaceholder": "तपाईंको नाम",
      "emailLabel": "इमेल",
      "emailPlaceholder": "you@domain.com",
      "subjectLabel": "विषय",
      "subjectPlaceholder": "सन्देश केको बारेमा हो?",
      "messageLabel": "सन्देश",
      "messagePlaceholder": "भूमिका, परियोजना, समयसीमा वा आवश्यक जानकारीबारे अलिकति लेख्नुहोस्।",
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
      "lastUpdated": "अन्तिम अद्यावधिक: ९ डिसेम्बर २०२६",
      "intro": "यो पृष्ठले {name} को पोर्टफोलियो वेबसाइट प्रयोग गर्दा कुन व्यक्तिगत जानकारी संकलन गरिन्छ, किन प्रयोग गरिन्छ र तपाईंले कसरी अद्यावधिक वा मेटाउन अनुरोध गर्न सक्नुहुन्छ भन्ने स्पष्ट पार्छ।",
      "dataControllerHeading": "वेबसाइट सञ्चालक र सम्पर्क",
      "dataControllerPrefix": "{name}, {location} मा रहेर काम गर्ने UI/UX तथा जुनियर प्रोडक्ट डिजाइनर। मलाई सम्पर्क गर्ने सबैभन्दा सरल माध्यम इमेल हो: ",
      "dataControllerSuffix": " वा फोन +977 9843688407।",
      "dataProcessedHeading": "कुन डेटा र किन प्रशोधन गरिन्छ",
      "contactFormSubheading": "सम्पर्क फारम",
      "contactFormPara1BeforeLink": "तपाईंले ",
      "contactFormPara1Mid": " पृष्ठमा फारम पठाउँदा, तपाईंको नाम, इमेल ठेगाना, वैकल्पिक विषय र सन्देश Cloud Firestore मा सुरक्षित रूपमा भण्डारण गरिन्छ ताकि म तपाईंको जिज्ञासा हेरेर जवाफ दिन सकूँ। तपाईं प्रत्यक्ष रूपमा ",
      "contactFormPara1AfterEmail": " मा पनि इमेल गर्न सक्नुहुन्छ।",
      "contactFormLawfulBasis": "पठाइएका विवरणहरू केवल तपाईंको जिज्ञासाको जवाफ दिन वा सम्भावित डिजाइन सहकार्यबारे संवाद गर्न मात्र प्रयोग गरिन्छन्। यी विवरण कहिल्यै तेस्रो पक्षलाई बिक्री वा साझा गरिँदैन।",
      "cookiesSubheading": "कुकीज र ब्राउजर स्टोरेज",
      "cookiesBody": "यो वेबसाइट तेस्रो-पक्ष एनालिटिक्स ट्र्याकर, विज्ञापन पिक्सेल वा मार्केटिङ कुकीज बिना नै चल्छ। न्यूनतम ब्राउजर स्टोरेज केवल आधारभूत इन्टरफेस प्राथमिकता सम्झन र Firebase Authentication टोकन प्रशासक लगइनका लागि मात्र प्रयोग हुन्छ।",
      "retentionHeading": "डेटा भण्डारण अवधि",
      "retentionBody": "सम्पर्क फारममार्फत पठाइएका सन्देशहरू हाम्रो संवाद व्यवस्थापन गर्न आवश्यक समयसम्म मात्र राखिन्छन् र अनुरोध गरेमा तुरुन्तै मेटाइन्छन्।",
      "rightsHeading": "तपाईंका विकल्पहरू",
      "rightsIntro": "तपाईं जुनसुकै बेला:",
      "rightsItems": [
        "आफूले पठाएको सन्देशको विवरणबारे जानकारी लिन सक्नुहुन्छ;",
        "अशुद्ध सम्पर्क जानकारी सच्याउन अनुरोध गर्न सक्नुहुन्छ;",
        "आफूले पठाएका सन्देशहरू स्थायी रूपमा मेटाउन अनुरोध गर्न सक्नुहुन्छ;",
        "आगामी संवाद रोक्न आग्रह गर्न सक्नुहुन्छ;"
      ],
      "rightsComplaintPrefix": "वा प्रत्यक्ष रूपमा पुष्टि गर्न इमेल गर्न सक्नुहुन्छ: ",
      "rightsComplaintAuthority": "yogendrachaudhary2061@gmail.com",
      "rightsComplaintUrl": "mailto:yogendrachaudhary2061@gmail.com",
      "rightsContactPrefix": "यीमध्ये कुनै पनि अनुरोधका लागि इमेल गर्नुहोस्: ",
      "rightsContactSuffix": "।",
      "changesHeading": "परिवर्तनहरू",
      "changesBody": "यो नीति समय-समयमा अद्यावधिक हुन सक्छ। शीर्षमा रहेको “अन्तिम अद्यावधिक” मितिले हालको संस्करण जनाउँछ।"
    }
  }
} as const;

export type Dictionary = (typeof dictionaries)["en"];
