import { galleries } from "./galleries";
import type { Localized, Project } from "./types";

export const CASE_STUDY_COMING_LABEL: Localized<string> = {"en":"Soon","cs":"Brzy"};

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
      "cs": "Brand a vizuální směr pro consulting studio, které mění odvážné nápady v produkty."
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
      "cs": "Brand a digitální směr pro Boldideas consulting."
    },
    "role": "Brand & UX/UI designer",
    "client": "Boldideas consulting",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "cs": "Přehled"
        },
        "body": {
          "en": [
            "Boldideas consulting is a studio that helps clients turn bold ideas into real products. The project covered the visual direction and digital presentation of the brand."
          ],
          "cs": [
            "Boldideas consulting je studio, které pomáhá klientům proměnit odvážné nápady ve skutečné produkty. Projekt pokrýval vizuální směr a digitální prezentaci značky."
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
      "cs": "Návrh mobilní aplikace pro správu equity, zaměřený na přehlednost, dashboardy a finanční data."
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
      "cs": "Návrh mobilní aplikace pro equity management platformu"
    },
    "role": "UX/UI designer",
    "client": "Eqvista",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "cs": "Shrnutí"
        },
        "body": {
          "en": [
            "Eqvista is a platform focused on equity management, cap tables, company valuations, and shareholder-related workflows. The client already had an existing web platform, a defined visual identity, and a clear set of product features. The goal of the project was to design a mobile app that would naturally extend their existing digital product ecosystem.",
            "I worked on the project as a UX/UI designer. My role included designing the mobile interface, joining online client meetings, and collaborating closely with the developer to make sure the design was not only visually consistent, but also clear and practical to implement."
          ],
          "cs": [
            "Eqvista je platforma zaměřená na správu equity, cap tables, firemní valuace a související procesy pro firmy, investory a akcionáře. Klient měl existující webovou platformu, definovanou vizuální identitu a jasně dané produktové funkce. Cílem projektu bylo navrhnout mobilní aplikaci, která na tento ekosystém přirozeně naváže.",
            "Na projektu jsem působil jako UX/UI designer. Měl jsem na starosti návrh mobilního rozhraní, účastnil jsem se online schůzek s klientem a průběžně spolupracoval s vývojářem, aby byl design nejen vizuálně konzistentní, ale také dobře připravený pro implementaci."
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "cs": "Výzva"
        },
        "body": {
          "en": [
            "The main challenge was the tight timeline. The app had to be designed quickly, without room for a long discovery phase or a full product redesign. This meant I had to understand the product fast, identify which parts of the web platform were essential for the app, and translate them into a mobile experience as efficiently as possible.",
            "The goal was not to redesign the product from scratch. The priority was to keep the experience aligned with Eqvista’s existing web platform, respect the brand guidelines, and create a mobile interface that would feel familiar, trustworthy, and easy to navigate.",
            "Another important challenge was the nature of the product itself. Equity management, valuations, and financial data require clarity, precision, and trust. The interface had to help users understand key information quickly, navigate complex workflows, and take action without unnecessary friction."
          ],
          "cs": [
            "Hlavní výzvou byl úzký časový rámec. Aplikace musela vzniknout rychle, bez prostoru pro rozsáhlé objevování nebo kompletní redesign produktu. Bylo proto důležité rychle pochopit, jak Eqvista funguje, které části webové platformy jsou pro aplikaci klíčové a jak je převést do mobilního prostředí co nejefektivněji.",
            "Cílem nebylo navrhnout nový produkt od nuly. Důležitější bylo zachovat kontinuitu s existující webovou platformou, respektovat brand guidelines a vytvořit mobilní rozhraní, které bude pro uživatele působit známě, důvěryhodně a přehledně.",
            "Specifickou výzvou byla také povaha samotného produktu. Equity management, valuace a práce s finančními daty vyžadují přesnost, jasnou strukturu a vysokou míru důvěry. Design proto musel pomáhat uživateli rychle se zorientovat, pochopit důležité informace a jednoduše provádět potřebné akce."
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "cs": "Přístup"
        },
        "body": {
          "en": [
            "I started from Eqvista’s existing web platform and brand guidelines. Instead of creating a completely new visual direction, I focused on translating the core product logic and key features into a mobile-first interface that would feel like a natural extension of the existing platform.",
            "My focus was on clean screen structure, readable financial data, consistent components, and simple navigation. For a complex financial product, the interface should reduce complexity rather than add to it. I kept the design clear, functional, and visually calm, so users could focus on the information and actions that matter.",
            "The project also involved close communication with the client. Through online meetings, we were able to validate the direction, respond to feedback, and keep the project moving. I also worked closely with the developer throughout the process to make sure screens, states, and components were clear from an implementation perspective."
          ],
          "cs": [
            "Při návrhu jsem vycházel z existující webové verze Eqvisty a dostupných brand guidelines. Namísto vytváření úplně nového vizuálního směru jsem se soustředil na to, jak přenést klíčové funkce a logiku produktu do mobilního rozhraní tak, aby aplikace působila jako přirozené rozšíření stávající platformy.",
            "Zaměřil jsem se na čistou strukturu obrazovek, čitelnost finančních dat, konzistentní práci s komponentami a jednoduchou navigaci. U komplexního finančního produktu je důležité, aby rozhraní nepřidávalo další vrstvu složitosti. Proto jsem se snažil držet návrh přehledný, funkční a vizuálně klidný.",
            "Součástí práce byla také průběžná komunikace s klientem. Díky online schůzkám bylo možné rychle ověřovat směr návrhu, reagovat na zpětnou vazbu a držet projekt v pohybu. Zároveň jsem úzce spolupracoval s vývojářem, aby jednotlivé obrazovky, stavy a komponenty byly srozumitelné i z pohledu následné implementace."
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "cs": "Výstup"
        },
        "body": {
          "en": [
            "The result was a complete mobile app design that extends Eqvista’s digital product experience beyond the web platform. The app follows the existing brand, supports the core product functionality, and adapts it into a mobile experience focused on clarity, consistency, and usability.",
            "The project shows how a complex financial product can be translated into a mobile interface within a tight timeline by working efficiently with existing product patterns, brand guidelines, and close collaboration between design and development.",
            "The app is now live and available to download on the App Store."
          ],
          "cs": [
            "Výsledkem byl kompletní návrh mobilní aplikace, která rozšiřuje digitální produkt Eqvisty mimo webovou platformu. Aplikace navazuje na existující brand, pracuje s klíčovou produktovou funkcionalitou a převádí ji do mobilního prostředí s důrazem na přehlednost, konzistenci a použitelnost.",
            "Projekt ukázal, že i v krátkém časovém rámci je možné navrhnout kvalitní aplikační rozhraní, pokud se dobře pracuje s existujícími podklady, jasně se prioritizuje a design je od začátku připravovaný s ohledem na vývoj.",
            "Aplikace je nyní spuštěná a dostupná ke stažení v App Store."
          ]
        },
        "cta": {
          "label": {
            "en": "Download on the App Store",
            "cs": "Stáhnout v App Store"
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
      "cs": "Web a vizuální směr pro softwarové studio zaměřené na digitální healthcare produkty."
    },
    "year": "2025–2026",
    "image": "/images/veevoy/veevoy_thumbnail.png",
    "imageAlt": "Veevoy marketing site on a desktop monitor",
    "aspect": "tall",
    "summary": {
      "en": "Visual website refresh for a software agency focused on custom development and healthcare projects.",
      "cs": "Vizuální refresh webu pro software agenturu zaměřenou na custom vývoj a healthcare projekty."
    },
    "role": "UX/UI designer and brand designer",
    "client": "Veevoy",
    "sections": [
      {
        "slot": "context",
        "heading": {
          "en": "Overview",
          "cs": "Přehled"
        },
        "body": {
          "en": [
            "Veevoy is a software agency focused on custom web, app, and digital product development, with a strong focus on healthcare and medical projects. The website already existed, but it felt too generic and lacked a distinctive visual element that would give the brand more personality and make it easier to recognize.",
            "My task was to improve the website visually and conceptually without redesigning everything from scratch. I focused on creating a characteristic brand element that could be used across the website, social media, and other communication materials. I also updated selected existing pages and designed new sections of the website."
          ],
          "cs": [
            "Veevoy je software agentura zaměřená na custom vývoj webů, aplikací a digitálních produktů, především v oblasti healthcare a medicínských projektů. Web už existoval, ale působil příliš obecně a chyběl mu výraznější vizuální prvek, který by značce dodal osobnost a pomohl ji lépe odlišit.",
            "Mým úkolem bylo web posunout vizuálně i komunikačně, aniž by bylo nutné začínat kompletně od nuly. Zaměřil jsem se na vytvoření charakteristického brand prvku, který by se dal použít napříč webem, sociálními sítěmi i dalšími komunikačními materiály. Kromě toho jsem upravoval existující stránky a navrhoval nové části webu."
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "cs": "Výzva"
        },
        "body": {
          "en": [
            "The main challenge was to improve an existing website in a way that would make the brand feel stronger and more memorable, while still keeping the foundation of the current design. The goal was not to rebuild the whole website, but to identify what was missing and add a visual layer that would make the experience more distinctive.",
            "The original website was clean and professional, but it lacked a unique visual language. For a software agency that needs to feel trustworthy, modern, and slightly different from competitors, it was important to create a brand element that could support long-term recognition.",
            "The hardest part was finding the right visual motif. It had to be distinctive enough to make the website feel less generic, but flexible enough to work across different pages, formats, and communication channels."
          ],
          "cs": [
            "Hlavní výzvou bylo zlepšit existující web tak, aby získal silnější charakter, ale zároveň nebylo potřeba celý projekt kompletně redesignovat. Bylo nutné pracovat s tím, co už existovalo, zachovat funkční části webu a najít způsob, jak značce dodat něco zapamatovatelného.",
            "Původní web působil čistě a profesionálně, ale chyběl mu vlastní vizuální jazyk. Pro software agenturu, která chce působit důvěryhodně, moderně a zároveň trochu odlišně, je důležité mít prvek, který se dá dlouhodobě používat a postupně budovat rozpoznatelnost značky.",
            "Nejtěžší částí bylo najít samotný brand element. Musel být dostatečně výrazný, aby web nepůsobil genericky, ale zároveň dost flexibilní na to, aby fungoval v různých kontextech — od homepage přes podstránky až po sociální sítě."
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "cs": "Přístup"
        },
        "body": {
          "en": [
            "I started by exploring a visual principle that could give Veevoy a stronger and more ownable brand character. The goal was not to create a one-off decoration for a single section, but a scalable visual element that could be reused and developed across the brand.",
            "The result was an interactive / animated brand element created in Unicorn Studio. It helps the website feel more dynamic, technological, and memorable, while still keeping the overall experience professional. The element works as a visual motif that connects different parts of the website and can also be used outside of the website itself.",
            "At the same time, I updated selected existing pages and designed new parts of the website. I focused on stronger visual hierarchy, more consistent content structure, and a more distinctive presentation of the agency's services. The key was to make the new additions feel like a natural evolution of the existing website, not a disconnected redesign."
          ],
          "cs": [
            "Začal jsem hledáním vizuálního principu, který by mohl značce Veevoy dodat osobitější charakter. Cílem nebylo vytvořit dekoraci jen pro jednu sekci, ale systémový prvek, který bude možné opakovaně používat a rozvíjet napříč celou komunikací.",
            "Výsledkem byl interaktivní / animovaný brand prvek vytvořený v Unicorn Studiu. Ten pomáhá webu dodat dynamičtější, technologičtější a zapamatovatelnější výraz, aniž by narušoval jeho profesionální charakter. Prvek funguje jako vizuální motiv, který propojuje jednotlivé části webu a může se dále používat i mimo samotný web.",
            "Současně jsem upravil vybrané existující stránky a navrhl nové části webu. Zaměřil jsem se na lepší vizuální hierarchii, konzistentnější práci s obsahem a celkově výraznější prezentaci služeb. Důležité bylo, aby nové úpravy působily jako přirozené rozšíření stávajícího webu, ne jako nesourodý redesign přidaný navíc."
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "cs": "Výstup"
        },
        "body": {
          "en": [
            "The result is a more distinctive website that keeps the original foundation but adds a clearer brand character. The new brand element helps Veevoy feel more modern, memorable, and recognizable within the software agency space.",
            "The project also created a flexible visual system that can be used beyond the website, including social media, presentations, and other brand materials.",
            "The website has not been publicly launched yet, so performance data is not available at this stage."
          ],
          "cs": [
            "Výsledkem je vizuálně výraznější web, který si zachovává původní základ, ale získává jasnější brand charakter. Nový brand prvek pomáhá Veevoy působit moderněji, osobitěji a lépe odlišitelně v prostředí softwarových agentur.",
            "Projekt zároveň vytvořil flexibilní vizuální systém, který se dá používat nejen na webu, ale i v dalších kanálech značky — například na sociálních sítích nebo v prezentačních materiálech.",
            "Web zatím nebyl veřejně spuštěn, proto v této fázi nejsou k dispozici výkonnostní data."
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
      "cs": "Telemedicínský portál"
    },
    "category": "Web portal, design system",
    "tileDescription": {
      "en": "Doctor-facing web platform for online consultations, patient management and healthcare workflows.",
      "cs": "Webová platforma pro lékaře, online konzultace, správu pacientů a zdravotnické workflow."
    },
    "year": "2025–2026",
    "image": "/images/telemedicine/telemedicine-thumbnail.png",
    "imageAlt": "Telemedicine portal — interface overview",
    "imageObjectClassName": "[object-position:25%_center] md:[object-position:center_25%]",
    "aspect": "tall",
    "summary": {
      "en": "UX/UI design for a telemedicine web platform for doctors — online consultations, patient management, prescriptions, scheduling, and measurement monitoring.",
      "cs": "UX/UI návrh telemedicínského webového portálu pro lékaře — online konzultace, správa pacientů, předepisování léků, objednávání a sledování pacientských hodnot."
    },
    "role": "UX/UI designer",
    "client": "Confidential",
    "sections": [
      {
        "slot": "context",
        "heading": {
          "en": "Overview",
          "cs": "Přehled"
        },
        "body": {
          "en": [
            "The telemedicine portal is a web platform designed for doctors and connected to a patient mobile app. The portal allows doctors to run online consultations, manage patients, prescribe medication and medical aids, schedule examinations, and monitor patient measurements and health-related values.",
            "I worked on the project as a UX/UI designer. My role included designing the full web portal, creating the design system, building prototypes, preparing final screens, and collaborating with developers during implementation."
          ],
          "cs": [
            "Telemedicínský portál je webová platforma určená pro lékaře, která je propojená s pacientskou mobilní aplikací. Portál umožňuje lékařům vést online konzultace, spravovat pacienty, předepisovat léky a zdravotnické pomůcky, objednávat pacienty na vyšetření a sledovat jejich naměřené hodnoty.",
            "Na projektu jsem působil jako UX/UI designer. Měl jsem na starosti návrh celého webového portálu, tvorbu design systému, prototypování, návrh finálních obrazovek a spolupráci s vývojáři při implementaci."
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "cs": "Výzva"
        },
        "body": {
          "en": [
            "The main challenge was the scale of the product. The portal includes many features, user scenarios, and data-heavy areas that doctors need to work with during patient care. The interface had to be clear, consistent, and practical, without adding unnecessary friction to the doctor’s workflow.",
            "The project was designed almost from scratch. The hospital already had an existing system, but its UX and visual design were not a strong foundation for the new portal. This meant we had to create a new product experience that better matched the needs of a modern telemedicine platform and the real workflows of doctors.",
            "Another challenge was the timeline. A healthcare product of this size would ideally require more time for detailed research, testing, and gradual refinement. The project had to move quickly, so the design process required pragmatic decisions, clear structure, and constant attention to consistency across the whole system."
          ],
          "cs": [
            "Hlavní výzvou byla rozsáhlost celého produktu. Portál obsahuje mnoho funkcí, různých uživatelských scénářů a datových detailů, se kterými lékaři pracují během každodenní péče o pacienty. Bylo proto důležité navrhnout rozhraní, které bude přehledné, konzistentní a nebude lékařům zbytečně komplikovat práci.",
            "Projekt vznikal prakticky od nuly. Nemocnice už měla určitý existující systém, ale jeho UX a vizuální řešení nebylo vhodným základem pro nový portál. Bylo tedy potřeba vytvořit nové rozhraní, které lépe odpovídá modernímu telemedicínskému produktu a reálným potřebám lékařů.",
            "Další výzvou byl čas. Na takto rozsáhlý healthcare produkt by bylo ideální mít více prostoru na detailní průzkum, testování a postupné ladění jednotlivých částí. Projekt ale musel postupovat rychle, takže bylo nutné dělat pragmatická rozhodnutí, držet jasnou strukturu a průběžně hlídat konzistenci celého systému."
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "cs": "Přístup"
        },
        "body": {
          "en": [
            "My focus was on simplicity, clarity, and efficient work with information. A medical portal cannot be just visually clean — it has to help doctors quickly find important information, complete key actions, and stay oriented while working with a patient.",
            "I designed the main parts of the portal, including patient management, patient detail, online consultations, prescriptions for medication and medical aids, examination scheduling, and measurement overviews. The goal was to create an interface that could handle a large amount of information while still remaining understandable and usable in daily practice.",
            "A major part of the work was creating the design system. For a product of this size, it was important to keep components, states, forms, tables, and interactions consistent across the entire portal. The design system helped speed up the creation of new screens, support collaboration with development, and maintain one unified visual and functional language.",
            "Throughout the project, I created prototypes and final screens to validate structure, flows, and detailed interactions. I also worked closely with developers to make sure the design was clear for implementation and that individual parts of the portal worked together as one consistent product."
          ],
          "cs": [
            "Při návrhu jsem se zaměřil především na jednoduchost, přehlednost a efektivní práci s informacemi. Lékařský portál nemůže být jen vizuálně čistý — musí hlavně pomáhat rychle najít důležité informace, provést potřebné akce a neztrácet kontext při práci s pacientem.",
            "Navrhoval jsem hlavní části portálu včetně správy pacientů, detailu pacienta, online konzultací, předepisování léků a pomůcek, objednávání na vyšetření a přehledů naměřených hodnot. Důležité bylo vytvořit rozhraní, které zvládne pracovat s velkým množstvím dat, ale zároveň zůstane srozumitelné a použitelné v běžném provozu.",
            "Součástí práce byla tvorba design systému. U takto velkého produktu bylo klíčové udržet konzistentní komponenty, stavy, formuláře, tabulky a interakce napříč celým portálem. Design systém pomáhal zrychlit návrh dalších obrazovek, usnadnit spolupráci s vývojem a udržet jednotný vizuální i funkční jazyk produktu.",
            "V průběhu projektu jsem vytvářel prototypy a finální obrazovky, které sloužily k ověření struktury, průchodů a detailů jednotlivých funkcí. Zároveň jsem úzce spolupracoval s vývojáři, aby byl návrh srozumitelný pro implementaci a aby jednotlivé části portálu fungovaly jako jeden konzistentní celek."
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "cs": "Výstup"
        },
        "body": {
          "en": [
            "The result is a complete UX/UI design for a large telemedicine portal for doctors. The portal covers key parts of digital healthcare — from online consultations and patient management to prescriptions, scheduling, and monitoring patient values.",
            "The design created a solid foundation for a modern, clear, and scalable healthcare product that helps doctors work with patients more efficiently in a digital environment."
          ],
          "cs": [
            "Výsledkem je kompletní UX/UI návrh rozsáhlého telemedicínského portálu pro lékaře. Portál pokrývá klíčové části digitální zdravotní péče — od online konzultací přes správu pacientů až po předepisování, objednávání a sledování pacientských hodnot.",
            "Návrh vytvořil pevný základ pro moderní, přehledný a škálovatelný healthcare produkt, který pomáhá lékařům efektivněji pracovat s pacienty v digitálním prostředí."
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
      "cs": "Redesign B2B produktu pro analýzu lokalit kanceláří, dojíždění a plánování pracovního prostředí."
    },
    "year": "2026",
    "image": "/images/mapwhizz/mapwhizz-thumbnail.png",
    "imageAlt": "Mapwhizz travel-time analysis report on a MacBook",
    "aspect": "tall",
    "summary": {
      "en": "Redesigning a B2B platform for office location analysis",
      "cs": "Redesign B2B platformy pro analýzu kancelářských lokalit"
    },
    "role": "UX/UI designer",
    "client": "Mapwhizz",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "cs": "Shrnutí"
        },
        "body": {
          "en": [
            "Mapwhizz is a B2B web platform that helps consultants, office agents, and company decision-makers evaluate office locations based on employee commute times.",
            "The product allows users to compare a current office with several potential new locations and understand how each move would affect the team. Instead of relying only on price, location, or intuition, Mapwhizz turns office relocation into a commute-based analysis.",
            "I worked on the project as a UX/UI designer. My role was to redesign the existing portal, join regular client calls, design key parts of the product experience, and prepare the design handoff for development."
          ],
          "cs": [
            "Mapwhizz je B2B webová platforma, která pomáhá konzultantům, office agentům a firemním decision-makerům vyhodnocovat kancelářské lokace podle dojezdových časů zaměstnanců.",
            "Produkt umožňuje porovnat současnou kancelář s několika potenciálními novými lokalitami a zjistit, jak by případné stěhování ovlivnilo tým. Místo rozhodování pouze podle ceny, adresy nebo intuice převádí Mapwhizz výběr kanceláře do konkrétní commute-based analýzy.",
            "Na projektu jsem působil jako UX/UI designer. Mým úkolem bylo navrhnout redesign existujícího portálu, účastnit se pravidelných konzultací s klientem, připravovat návrhy jednotlivých částí produktu a předávat design vývojáři pro implementaci."
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "cs": "Výzva"
        },
        "body": {
          "en": [
            "The project was specific because the client already had an existing version of the product built by a previous team. We were not starting from scratch. The redesign had to improve the user experience, make the interface clearer, and elevate the visual quality of the product while keeping backend changes as limited as possible.",
            "This was especially important in the report area. Many of the outputs were calculated on the backend, and some information that would have been useful from an ideal UX perspective was simply not available in the system. This meant we had to find a practical balance between what would be best for the user, what was technically possible, and what made sense within the limited timeline.",
            "Another challenge was the nature of the product itself. Mapwhizz works with data that supports important business decisions. The interface had to feel clear, professional, and trustworthy. It should not feel like a generic analytics dashboard, but rather like a decision-support tool that helps clients quickly understand the impact of each office option on employees."
          ],
          "cs": [
            "Projekt byl specifický tím, že klient už měl jednu verzi produktu hotovou od předchozího týmu. Nezačínali jsme tedy na čistém papíře. Redesign musel zlepšit uživatelskou zkušenost, zpřehlednit rozhraní a posunout produkt vizuálně, ale zároveň co nejméně zasahovat do existující backendové logiky.",
            "To bylo nejvýraznější hlavně u reportu. Velká část výstupů se počítala na backendu a některé informace, které by byly z pohledu ideálního UX užitečné, v systému jednoduše nebyly dostupné. Bylo proto nutné hledat kompromis mezi tím, co by bylo nejlepší pro uživatele, co bylo technicky možné a co dávalo smysl v rámci omezeného času.",
            "Další výzvou byl samotný charakter produktu. Mapwhizz pracuje s daty, která mají pomáhat při důležitých firemních rozhodnutích. Rozhraní proto muselo být přehledné, profesionální a důvěryhodné. Nemělo působit jako běžný analytický dashboard, ale spíš jako nástroj, který pomáhá klientům rychle pochopit dopad jednotlivých kancelářských možností na zaměstnance."
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "cs": "Přístup"
        },
        "body": {
          "en": [
            "I started from the existing product, the available backend logic, and the client’s brand guidelines. The goal was not to completely rebuild the platform, but to improve its usability, visual hierarchy, and overall product experience while respecting the technical constraints.",
            "My focus was on clearer screen structure, better data presentation, and easier navigation through the report. Key outputs such as the recommended office, average commute change, and side-by-side comparison of locations had to be easy to scan and understand, even for users who do not want to explore every detail of the data.",
            "Close collaboration with the client was an important part of the process. Through regular online calls, we reviewed designs, discussed feedback, and refined individual parts of the interface step by step. The client was highly detail-oriented, so a lot of attention went into UX logic, visual hierarchy, spacing, and the overall feel of the product.",
            "Because the timeline was limited, we also used AI-assisted prototyping during the process. This helped us explore different options faster, iterate more efficiently, and move client discussions forward with more concrete design directions."
          ],
          "cs": [
            "Při návrhu jsem vycházel z existujícího produktu, dostupné backendové logiky a brand guidelines klienta. Cílem nebylo produkt kompletně přestavět, ale najít způsob, jak zlepšit jeho použitelnost, vizuální hierarchii a celkový dojem při zachování technických limitů.",
            "Zaměřil jsem se hlavně na jasnější strukturu obrazovek, přehlednější práci s daty a lepší orientaci v reportu. Nejdůležitější výstupy, jako doporučená kancelář, průměrná změna dojezdového času nebo srovnání jednotlivých lokalit, musely být snadno čitelné a rychle pochopitelné i pro lidi, kteří se do dat nechtějí nořit příliš hluboko.",
            "Důležitou součástí procesu byla úzká spolupráce s klientem. Během pravidelných online hovorů jsme společně procházeli návrhy, řešili detaily a postupně ladili jednotlivé části rozhraní. Klient byl velmi detail-oriented, takže se hodně pozornosti věnovalo nejen UX logice, ale i vizuálním detailům, hierarchii, spacingu a celkovému dojmu z produktu.",
            "Kvůli omezenému času jsme do procesu zapojili také AI-assisted prototyping. To nám pomohlo rychleji zkoušet různé varianty, iterovat nad návrhy a efektivněji posouvat diskuzi s klientem. Díky tomu bylo možné rychleji ověřovat směr a soustředit více energie na konkrétní rozhodnutí v designu."
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "cs": "Výstup"
        },
        "body": {
          "en": [
            "The result is a redesigned B2B platform that moves Mapwhizz toward a cleaner, more premium, and more usable SaaS experience. The new interface better supports the core purpose of the product: helping users compare office locations, understand employee commute impact, and prepare a clear foundation for decision-making.",
            "The project also shows how to approach a redesign with strong technical constraints. Instead of designing an ideal solution without limits, the process required pragmatic decisions — improving as much as possible, respecting the existing system, and identifying where backend changes were truly worth making.",
            "The product is currently being finalized and is expected to launch soon, so performance data is not available yet."
          ],
          "cs": [
            "Výsledkem je redesign B2B platformy, který posouvá Mapwhizz směrem k čistšímu, prémiovějšímu a použitelnějšímu SaaS produktu. Nové rozhraní lépe podporuje hlavní účel produktu: pomoci uživatelům porovnat kancelářské lokace, pochopit dopad na zaměstnance a připravit srozumitelný podklad pro rozhodování.",
            "Projekt zároveň ukázal, jak pracovat s redesignem produktu, který má jasná technická omezení. Místo ideálního řešení bez limitů bylo potřeba navrhovat pragmaticky — zlepšit maximum možného, respektovat existující systém a zároveň najít místa, kde se backendové úpravy opravdu vyplatí.",
            "Produkt se momentálně dokončuje a brzy by měl být spuštěn, takže výkonnostní data zatím nejsou k dispozici."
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
      "cs": "Produktový a vizuální směr pro sportovní platformu propojující komunitu, obsah a digitální služby."
    },
    "year": "2025–2026",
    "image": "/images/sportelo/sportelo_thumbnail.png",
    "imageAlt": "Sportelo athlete platform — app and brand identity overview",
    "imageObjectPosition": "center 30%",
    "aspect": "tall",
    "summary": {
      "en": "Visual direction and product redesign for a sports platform.",
      "cs": "Vizuální směr a produktový redesign pro sportovní platformu."
    },
    "role": "UX/UI Designer",
    "client": "Sportelo",
    "sections": [
      {
        "slot": "context",
        "heading": {
          "en": "Overview",
          "cs": "Přehled"
        },
        "body": {
          "en": [
            "Sportelo is a sports platform where the goal was to move the visual identity forward and create a new direction for its digital products, mainly the website, booking system, and mobile app.",
            "I worked on the project as a UX/UI designer. My role included exploring a new visual direction for the brand, designing selected digital parts, and redesigning the booking system and mobile app. The goal was to create a more modern, energetic, and consistent digital experience that would better fit the sports environment."
          ],
          "cs": [
            "Sportelo je sportovní platforma, u které bylo cílem posunout vizuální identitu a připravit nový směr pro její digitální produkty, především web, rezervační systém a mobilní aplikaci.",
            "Na projektu jsem působil jako UX/UI designer. Pracoval jsem na hledání nového vizuálního směru značky, návrhu vybraných digitálních částí a redesignu rezervačního systému a aplikace. Cílem bylo vytvořit modernější, energičtější a konzistentnější digitální podobu značky, která by lépe odpovídala sportovnímu prostředí."
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "cs": "Výzva"
        },
        "body": {
          "en": [
            "The project combined several areas at once: visual identity, website, booking system, and mobile app. The challenge was to design product-related parts while the brand direction was still evolving.",
            "Colors, typography, and the overall visual tone were being refined throughout the process, which naturally affected the UI work as well. The design process required flexibility, fast iterations, and the ability to adapt to new decisions without losing the overall direction.",
            "It was important to create something that would not work only as a one-off visual update, but as a usable foundation for future digital outputs of the brand."
          ],
          "cs": [
            "Projekt kombinoval několik oblastí najednou: vizuální identitu, web, rezervační systém a mobilní aplikaci. Výzvou bylo navrhovat produktové části v momentě, kdy se samotný brand ještě postupně vyvíjel.",
            "Barvy, typografie a celkový vizuální tón značky se ladily průběžně, což ovlivňovalo i navazující UI návrhy. Design proces proto vyžadoval flexibilitu, rychlé iterace a schopnost přizpůsobovat se novým rozhodnutím bez toho, aby se ztratil celkový směr.",
            "Důležité bylo najít řešení, které nebude fungovat jen jako jednorázový vizuál, ale jako použitelný základ pro další digitální výstupy značky."
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "cs": "Přístup"
        },
        "body": {
          "en": [
            "I started by exploring a visual direction that could give Sportelo a stronger character and better express the energy of a sports platform. I worked with colors, typography, UI elements, and the overall brand feeling to make the product feel more modern, dynamic, and consistent across different touchpoints.",
            "The work also included redesigning the booking system and designing the mobile app. For the booking system, I focused mainly on clarity, easier orientation, and more visible key actions. For the app, the focus was on defining the visual style, screen structure, and the overall feel of the experience.",
            "Because the project moved quickly, the design process had to be pragmatic. Some parts were developed as more detailed product designs, while others served as a direction that the team could continue building on. The priority was to move the brand and product forward and create a foundation that could be further developed."
          ],
          "cs": [
            "Začal jsem hledáním vizuálního směru, který by Sportelu dodal výraznější charakter a lépe vystihl energii sportovní platformy. Pracoval jsem s barevností, typografií, UI prvky a celkovým pocitem ze značky tak, aby výsledek působil moderněji, živěji a konzistentněji napříč různými částmi produktu.",
            "Součástí práce byl také redesign rezervačního systému a návrh mobilní aplikace. U rezervačního systému jsem se zaměřil hlavně na přehlednost, jednodušší orientaci a jasnější práci s důležitými akcemi. U aplikace šlo především o nastavení vizuálního stylu, struktury obrazovek a celkového pocitu z používání.",
            "Kvůli rychlému tempu projektu bylo potřeba navrhovat pragmaticky. Některé části vznikaly jako detailnější produktové návrhy, jiné spíše jako směr, ze kterého mohl tým dál vycházet. Důležité bylo posunout značku i produkt dopředu a vytvořit základ, který bude možné dále rozvíjet."
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "cs": "Výstup"
        },
        "body": {
          "en": [
            "The result was a set of visual proposals and product directions that helped move Sportelo toward a clearer digital style. The project created a foundation for further work on the brand, booking system, and mobile app.",
            "The designs helped align the visual direction, explore possible product improvements, and give the team concrete material to build on. The project also highlighted how important a stable brand foundation is when designing larger digital products."
          ],
          "cs": [
            "Výsledkem byla sada vizuálních návrhů a produktových směrů, které pomohly Sportelu posunout se k jasnějšímu digitálnímu stylu. Projekt vytvořil základ pro další práci na značce, rezervačním systému a mobilní aplikaci.",
            "Návrhy pomohly sjednotit vizuální směr, ukázat možnosti dalšího rozvoje a dát týmu konkrétní podklady, na kterých bylo možné dál stavět. Projekt zároveň dobře ukázal, jak důležitý je stabilní brandový základ při návrhu větších digitálních produktů."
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
      "cs": "Web pro platformu, která pomáhá lidem se zdravotním nebo sociálním znevýhodněním najít práci a podporu."
    },
    "year": "2025",
    "image": "/images/optimia-socialpoint/thumbnail.jpg",
    "imageAlt": "Social Point website",
    "aspect": "tall",
    "summary": {
      "en": "Designing a website that opens job opportunities to people with disabilities",
      "cs": "Návrh webu, který otevírá pracovní příležitosti lidem se zdravotním znevýhodněním"
    },
    "role": "UX/UI designer",
    "client": "Social Point",
    "sections": [
      {
        "slot": "overview",
        "heading": {
          "en": "Overview",
          "cs": "Přehled"
        },
        "body": {
          "en": [
            "Social Point helps people with disabilities find employment and access the support they may need when entering the job market. The goal of the project was to create a new website that clearly presents the organization’s services and gives visitors an accessible place to explore job opportunities and related information.",
            "I worked on the project as a UX/UI designer. I established the initial visual foundation of the website, defined the colors and key UI components, and designed most of its pages. My work also included creating supporting visuals with the help of AI and collaborating closely with a senior designer, project manager, and developer."
          ],
          "cs": [
            "Social Point pomáhá lidem se zdravotním znevýhodněním získat pracovní uplatnění a podporu, kterou při vstupu na pracovní trh potřebují. Cílem projektu bylo vytvořit nový web, který srozumitelně představí služby organizace a nabídne návštěvníkům přehledné místo pro hledání pracovních příležitostí a dalších informací.",
            "Na projektu jsem působil jako UX/UI designer. Připravil jsem základ vizuálního stylu webu, nastavil barvy a klíčové UI komponenty a následně navrhl většinu jednotlivých stránek. Součástí práce byla také tvorba doprovodných vizuálů s využitím AI a úzká spolupráce se seniorním designerem, project managerem a vývojářem."
          ]
        }
      },
      {
        "slot": "challenge",
        "heading": {
          "en": "Challenge",
          "cs": "Výzva"
        },
        "body": {
          "en": [
            "This was one of my first projects after joining a new team. In addition to designing the website itself, it became an opportunity to learn how to collaborate effectively across design, project management, and development.",
            "The website structure and content were defined by the senior designer together with the client. My responsibility was to translate that foundation into a consistent visual interface and design the individual pages as parts of one coherent experience.",
            "The project also had a tight timeline. We needed to establish the core UI, design most of the website, and respond to ongoing client comments and technical feedback within a limited amount of time."
          ],
          "cs": [
            "Projekt patřil mezi mé první úkoly po nástupu do nového týmu. Vedle samotného návrhu webu pro mě proto představoval také příležitost naučit se efektivně spolupracovat s dalšími lidmi napříč designem, řízením projektu a vývojem.",
            "Strukturu webu a obsah připravoval seniorní designer společně s klientem. Mým úkolem bylo převést tento základ do konzistentního vizuálního rozhraní a navrhnout jednotlivé stránky tak, aby působily jako součást jednoho celku.",
            "Výrazným omezením byl krátký časový rámec. Bylo potřeba rychle vytvořit základní UI systém, navrhnout většinu webu a průběžně reagovat na připomínky klienta i technickou zpětnou vazbu vývojáře."
          ]
        }
      },
      {
        "slot": "approach",
        "heading": {
          "en": "Approach",
          "cs": "Přístup"
        },
        "body": {
          "en": [
            "The client provided a visual reference that defined the general direction they wanted to follow. Based on it, I created the color palette, core components, and visual style that were then applied across most pages of the website.",
            "Because several people needed to work with the design during different stages of the project, structuring the Figma document became an important part of my role. I learned how to organize components, screens, and files so that the senior designer and developer could navigate the work efficiently and continue from it without unnecessary friction.",
            "I stayed in close contact with the developer through in-person discussions, messages, and online calls. This gave me the opportunity to discuss feasibility, receive direct technical feedback, and refine details so the designs could be implemented realistically. The project helped me understand that good design is not only about the final screens, but also about how clearly the work is prepared for the rest of the team."
          ],
          "cs": [
            "Při návrhu vizuálního směru jsem vycházel z reference, kterou poskytl klient. Na jejím základě jsem vytvořil barevnost, základní komponenty a styl, který se následně promítl do většiny stránek webu.",
            "Protože na designu pracovalo více lidí v různých fázích projektu, důležitou součástí práce byla také struktura Figma dokumentu. Učil jsem se připravovat soubory, komponenty a jednotlivé obrazovky tak, aby se v nich mohl snadno orientovat seniorní designer a později i vývojář.",
            "S developerem jsme byli v průběžném kontaktu osobně, přes zprávy i online hovory. Díky tomu jsem mohl konzultovat proveditelnost návrhů, získávat přímou technickou zpětnou vazbu a upravovat detaily tak, aby byl design realistický pro implementaci. Projekt mi pomohl lépe pochopit, že kvalitní návrh není jen výsledná obrazovka, ale také způsob, jakým je práce připravená pro ostatní členy týmu."
          ]
        }
      },
      {
        "slot": "outcome",
        "heading": {
          "en": "Outcome",
          "cs": "Výstup"
        },
        "body": {
          "en": [
            "The result is a new Social Point website that presents its services and helps people with disabilities explore available job opportunities and forms of support.",
            "For me, the project was an important step from working independently toward designing within a real multidisciplinary team. I gained practical experience in establishing a UI foundation, organizing a shared Figma file, collaborating with development, and delivering a large number of pages within a tight timeline.",
            "Looking back, there are visual and systematic decisions I would approach differently today. That is also what makes the project a useful reflection of my professional progress and the experience I gained from one of my first assignments in a new team."
          ],
          "cs": [
            "Výsledkem je nový web Social Pointu, který představuje jeho služby a pomáhá lidem se zdravotním znevýhodněním lépe se zorientovat v dostupných pracovních příležitostech a možnostech podpory.",
            "Pro mě byl projekt důležitým krokem od samostatné designérské práce k navrhování v reálném multidisciplinárním týmu. Získal jsem zkušenost s přípravou UI základů, organizací společného Figma souboru, komunikací s vývojářem a rychlým zpracováním většího množství stránek pod časovým tlakem.",
            "S dnešním odstupem bych některá vizuální i systémová rozhodnutí řešil jinak. Právě díky tomu ale projekt dobře ukazuje můj profesní posun a zkušenosti, které jsem si z jedné z prvních zakázek v novém týmu odnesl."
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
      "cs": "Vizuální identita pro beauty studio — logo, vizitky a vizuální styl."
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
