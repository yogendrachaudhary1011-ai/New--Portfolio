import { galleries } from "./galleries";
import type { Localized, Project } from "./types";

export const CASE_STUDY_COMING_LABEL: Localized<string> = {"en":"Soon","ne":"छिट्टै"};

const rawProjects: Omit<Project, "gallery">[] = [
  {
    "slug": "boldideas",
    "tags": [
      "branding"
    ],
    "title": "Boldideas consulting",
    "category": "Branding",
    "tileDescription": {
      "en": "Brand direction for a consulting studio turning bold ideas into products.",
      "ne": "साहसी विचारहरूलाई प्रोडक्टमा रूपान्तरण गर्ने कन्सल्टिङ स्टुडियोका लागि ब्रान्ड दिशा।"
    },
    "year": "2026",
    "image": "/images/boldideas/thumbnails/boldideas-01.png",
    "imageAlt": "Boldideas consulting — visual direction",
    "aspect": "tall",
    "featured": true,
    "tileOnly": true,
    "caseStudyComing": true,
    "showreel": [
      "/images/boldideas/thumbnails/boldideas-01.png",
      "/images/boldideas/thumbnails/boldideas-02.png",
      "/images/boldideas/thumbnails/boldideas-03.png",
      "/images/boldideas/thumbnails/boldideas-04.png",
      "/images/boldideas/thumbnails/boldideas-05.png",
      "/images/boldideas/thumbnails/boldideas-06.png",
      "/images/boldideas/thumbnails/boldideas-07.png",
      "/images/boldideas/thumbnails/boldideas-08.png",
      "/images/boldideas/thumbnails/boldideas-09.png",
      "/images/boldideas/thumbnails/boldideas-10.png"
    ],
    "summary": {
      "en": "Brand and digital direction for Boldideas consulting.",
      "ne": "Boldideas consulting का लागि ब्रान्ड र डिजिटल दिशा।"
    },
    "role": "Brand & UX/UI designer",
    "client": "Boldideas consulting",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "ne": "सारांश"
        },
        "body": {
          "en": [
            "Boldideas consulting is a studio that helps clients turn bold ideas into real products. The project covered the visual direction and digital presentation of the brand."
          ],
          "ne": [
            "Boldideas consulting क्लाइन्टहरूलाई साहसी विचारहरूलाई वास्तविक प्रोडक्टमा बदल्न मद्दत गर्ने स्टुडियो हो। यस परियोजनामा ब्रान्डको भिजुअल दिशा र डिजिटल प्रस्तुति समेटिएको थियो।"
          ]
        }
      }
    ]
  },
  {
    "slug": "eqvista",
    "title": "Eqvista",
    "category": "Mobile app design",
    "tileDescription": {
      "en": "Mobile app design for an equity management platform, focused on clarity, dashboards and financial data.",
      "ne": "स्पष्टता, ड्यासबोर्ड र वित्तीय डेटामा केन्द्रित इक्विटी व्यवस्थापन प्लेटफर्मका लागि मोबाइल एप डिजाइन।"
    },
    "tags": [
      "ux-ui"
    ],
    "year": "2025–2026",
    "image": "/images/eqvista/eqvista_thumbnail.jpg",
    "imageAlt": "Eqvista cap-table interface",
    "featured": true,
    "summary": {
      "en": "Designing a mobile app for an equity management platform",
      "ne": "इक्विटी व्यवस्थापन प्लेटफर्मका लागि मोबाइल एप डिजाइन"
    },
    "role": "UX/UI designer",
    "client": "Eqvista",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "ne": "सारांश"
        },
        "body": {
          "en": [
            "Eqvista is a platform focused on equity management, cap tables, company valuations, and shareholder-related workflows. The client already had an existing web platform, a defined visual identity, and a clear set of product features. The goal of the project was to design a mobile app that would naturally extend their existing digital product ecosystem.",
            "I worked on the project as a UX/UI designer. My role included designing the mobile interface, joining online client meetings, and collaborating closely with the developer to make sure the design was not only visually consistent, but also clear and practical to implement."
          ],
          "ne": [
            "Eqvista इक्विटी व्यवस्थापन, क्याप टेबल, कम्पनी मूल्याङ्कन र शेयरधारकसँग सम्बन्धित कार्यप्रवाहमा केन्द्रित प्लेटफर्म हो। क्लाइन्टसँग पहिले नै वेब प्लेटफर्म, परिभाषित भिजुअल पहिचान र स्पष्ट प्रोडक्ट सुविधाहरू थिए। यसै डिजिटल इकोसिस्टमलाई स्वाभाविक रूपमा विस्तार गर्ने मोबाइल एप डिजाइन गर्नु परियोजनाको लक्ष्य थियो।",
            "मैले यस परियोजनामा UX/UI डिजाइनरका रूपमा काम गरें — मोबाइल इन्टरफेस डिजाइन गर्ने, अनलाइन क्लाइन्ट बैठकहरूमा सहभागी हुने र डिजाइन दृश्य रूपमा एकरूप मात्र नभई विकासका लागि पनि स्पष्ट र व्यावहारिक होस् भनी डेभलपरसँग नजिकबाट सहकार्य गर्ने काम गरें।"
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "ne": "चुनौती"
        },
        "body": {
          "en": [
            "The main challenge was the tight timeline. The app had to be designed quickly, without room for a long discovery phase or a full product redesign. This meant I had to understand the product fast, identify which parts of the web platform were essential for the app, and translate them into a mobile experience as efficiently as possible.",
            "The goal was not to redesign the product from scratch. The priority was to keep the experience aligned with Eqvista’s existing web platform, respect the brand guidelines, and create a mobile interface that would feel familiar, trustworthy, and easy to navigate.",
            "Another important challenge was the nature of the product itself. Equity management, valuations, and financial data require clarity, precision, and trust. The interface had to help users understand key information quickly, navigate complex workflows, and take action without unnecessary friction."
          ],
          "ne": [
            "मुख्य चुनौती कडा समयसीमा थियो। लामो खोज चरण वा पूर्ण रिडिजाइन बिना नै एप छिटो डिजाइन गर्नुपर्ने थियो। त्यसैले प्रोडक्टलाई छिटो बुझेर वेब प्लेटफर्मका मुख्य भागहरू पहिचान गरी मोबाइल अनुभवमा रूपान्तरण गर्नुपर्‍यो।",
            "लक्ष्य प्रोडक्टलाई शून्यबाट बदल्नु थिएन, बरु Eqvista को विद्यमान वेब प्लेटफर्म र ब्रान्ड निर्देशिकासँग मेल खाने, परिचित, भरपर्दो र नेभिगेट गर्न सहज मोबाइल इन्टरफेस तयार गर्नु थियो।",
            "इक्विटी व्यवस्थापन र वित्तीय डेटाको प्रकृतिले नै उच्च स्पष्टता, शुद्धता र विश्वासको माग गर्छ। प्रयोगकर्ताले मुख्य जानकारी छिट्टै बुझ्न र अनावश्यक झन्झट बिना काम गर्न सक्ने इन्टरफेस आवश्यक थियो।"
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "ne": "दृष्टिकोण"
        },
        "body": {
          "en": [
            "I started from Eqvista’s existing web platform and brand guidelines. Instead of creating a completely new visual direction, I focused on translating the core product logic and key features into a mobile-first interface that would feel like a natural extension of the existing platform.",
            "My focus was on clean screen structure, readable financial data, consistent components, and simple navigation. For a complex financial product, the interface should reduce complexity rather than add to it. I kept the design clear, functional, and visually calm, so users could focus on the information and actions that matter.",
            "The project also involved close communication with the client. Through online meetings, we were able to validate the direction, respond to feedback, and keep the project moving. I also worked closely with the developer throughout the process to make sure screens, states, and components were clear from an implementation perspective."
          ],
          "ne": [
            "मैले Eqvista को विद्यमान वेब प्लेटफर्म र ब्रान्ड निर्देशिकाबाट सुरु गरें। पूर्णतः नयाँ भिजुअल दिशा बनाउनुको सट्टा मुख्य प्रोडक्ट तर्क र सुविधाहरूलाई मोबाइल-फर्स्ट इन्टरफेसमा रूपान्तरण गरें।",
            "स्वच्छ स्क्रिन संरचना, पढ्न सजिलो वित्तीय डेटा, एकरूप कम्पोनेन्ट र सरल नेभिगेसनमा ध्यान केन्द्रित गरियो। जटिल वित्तीय प्रोडक्टमा इन्टरफेसले जटिलता घटाउनुपर्छ, बढाउन होइन — त्यसैले डिजाइनलाई शान्त र कार्यमूलक राखियो।",
            "अनलाइन बैठकहरूमार्फत क्लाइन्टसँग निरन्तर संवाद गर्दै दिशा प्रमाणित गरियो र डेभलपरसँग मिलेर प्रत्येक स्क्रिन, स्टेट र कम्पोनेन्ट कार्यान्वयनका लागि स्पष्ट बनाइयो।"
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "ne": "परिणाम"
        },
        "body": {
          "en": [
            "The result was a complete mobile app design that extends Eqvista’s digital product experience beyond the web platform. The app follows the existing brand, supports the core product functionality, and adapts it into a mobile experience focused on clarity, consistency, and usability.",
            "The project shows how a complex financial product can be translated into a mobile interface within a tight timeline by working efficiently with existing product patterns, brand guidelines, and close collaboration between design and development.",
            "The app is now live and available to download on the App Store."
          ],
          "ne": [
            "परिणामस्वरूप वेब प्लेटफर्मभन्दा बाहिर Eqvista को डिजिटल अनुभव विस्तार गर्ने पूर्ण मोबाइल एप डिजाइन तयार भयो। एपले विद्यमान ब्रान्ड पहिचान कायम राख्दै स्पष्टता, एकरूपता र उपयोगितामा केन्द्रित मोबाइल अनुभव प्रदान गर्छ।",
            "विद्यमान ढाँचा, ब्रान्ड निर्देशिका र डिजाइन-विकास सहकार्यबाट छोटो समयमै जटिल वित्तीय प्रोडक्टलाई प्रभावकारी मोबाइल इन्टरफेसमा कसरी ढाल्न सकिन्छ भन्ने यस परियोजनाले देखायो।",
            "यो एप हाल लाइभ छ र App Store मा डाउनलोड गर्न उपलब्ध छ।"
          ]
        },
        "cta": {
          "label": {
            "en": "Download on the App Store",
            "ne": "App Store बाट डाउनलोड गर्नुहोस्"
          },
          "href": "https://apps.apple.com/us/app/eqvista/id6760104861"
        }
      }
    ]
  },
  {
    "slug": "veevoy",
    "tags": [
      "branding",
      "ux-ui"
    ],
    "title": "Veevoy web",
    "category": "Website, Branding",
    "tileDescription": {
      "en": "Website and visual direction for a software studio building digital healthcare products.",
      "ne": "डिजिटल हेल्थकेयर प्रोडक्टहरू निर्माण गर्ने सफ्टवेयर स्टुडियोका लागि वेबसाइट र भिजुअल दिशा।"
    },
    "year": "2025–2026",
    "image": "/images/veevoy/veevoy_thumbnail.png",
    "imageAlt": "Veevoy marketing site on a desktop monitor",
    "aspect": "tall",
    "summary": {
      "en": "Visual website refresh for a software agency focused on custom development and healthcare projects.",
      "ne": "कस्टम सफ्टवेयर विकास र हेल्थकेयर परियोजनामा केन्द्रित एजेन्सीका लागि वेबसाइटको भिजुअल रिफ्रेस।"
    },
    "role": "UX/UI designer and brand designer",
    "client": "Veevoy",
    "sections": [
      {
        "slot": "context",
        "heading": {
          "en": "Overview",
          "ne": "सारांश"
        },
        "body": {
          "en": [
            "Veevoy is a software agency focused on custom web, app, and digital product development, with a strong focus on healthcare and medical projects. The website already existed, but it felt too generic and lacked a distinctive visual element that would give the brand more personality and make it easier to recognize.",
            "My task was to improve the website visually and conceptually without redesigning everything from scratch. I focused on creating a characteristic brand element that could be used across the website, social media, and other communication materials. I also updated selected existing pages and designed new sections of the website."
          ],
          "ne": [
            "Veevoy विशेषगरी स्वास्थ्य सेवा र मेडिकल परियोजनामा केन्द्रित कस्टम वेब, एप तथा डिजिटल प्रोडक्ट विकास गर्ने सफ्टवेयर एजेन्सी हो। वेबसाइट पहिले नै अस्तित्वमा थियो, तर त्यो सामान्य देखिन्थ्यो र ब्रान्डलाई विशिष्ट पहिचान दिने दृश्य तत्वको कमी थियो।",
            "सबै कुरा शून्यबाट नबदली वेबसाइटलाई दृश्य र अवधारणागत रूपमा सुधार गर्नु मेरो काम थियो। वेबसाइट, सामाजिक सञ्जाल र अन्य सामग्रीमा प्रयोग गर्न सकिने विशिष्ट ब्रान्ड तत्व सिर्जना गर्नुका साथै छानिएका पृष्ठहरू अद्यावधिक गरी नयाँ खण्डहरू डिजाइन गरें।"
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "ne": "चुनौती"
        },
        "body": {
          "en": [
            "The main challenge was to improve an existing website in a way that would make the brand feel stronger and more memorable, while still keeping the foundation of the current design. The goal was not to rebuild the whole website, but to identify what was missing and add a visual layer that would make the experience more distinctive.",
            "The original website was clean and professional, but it lacked a unique visual language. For a software agency that needs to feel trustworthy, modern, and slightly different from competitors, it was important to create a brand element that could support long-term recognition.",
            "The hardest part was finding the right visual motif. It had to be distinctive enough to make the website feel less generic, but flexible enough to work across different pages, formats, and communication channels."
          ],
          "ne": [
            "मुख्य चुनौती विद्यमान डिजाइनको आधार जोगाउँदै वेबसाइटलाई अझ सशक्त र स्मरणीय बनाउनु थियो। पूरा वेबसाइट पुनर्निर्माण गर्नुभन्दा के कमी छ भनी पहिचान गरी विशिष्ट भिजुअल तह थप्नु आवश्यक थियो।",
            "पुरानो वेबसाइट सफा र व्यावसायिक भए पनि यसको मौलिक भिजुअल भाषा थिएन। प्रतिस्पर्धीभन्दा फरक, आधुनिक र भरपर्दो देखिन दीर्घकालीन पहिचान बनाउने ब्रान्ड तत्व आवश्यक थियो।",
            "सही भिजुअल मोटिफ पत्ता लगाउनु सबैभन्दा कठिन भाग थियो — जो सामान्य नलाग्ने गरी विशिष्ट होस् तर विभिन्न पृष्ठ र माध्यममा सहजै प्रयोग गर्न सकिने होस्।"
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "ne": "दृष्टिकोण"
        },
        "body": {
          "en": [
            "I started by exploring a visual principle that could give Veevoy a stronger and more ownable brand character. The goal was not to create a one-off decoration for a single section, but a scalable visual element that could be reused and developed across the brand.",
            "The result was an interactive / animated brand element created in Unicorn Studio. It helps the website feel more dynamic, technological, and memorable, while still keeping the overall experience professional. The element works as a visual motif that connects different parts of the website and can also be used outside of the website itself.",
            "At the same time, I updated selected existing pages and designed new parts of the website. I focused on stronger visual hierarchy, more consistent content structure, and a more distinctive presentation of the agency's services. The key was to make the new additions feel like a natural evolution of the existing website, not a disconnected redesign."
          ],
          "ne": [
            "मैले Veevoy लाई अझ बलियो ब्रान्ड चरित्र दिन सक्ने भिजुअल सिद्धान्त खोज्नबाट सुरु गरें — एक खण्डको सजावट मात्र नभई सम्पूर्ण ब्रान्डमा विस्तार गर्न मिल्ने तत्वका रूपमा।",
            "Unicorn Studio मा बनाइएको अन्तरक्रियात्मक / एनिमेटेड ब्रान्ड तत्व यसको नतिजा बन्यो। यसले व्यावसायिक स्वरूप जोगाउँदै वेबसाइटलाई अझ गतिशील, प्राविधिक र स्मरणीय बनाउँछ।",
            "साथै छानिएका पृष्ठहरू अद्यावधिक गरी नयाँ भागहरू डिजाइन गरें — बलियो भिजुअल पदानुक्रम, एकरूप सामग्री संरचना र सेवाहरूको स्पष्ट प्रस्तुतिमा ध्यान दिँदै, ताकि नयाँ परिवर्तनहरू विद्यमान वेबसाइटकै स्वाभाविक विकास जस्तो देखियोस्।"
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "ne": "परिणाम"
        },
        "body": {
          "en": [
            "The result is a more distinctive website that keeps the original foundation but adds a clearer brand character. The new brand element helps Veevoy feel more modern, memorable, and recognizable within the software agency space.",
            "The project also created a flexible visual system that can be used beyond the website, including social media, presentations, and other brand materials.",
            "The website has not been publicly launched yet, so performance data is not available at this stage."
          ],
          "ne": [
            "नतिजास्वरूप मूल आधार जोगाउँदै स्पष्ट ब्रान्ड पहिचान बोकेको अझ विशिष्ट वेबसाइट तयार भयो। नयाँ ब्रान्ड तत्वले सफ्टवेयर एजेन्सीहरूमाझ Veevoy लाई अझ आधुनिक र चिन्न सजिलो बनाउँछ।",
            "यस परियोजनाले वेबसाइटबाहेक सामाजिक सञ्जाल, प्रस्तुति र अन्य ब्रान्ड सामग्रीमा प्रयोग गर्न मिल्ने लचिलो भिजुअल प्रणाली पनि तयार पार्यो।",
            "वेबसाइट अझै सार्वजनिक रूपमा लन्च नभएकाले यस चरणमा कार्यसम्पादन डेटा उपलब्ध छैन।"
          ]
        }
      }
    ]
  },
  {
    "slug": "telemedicine-portal",
    "tags": [
      "ux-ui"
    ],
    "hidden": true,
    "title": {
      "en": "Telemedicine portal",
      "ne": "टेलिमेडिसिन पोर्टल"
    },
    "category": "Web portal, design system",
    "tileDescription": {
      "en": "Doctor-facing web platform for online consultations, patient management and healthcare workflows.",
      "ne": "अनलाइन परामर्श, बिरामी व्यवस्थापन र स्वास्थ्य सेवा कार्यप्रवाहका लागि चिकित्सक-केन्द्रित वेब प्लेटफर्म।"
    },
    "year": "2025–2026",
    "image": "/images/telemedicine/telemedicine-thumbnail.png",
    "imageAlt": "Telemedicine portal — interface overview",
    "imageObjectClassName": "[object-position:25%_center] md:[object-position:center_25%]",
    "aspect": "tall",
    "summary": {
      "en": "UX/UI design for a telemedicine web platform for doctors — online consultations, patient management, prescriptions, scheduling, and measurement monitoring.",
      "ne": "चिकित्सकहरूका लागि टेलिमेडिसिन वेब प्लेटफर्मको UX/UI डिजाइन — अनलाइन परामर्श, बिरामी व्यवस्थापन, औषधि सिफारिस, समय तालिका र स्वास्थ्य मापन निगरानी।"
    },
    "role": "UX/UI designer",
    "client": "Confidential",
    "sections": [
      {
        "slot": "context",
        "heading": {
          "en": "Overview",
          "ne": "सारांश"
        },
        "body": {
          "en": [
            "The telemedicine portal is a web platform designed for doctors and connected to a patient mobile app. The portal allows doctors to run online consultations, manage patients, prescribe medication and medical aids, schedule examinations, and monitor patient measurements and health-related values.",
            "I worked on the project as a UX/UI designer. My role included designing the full web portal, creating the design system, building prototypes, preparing final screens, and collaborating with developers during implementation."
          ],
          "ne": [
            "टेलिमेडिसिन पोर्टल बिरामीको मोबाइल एपसँग जोडिएको चिकित्सकहरूका लागि डिजाइन गरिएको वेब प्लेटफर्म हो। यसबाट चिकित्सकहरूले अनलाइन परामर्श गर्न, बिरामी व्यवस्थापन गर्न, औषधि र स्वास्थ्य सामग्री सिफारिस गर्न, जाँच तालिका मिलाउन र बिरामीका स्वास्थ्य सूचकहरू निगरानी गर्न सक्छन्।",
            "मैले यसमा UX/UI डिजाइनरका रूपमा सम्पूर्ण वेब पोर्टल डिजाइन गर्ने, डिजाइन प्रणाली बनाउने, प्रोटोटाइप र अन्तिम स्क्रिन तयार पार्ने तथा कार्यान्वयनका क्रममा डेभलपरहरूसँग सहकार्य गर्ने काम गरें।"
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "ne": "चुनौती"
        },
        "body": {
          "en": [
            "The main challenge was the scale of the product. The portal includes many features, user scenarios, and data-heavy areas that doctors need to work with during patient care. The interface had to be clear, consistent, and practical, without adding unnecessary friction to the doctor’s workflow.",
            "The project was designed almost from scratch. The hospital already had an existing system, but its UX and visual design were not a strong foundation for the new portal. This meant we had to create a new product experience that better matched the needs of a modern telemedicine platform and the real workflows of doctors.",
            "Another challenge was the timeline. A healthcare product of this size would ideally require more time for detailed research, testing, and gradual refinement. The project had to move quickly, so the design process required pragmatic decisions, clear structure, and constant attention to consistency across the whole system."
          ],
          "ne": [
            "मुख्य चुनौती प्रोडक्टको विशाल आकार थियो। पोर्टलमा धेरै सुविधा, प्रयोगकर्ता परिदृश्य र डेटा-गहन क्षेत्रहरू छन्, जुन बिरामीको उपचारका क्रममा चिकित्सकहरूले प्रयोग गर्छन्। चिकित्सकको काममा अनावश्यक झन्झट नथपी इन्टरफेस स्पष्ट र व्यावहारिक हुनुपर्थ्यो।",
            "यो परियोजना लगभग शून्यबाट डिजाइन गरिएको थियो। अस्पतालसँग पुरानो प्रणाली भए पनि त्यसको UX र भिजुअल आधार आधुनिक टेलिमेडिसिन प्लेटफर्मका लागि उपयुक्त थिएन।",
            "अर्को चुनौती समयसीमा थियो। यति ठूलो हेल्थकेयर प्रोडक्ट छिटो अघि बढाउनुपर्ने भएकाले व्यावहारिक निर्णय, स्पष्ट संरचना र सम्पूर्ण प्रणालीमा निरन्तर एकरूपता कायम राख्नुपर्‍यो।"
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "ne": "दृष्टिकोण"
        },
        "body": {
          "en": [
            "My focus was on simplicity, clarity, and efficient work with information. A medical portal cannot be just visually clean — it has to help doctors quickly find important information, complete key actions, and stay oriented while working with a patient.",
            "I designed the main parts of the portal, including patient management, patient detail, online consultations, prescriptions for medication and medical aids, examination scheduling, and measurement overviews. The goal was to create an interface that could handle a large amount of information while still remaining understandable and usable in daily practice.",
            "A major part of the work was creating the design system. For a product of this size, it was important to keep components, states, forms, tables, and interactions consistent across the entire portal. The design system helped speed up the creation of new screens, support collaboration with development, and maintain one unified visual and functional language.",
            "Throughout the project, I created prototypes and final screens to validate structure, flows, and detailed interactions. I also worked closely with developers to make sure the design was clear for implementation and that individual parts of the portal worked together as one consistent product."
          ],
          "ne": [
            "मेरो ध्यान सरलता, स्पष्टता र जानकारीसँग छिटो काम गर्न सकिने संरचनामा थियो। मेडिकल पोर्टल दृश्य रूपमा सफा मात्र होइन, चिकित्सकलाई मुख्य जानकारी तुरुन्त फेला पार्न र कार्य सम्पन्न गर्न मद्दत गर्ने हुनुपर्छ।",
            "मैले बिरामी व्यवस्थापन, बिरामी विवरण, अनलाइन परामर्श, औषधि सिफारिस, जाँच तालिका र मापन विवरणजस्ता मुख्य भागहरू डिजाइन गरें।",
            "कामको ठूलो हिस्सा डिजाइन प्रणाली निर्माण थियो — जसले कम्पोनेन्ट, स्टेट, फारम र तालिकाहरूमा एकरूपता कायम राख्दै नयाँ स्क्रिन निर्माण र डेभलपर सहकार्यलाई छिटो बनायो।",
            "परियोजनाभरि प्रोटोटाइप र अन्तिम स्क्रिनमार्फत संरचना र अन्तरक्रिया प्रमाणित गर्दै डेभलपरहरूसँग नजिकबाट काम गरें।"
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "ne": "परिणाम"
        },
        "body": {
          "en": [
            "The result is a complete UX/UI design for a large telemedicine portal for doctors. The portal covers key parts of digital healthcare — from online consultations and patient management to prescriptions, scheduling, and monitoring patient values.",
            "The design created a solid foundation for a modern, clear, and scalable healthcare product that helps doctors work with patients more efficiently in a digital environment."
          ],
          "ne": [
            "परिणामस्वरूप चिकित्सकहरूका लागि बृहत् टेलिमेडिसिन पोर्टलको पूर्ण UX/UI डिजाइन तयार भयो, जसले अनलाइन परामर्शदेखि बिरामी व्यवस्थापन, औषधि सिफारिस र स्वास्थ्य मापन निगरानीसम्म समेट्छ।",
            "यस डिजाइनले डिजिटल वातावरणमा चिकित्सकहरूलाई अझ प्रभावकारी रूपमा काम गर्न सघाउने आधुनिक, स्पष्ट र विस्तारयोग्य हेल्थकेयर प्रोडक्टको बलियो आधार निर्माण गर्‍यो।"
          ]
        }
      }
    ]
  },
  {
    "slug": "mapwhizz",
    "tags": [
      "ux-ui"
    ],
    "title": "Mapwhizz",
    "category": "UX/UI",
    "tileDescription": {
      "en": "B2B product redesign for office location analysis, commute insights and workplace planning.",
      "ne": "कार्यालय स्थान विश्लेषण, आवतजावत समय मूल्याङ्कन र कार्यस्थल योजनाका लागि B2B प्रोडक्ट रिडिजाइन।"
    },
    "year": "2026",
    "image": "/images/mapwhizz/mapwhizz-thumbnail.png",
    "imageAlt": "Mapwhizz travel-time analysis report on a MacBook",
    "aspect": "tall",
    "summary": {
      "en": "Redesigning a B2B platform for office location analysis",
      "ne": "कार्यालय स्थान विश्लेषण गर्ने B2B प्लेटफर्मको रिडिजाइन"
    },
    "role": "UX/UI designer",
    "client": "Mapwhizz",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "ne": "सारांश"
        },
        "body": {
          "en": [
            "Mapwhizz is a B2B web platform that helps consultants, office agents, and company decision-makers evaluate office locations based on employee commute times.",
            "The product allows users to compare a current office with several potential new locations and understand how each move would affect the team. Instead of relying only on price, location, or intuition, Mapwhizz turns office relocation into a commute-based analysis.",
            "I worked on the project as a UX/UI designer. My role was to redesign the existing portal, join regular client calls, design key parts of the product experience, and prepare the design handoff for development."
          ],
          "ne": [
            "Mapwhizz एक B2B वेब प्लेटफर्म हो जसले परामर्शदाता, अफिस एजेन्ट र कम्पनीका निर्णयकर्ताहरूलाई कर्मचारीको आवतजावत समयका आधारमा कार्यालय स्थान मूल्याङ्कन गर्न मद्दत गर्छ।",
            "यस प्रोडक्टले हालको कार्यालयलाई सम्भावित नयाँ स्थानहरूसँग तुलना गरी प्रत्येक विकल्पले टिममा पार्ने प्रभाव बुझ्न सघाउँछ — मूल्य वा अनुमानमा मात्र होइन, वास्तविक यात्रा-समय विश्लेषणका आधारमा।",
            "मैले UX/UI डिजाइनरका रूपमा विद्यमान पोर्टल रिडिजाइन गर्ने, नियमित क्लाइन्ट कलमा सहभागी हुने र विकासका लागि डिजाइन ह्यान्डअफ तयार गर्ने काम गरें।"
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "ne": "चुनौती"
        },
        "body": {
          "en": [
            "The project was specific because the client already had an existing version of the product built by a previous team. We were not starting from scratch. The redesign had to improve the user experience, make the interface clearer, and elevate the visual quality of the product while keeping backend changes as limited as possible.",
            "This was especially important in the report area. Many of the outputs were calculated on the backend, and some information that would have been useful from an ideal UX perspective was simply not available in the system. This meant we had to find a practical balance between what would be best for the user, what was technically possible, and what made sense within the limited timeline.",
            "Another challenge was the nature of the product itself. Mapwhizz works with data that supports important business decisions. The interface had to feel clear, professional, and trustworthy. It should not feel like a generic analytics dashboard, but rather like a decision-support tool that helps clients quickly understand the impact of each office option on employees."
          ],
          "ne": [
            "क्लाइन्टसँग पहिले नै अर्को टिमले बनाएको प्रोडक्ट संस्करण भएकोले यो परियोजना विशिष्ट थियो। शून्यबाट नगरी ब्याकएन्ड परिवर्तन सीमित राख्दै UX, स्पष्टता र दृश्य गुणस्तर उकास्नुपर्थ्यो।",
            "विशेषगरी रिपोर्ट खण्डमा धेरै नतिजा ब्याकएन्डमा गणना हुन्थे, त्यसैले आदर्श UX, प्राविधिक सम्भावना र सीमित समयबीच व्यावहारिक सन्तुलन खोज्नुपर्‍यो।",
            "Mapwhizz ले महत्त्वपूर्ण व्यावसायिक निर्णयमा सघाउने डेटासँग काम गर्ने भएकाले इन्टरफेस सामान्य एनालिटिक्स ड्यासबोर्ड नभई स्पष्ट, व्यावसायिक र निर्णय-सहायक टुल जस्तो देखिनुपर्थ्यो।"
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "ne": "दृष्टिकोण"
        },
        "body": {
          "en": [
            "I started from the existing product, the available backend logic, and the client’s brand guidelines. The goal was not to completely rebuild the platform, but to improve its usability, visual hierarchy, and overall product experience while respecting the technical constraints.",
            "My focus was on clearer screen structure, better data presentation, and easier navigation through the report. Key outputs such as the recommended office, average commute change, and side-by-side comparison of locations had to be easy to scan and understand, even for users who do not want to explore every detail of the data.",
            "Close collaboration with the client was an important part of the process. Through regular online calls, we reviewed designs, discussed feedback, and refined individual parts of the interface step by step. The client was highly detail-oriented, so a lot of attention went into UX logic, visual hierarchy, spacing, and the overall feel of the product.",
            "Because the timeline was limited, we also used AI-assisted prototyping during the process. This helped us explore different options faster, iterate more efficiently, and move client discussions forward with more concrete design directions."
          ],
          "ne": [
            "मैले विद्यमान प्रोडक्ट, उपलब्ध ब्याकएन्ड तर्क र क्लाइन्टको ब्रान्ड निर्देशिकाबाट सुरु गरें — प्राविधिक सीमा सम्मान गर्दै उपयोगिता, भिजुअल पदानुक्रम र समग्र अनुभव सुधार्ने लक्ष्यका साथ।",
            "सुझाव गरिएको कार्यालय, औसत यात्रा समय परिवर्तन र स्थानहरूको तुलनाजस्ता मुख्य नतिजाहरू छिट्टै बुझिने गरी रिपोर्ट संरचना र डेटा प्रस्तुति सुधार गरियो।",
            "नियमित अनलाइन कलमार्फत क्लाइन्टसँग मिलेर UX तर्क, स्पेसिङ र सूक्ष्म विवरण क्रमशः परिष्कृत गरियो, र समय बचतका लागि AI-सहायता प्राप्त प्रोटोटाइपिङ पनि प्रयोग गरियो।"
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "ne": "परिणाम"
        },
        "body": {
          "en": [
            "The result is a redesigned B2B platform that moves Mapwhizz toward a cleaner, more premium, and more usable SaaS experience. The new interface better supports the core purpose of the product: helping users compare office locations, understand employee commute impact, and prepare a clear foundation for decision-making.",
            "The project also shows how to approach a redesign with strong technical constraints. Instead of designing an ideal solution without limits, the process required pragmatic decisions — improving as much as possible, respecting the existing system, and identifying where backend changes were truly worth making.",
            "The product is currently being finalized and is expected to launch soon, so performance data is not available yet."
          ],
          "ne": [
            "परिणामस्वरूप Mapwhizz लाई अझ सफा, प्रिमियम र प्रयोग गर्न सहज SaaS अनुभवतर्फ लैजाने रिडिजाइन गरिएको B2B प्लेटफर्म तयार भयो।",
            "प्राविधिक सीमाभित्र रहेर पनि व्यावहारिक निर्णयद्वारा कसरी अधिकतम सुधार गर्न सकिन्छ भन्ने यस परियोजनाले देखायो।",
            "प्रोडक्ट हाल अन्तिम चरणमा छ र छिट्टै लन्च हुने क्रममा रहेकाले कार्यसम्पादन डेटा अझै उपलब्ध छैन।"
          ]
        }
      }
    ]
  },
  {
    "slug": "sportelo",
    "tags": [
      "ux-ui",
      "branding"
    ],
    "title": "Sportelo",
    "category": "UX/UI, Branding",
    "tileDescription": {
      "en": "Product and visual direction for a sports platform, combining community, content and digital services.",
      "ne": "समुदाय, सामग्री र डिजिटल सेवाहरू जोड्ने खेलकुद प्लेटफर्मका लागि प्रोडक्ट र भिजुअल दिशा।"
    },
    "year": "2025–2026",
    "image": "/images/sportelo/sportelo_thumbnail.png",
    "imageAlt": "Sportelo athlete platform — app and brand identity overview",
    "imageObjectPosition": "center 30%",
    "aspect": "tall",
    "summary": {
      "en": "Visual direction and product redesign for a sports platform.",
      "ne": "खेलकुद प्लेटफर्मका लागि भिजुअल दिशा र प्रोडक्ट रिडिजाइन।"
    },
    "role": "UX/UI Designer",
    "client": "Sportelo",
    "sections": [
      {
        "slot": "context",
        "heading": {
          "en": "Overview",
          "ne": "सारांश"
        },
        "body": {
          "en": [
            "Sportelo is a sports platform where the goal was to move the visual identity forward and create a new direction for its digital products, mainly the website, booking system, and mobile app.",
            "I worked on the project as a UX/UI designer. My role included exploring a new visual direction for the brand, designing selected digital parts, and redesigning the booking system and mobile app. The goal was to create a more modern, energetic, and consistent digital experience that would better fit the sports environment."
          ],
          "ne": [
            "Sportelo एक खेलकुद प्लेटफर्म हो, जहाँ भिजुअल आइडेन्टिटीलाई अघि बढाउँदै वेबसाइट, बुकिङ प्रणाली र मोबाइल एपका लागि नयाँ दिशा तयार पार्नु लक्ष्य थियो।",
            "मैले UX/UI डिजाइनरका रूपमा ब्रान्डको नयाँ भिजुअल दिशा खोज्ने, डिजिटल भागहरू डिजाइन गर्ने तथा बुकिङ प्रणाली र मोबाइल एप रिडिजाइन गर्ने काम गरें।"
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "ne": "चुनौती"
        },
        "body": {
          "en": [
            "The project combined several areas at once: visual identity, website, booking system, and mobile app. The challenge was to design product-related parts while the brand direction was still evolving.",
            "Colors, typography, and the overall visual tone were being refined throughout the process, which naturally affected the UI work as well. The design process required flexibility, fast iterations, and the ability to adapt to new decisions without losing the overall direction.",
            "It was important to create something that would not work only as a one-off visual update, but as a usable foundation for future digital outputs of the brand."
          ],
          "ne": [
            "परियोजनाले भिजुअल आइडेन्टिटी, वेबसाइट, बुकिङ प्रणाली र मोबाइल एप एकैसाथ समेटेको थियो, र ब्रान्डको दिशा विकास हुँदै गर्दा नै प्रोडक्ट भागहरू डिजाइन गर्नु चुनौतीपूर्ण थियो।",
            "रङ, टाइपोग्राफी र भिजुअल टोन निरन्तर परिमार्जन भइरहँदा लचिलोपन र छिटो इटेरेसन आवश्यक पर्‍यो, ताकि भविष्यका डिजिटल उत्पादनका लागि पनि बलियो आधार बनोस्।"
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "ne": "दृष्टिकोण"
        },
        "body": {
          "en": [
            "I started by exploring a visual direction that could give Sportelo a stronger character and better express the energy of a sports platform. I worked with colors, typography, UI elements, and the overall brand feeling to make the product feel more modern, dynamic, and consistent across different touchpoints.",
            "The work also included redesigning the booking system and designing the mobile app. For the booking system, I focused mainly on clarity, easier orientation, and more visible key actions. For the app, the focus was on defining the visual style, screen structure, and the overall feel of the experience.",
            "Because the project moved quickly, the design process had to be pragmatic. Some parts were developed as more detailed product designs, while others served as a direction that the team could continue building on. The priority was to move the brand and product forward and create a foundation that could be further developed."
          ],
          "ne": [
            "खेलकुद प्लेटफर्मको ऊर्जा झल्काउने रङ, टाइपोग्राफी र UI तत्वहरू प्रयोग गर्दै Sportelo को लागि आधुनिक र गतिशील भिजुअल दिशा तयार गरें।",
            "बुकिङ प्रणालीमा स्पष्टता र मुख्य कार्यहरूको सहज दृश्यतामा ध्यान दिइयो भने मोबाइल एपमा भिजुअल शैली र स्क्रिन संरचना परिभाषित गरियो।",
            "तीव्र गतिको परियोजना भएकाले टिमले पछि पनि विस्तार गर्न सक्ने व्यावहारिक आधार निर्माण गर्न प्राथमिकता दिइयो।"
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "ne": "परिणाम"
        },
        "body": {
          "en": [
            "The result was a set of visual proposals and product directions that helped move Sportelo toward a clearer digital style. The project created a foundation for further work on the brand, booking system, and mobile app.",
            "The designs helped align the visual direction, explore possible product improvements, and give the team concrete material to build on. The project also highlighted how important a stable brand foundation is when designing larger digital products."
          ],
          "ne": [
            "परिणामस्वरूप Sportelo लाई स्पष्ट डिजिटल शैलीतर्फ लैजाने भिजुअल प्रस्ताव र प्रोडक्ट दिशाहरूको संग्रह तयार भयो, जसले ब्रान्ड, बुकिङ प्रणाली र मोबाइल एपमा थप काम गर्ने आधार बनायो।",
            "डिजाइनहरूले भिजुअल दिशा एकीकृत गर्न र टिमलाई अघि बढ्न ठोस सामग्री प्रदान गर्‍यो।"
          ]
        }
      }
    ]
  },
  {
    "slug": "social-point",
    "tags": [
      "ux-ui"
    ],
    "title": "Social Point",
    "category": "Website, UX/UI",
    "tileDescription": {
      "en": "Website for a platform helping people with health or social disadvantages find work and support.",
      "ne": "स्वास्थ्य वा सामाजिक असमानता भएका व्यक्तिहरूलाई रोजगारी र सहयोग खोज्न मद्दत गर्ने प्लेटफर्मको वेबसाइट।"
    },
    "year": "2025",
    "image": "/images/optimia-socialpoint/thumbnail.jpg",
    "imageAlt": "Social Point website",
    "aspect": "tall",
    "summary": {
      "en": "Designing a website that opens job opportunities to people with disabilities",
      "ne": "अपाङ्गता भएका व्यक्तिहरूका लागि रोजगारीका अवसर खुला गर्ने वेबसाइटको डिजाइन"
    },
    "role": "UX/UI designer",
    "client": "Social Point",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "ne": "सारांश"
        },
        "body": {
          "en": [
            "Social Point helps people with disabilities find employment and access the support they may need when entering the job market. The goal of the project was to create a new website that clearly presents the organization’s services and gives visitors an accessible place to explore job opportunities and related information.",
            "I worked on the project as a UX/UI designer. I established the initial visual foundation of the website, defined the colors and key UI components, and designed most of its pages. My work also included creating supporting visuals with the help of AI and collaborating closely with a senior designer, project manager, and developer."
          ],
          "ne": [
            "Social Point ले अपाङ्गता भएका व्यक्तिहरूलाई रोजगारी पाउन र श्रम बजारमा प्रवेश गर्दा आवश्यक सहयोग प्राप्त गर्न मद्दत गर्छ। संस्थाका सेवाहरू स्पष्ट रूपमा प्रस्तुत गर्ने र रोजगारीका अवसर खोज्न सहज पहुँच दिने नयाँ वेबसाइट बनाउनु परियोजनाको लक्ष्य थियो।",
            "मैले UX/UI डिजाइनरका रूपमा वेबसाइटको प्रारम्भिक भिजुअल आधार, रङ र मुख्य UI कम्पोनेन्ट तय गर्दै अधिकांश पृष्ठहरू डिजाइन गरें, साथै वरिष्ठ डिजाइनर, प्रोजेक्ट म्यानेजर र डेभलपरसँग नजिकबाट सहकार्य गरें।"
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "ne": "चुनौती"
        },
        "body": {
          "en": [
            "This was one of my first projects after joining a new team. In addition to designing the website itself, it became an opportunity to learn how to collaborate effectively across design, project management, and development.",
            "The website structure and content were defined by the senior designer together with the client. My responsibility was to translate that foundation into a consistent visual interface and design the individual pages as parts of one coherent experience.",
            "The project also had a tight timeline. We needed to establish the core UI, design most of the website, and respond to ongoing client comments and technical feedback within a limited amount of time."
          ],
          "ne": [
            "नयाँ टिममा आबद्ध भएपछिका मेरा सुरुवाती परियोजनामध्ये यो एक थियो, जसले डिजाइन, प्रोजेक्ट म्यानेजमेन्ट र विकास टिमबीच प्रभावकारी सहकार्य सिक्ने अवसर दियो।",
            "वरिष्ठ डिजाइनर र क्लाइन्टले तय गरेको संरचना र सामग्रीलाई एकरूप भिजुअल इन्टरफेस र सहज पृष्ठहरूमा रूपान्तरण गर्नु मेरो जिम्मेवारी थियो।",
            "सीमित समयभित्रै मुख्य UI प्रणाली तयार पार्दै क्लाइन्ट र प्राविधिक सुझावअनुसार अधिकांश वेबसाइट डिजाइन गर्नुपर्थ्यो।"
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "ne": "दृष्टिकोण"
        },
        "body": {
          "en": [
            "The client provided a visual reference that defined the general direction they wanted to follow. Based on it, I created the color palette, core components, and visual style that were then applied across most pages of the website.",
            "Because several people needed to work with the design during different stages of the project, structuring the Figma document became an important part of my role. I learned how to organize components, screens, and files so that the senior designer and developer could navigate the work efficiently and continue from it without unnecessary friction.",
            "I stayed in close contact with the developer through in-person discussions, messages, and online calls. This gave me the opportunity to discuss feasibility, receive direct technical feedback, and refine details so the designs could be implemented realistically. The project helped me understand that good design is not only about the final screens, but also about how clearly the work is prepared for the rest of the team."
          ],
          "ne": [
            "क्लाइन्टले दिएको भिजुअल सन्दर्भका आधारमा मैले रङ प्यालेट, आधारभूत कम्पोनेन्ट र समग्र शैली तयार पारें जुन वेबसाइटका अधिकांश पृष्ठहरूमा लागू गरियो।",
            "विभिन्न चरणमा धेरै व्यक्तिले डिजाइनमा काम गर्नुपर्ने भएकाले Figma फाइल र कम्पोनेन्टहरू व्यवस्थित रूपमा संरचना गर्नु महत्त्वपूर्ण रह्यो।",
            "डेभलपरसँग प्रत्यक्ष संवाद, सन्देश र कलमार्फत व्यावहारिकता र प्राविधिक सुझाव लिँदै विवरणहरू सुधार गरियो — जसले राम्रो डिजाइन भनेको टिमका लागि स्पष्ट रूपमा तयार पारिएको काम पनि हो भन्ने बुझायो।"
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "ne": "परिणाम"
        },
        "body": {
          "en": [
            "The result is a new Social Point website that presents its services and helps people with disabilities explore available job opportunities and forms of support.",
            "For me, the project was an important step from working independently toward designing within a real multidisciplinary team. I gained practical experience in establishing a UI foundation, organizing a shared Figma file, collaborating with development, and delivering a large number of pages within a tight timeline.",
            "Looking back, there are visual and systematic decisions I would approach differently today. That is also what makes the project a useful reflection of my professional progress and the experience I gained from one of my first assignments in a new team."
          ],
          "ne": [
            "परिणामस्वरूप Social Point का सेवाहरू प्रस्तुत गर्ने र अपाङ्गता भएका व्यक्तिहरूलाई रोजगारी तथा सहयोगका अवसर खोज्न सघाउने नयाँ वेबसाइट तयार भयो।",
            "मेरो लागि यो स्वतन्त्र कामबाट बहु-विषयक टिमभित्र डिजाइन गर्ने महत्त्वपूर्ण कदम थियो।",
            "आज पछाडि फर्केर हेर्दा केही भिजुअल र प्रणालीगत निर्णय फरक ढंगले गर्ने थिएँ, र यही कुराले नयाँ टिममा पाएको व्यावसायिक प्रगतिलाई झल्काउँछ।"
          ]
        }
      }
    ]
  },
  {
    "slug": "fresh-beauty",
    "tags": [
      "branding"
    ],
    "title": "Fresh Beauty",
    "category": "Branding",
    "tileDescription": {
      "en": "Brand identity for a beauty studio — logo, business cards and visual style.",
      "ne": "ब्युटी स्टुडियोका लागि ब्रान्ड पहिचान — लोगो, बिजनेस कार्ड र भिजुअल शैली।"
    },
    "image": "/images/fresh-beauty/fresh_beauty_logo1.png",
    "imageAlt": "Fresh Beauty brand identity",
    "year": "2024",
    "aspect": "tall",
    "tileOnly": true,
    "homepageHidden": true,
    "caseStudyComing": true,
    "showreel": [
      "/images/fresh-beauty/fresh_beauty_logo1.png",
      "/images/fresh-beauty/fresh_beauty_hand.png",
      "/images/fresh-beauty/fresh_beauty_studio.png",
      "/images/fresh-beauty/fresh_beauty_vizitky.png",
      "/images/fresh-beauty/fresh_beauty_logo2.png"
    ]
  }
];

export const projects: Project[] = rawProjects.map((project) => ({
  ...project,
  gallery: galleries[project.slug] ?? [],
}));
