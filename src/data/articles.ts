import { galleries } from "./galleries";
import type { Article } from "./types";

const rawArticles: Omit<Article, "gallery">[] = [
  {
    "slug": "ferrari-499p",
    "title": {
      "en": "Ferrari 499P from scratch: Best 3D Graphics of the Semester",
      "cs": "Ferrari 499P od nuly: nejlepší 3D grafika semestru"
    },
    "description": {
      "en": "A full 3D model of the Ferrari 499P built in Blender — modelling, texturing, lighting and render series that won Best 3D Graphics of the Semester at Multifest.",
      "cs": "Kompletní 3D model Ferrari 499P v Blenderu — modelování, textury, nasvícení a série renderů, která získala ocenění Nejlepší 3D grafika semestru na Multifestu."
    },
    "image": "/images/articles/ferrari/ferrari1.png",
    "imageAlt": "Ferrari 499P 3D render — front three-quarter view",
    "date": "2024",
    "height": "sm",
    "badge": {
      "src": "/images/articles/ferrari/best-3d-award-badge.png",
      "alt": "Best 3D Award — semester winner"
    },
    "summary": {
      "en": "I created a full 3D model of the Ferrari 499P in Blender using a blueprint and photo references, built the textures in Substance Painter, and produced a series of renders from different angles. The project won Best 3D Graphics of the Semester at Multifest.",
      "cs": "V Blenderu jsem kompletně vymodeloval Ferrari 499P podle blueprintu a fotografií, vytvořil vlastní textury v Substance Painteru a připravil sérii renderů z různých úhlů. Projekt byl na Multifestu oceněn jako Nejlepší 3D grafika semestru."
    },
    "body": {
      "en": [
        "As part of a 3D graphics course during my multimedia studies at VŠE, I created a custom 3D model of the Ferrari 499P and a series of around six renders from different angles.",
        "I chose the Ferrari 499P mainly because I loved its design. I had already worked on a Formula-style car before, but this time I wanted to try something different — a car with a more challenging shape, a distinctive silhouette and a motorsport aesthetic that personally interests me.",
        "The entire model was built from scratch. I worked with a purchased blueprint and a large number of photo references. The most challenging part was the modelling itself, especially the body shape, because the Ferrari 499P has a complex form with many specific aerodynamic details. In addition to the model, I also created the textures, materials, scene setup, lighting and final post-production.",
        "The project was made using Blender, Substance Painter and Photoshop. Blender was used for modelling, scene setup and rendering, Substance Painter for texturing, and Photoshop for final adjustments.",
        "The final output was a series of renders designed to present not only the car model itself, but also its visual character. I wanted the images to feel like finished compositions with their own environment, lighting and atmosphere — not just a technical modelling exercise.",
        "The project was later nominated at Multifest, a semester event organized as part of the multimedia programme at VŠE, where selected student works are presented and awarded. In the public voting among nominated 3D renders, the project won Best 3D Graphics of the Semester.",
        "The feedback was very positive. The project received recognition through the voting, but also from classmates and teachers. I was also told that the work is shown to following students as an example in 3D graphics classes.",
        "Although 3D graphics is not my main professional focus today, I still see it as a visual hobby I would like to return to — especially through motorsport-related projects, which continue to inspire me."
      ],
      "cs": [
        "V rámci předmětu 3D grafika při studiu multimédií na VŠE jsem vytvořil vlastní 3D model závodního vozu Ferrari 499P a sérii přibližně šesti renderů z různých úhlů.",
        "Ferrari 499P jsem si vybral hlavně proto, že se mi jeho design vizuálně líbil. Už předtím jsem měl zkušenost s modelováním formule, ale tentokrát jsem chtěl zkusit něco trochu jiného — auto s náročnějším tvarem, výraznou siluetou a motorsportovou estetikou, která mě osobně baví.",
        "Celý model jsem tvořil od nuly. Pracoval jsem s koupeným blueprintem a velkým množstvím fotografických referencí. Největší výzvou bylo samotné modelování karoserie, protože tvar Ferrari 499P je poměrně komplexní a plný specifických aerodynamických detailů. Kromě modelu jsem si sám připravil také textury, materiály, scénu, nasvícení a finální postprodukci.",
        "Projekt vznikal v Blenderu, Substance Painteru a Photoshopu. Blender jsem použil pro modelování, scénu a rendery, Substance Painter pro texturování a Photoshop pro finální úpravy výstupů.",
        "Výsledkem byla série renderů, které měly ukázat nejen samotný model auta, ale i jeho vizuální charakter. Chtěl jsem, aby výstupy nepůsobily jen jako technické cvičení, ale jako hotové obrazové kompozice s vlastním prostředím, světlem a atmosférou.",
        "Projekt byl následně nominován na Multifestu, semestrální akci studia multimédií na VŠE, kde se prezentují a oceňují nejlepší studentské výstupy. Ve veřejném hlasování mezi nominovanými 3D rendery získal ocenění Nejlepší 3D grafika semestru.",
        "Odezva na projekt byla velmi pozitivní. Práce získala uznání nejen v rámci hlasování, ale i mezi spolužáky a vyučujícími. Bylo mi také řečeno, že se tento výstup ukazuje dalším studentům jako příklad v hodinách 3D grafiky.",
        "Dnes se 3D grafice nevěnuji primárně profesně, ale pořád ji vnímám jako oblast, ke které bych se rád vracel jako k osobnímu vizuálnímu hobby — hlavně v propojení s motorsportem, který mě dlouhodobě baví."
      ]
    }
  },
  {
    "slug": "rb18-3d-printed-model",
    "title": {
      "en": "The school project people wanted to buy",
      "cs": "Maturitní práce, kterou chtěli lidé koupit"
    },
    "description": {
      "en": "A fan-made 3D printed Formula 1 model inspired by Red Bull Racing — modelled in Blender, 200+ hours of work, 30,000+ views online.",
      "cs": "Fan-made 3D tištěný model formule inspirovaný Red Bull Racing — vytvořený v Blenderu, přes 200 hodin práce, 30 000+ zobrazení online."
    },
    "image": "/images/rb18/thumbnail.jpeg",
    "imageAlt": "Fan-made 3D printed RB18 Formula 1 model",
    "date": "2023",
    "height": "lg",
    "summary": {
      "en": "A fan-made 3D printed F1 model that took over 200 hours to build and reached more than 30,000 views online.",
      "cs": "Příběh fan-made 3D tištěného modelu formule, který mi zabral přes 200 hodin práce a získal přes 30 000 zobrazení online."
    },
    "sections": [
      {
        "heading": {
          "en": "About the project",
          "cs": "O projektu"
        },
        "body": {
          "en": [
            "This project started as my final school assignment. I wanted to create something that would not feel like just another school project, but a piece of work I genuinely cared about — something that would challenge my design thinking, technical skills, and attention to detail.",
            "I decided to model and 3D print a fan-made RB18 Formula 1 car inspired by Red Bull Racing. The project was created mainly in Blender, and the final physical model was approximately 40 cm long.",
            "From the first modelling steps to the final result, the project took around 200 hours of work, not including the actual printing time."
          ],
          "cs": [
            "Tenhle projekt vznikl jako moje maturitní práce. Chtěl jsem vytvořit něco, co nebude jen školní zadání splněné pro známku, ale projekt, který mě bude opravdu bavit a zároveň mě donutí řešit design, technické limity i finální zpracování do detailu.",
            "Rozhodl jsem se proto vymodelovat a 3D vytisknout fan-made model formule RB18 inspirovaný Red Bull Racing. Celý projekt vznikal primárně v Blenderu a výsledný fyzický model měl přibližně 40 cm na délku.",
            "Od prvního modelování až po finální výsledek mi projekt zabral zhruba 200 hodin práce, bez započítání samotného času tisku."
          ]
        }
      },
      {
        "heading": {
          "en": "Project in numbers",
          "cs": "Projekt v číslech"
        },
        "stats": [
          {
            "value": {
              "en": "200+",
              "cs": "200+"
            },
            "label": {
              "en": "hours of work",
              "cs": "hodin práce"
            }
          },
          {
            "value": {
              "en": "40 cm",
              "cs": "40 cm"
            },
            "label": {
              "en": "model length",
              "cs": "délka modelu"
            }
          },
          {
            "value": {
              "en": "99.7%",
              "cs": "99,7%"
            },
            "label": {
              "en": "positive review ratio",
              "cs": "poměr pozitivního hodnocení"
            }
          },
          {
            "value": {
              "en": "30,000+",
              "cs": "30 000+"
            },
            "label": {
              "en": "total views",
              "cs": "zobrazení celkem"
            }
          }
        ]
      },
      {
        "heading": {
          "en": "The challenge",
          "cs": "Výzva"
        },
        "body": {
          "en": [
            "The biggest technical challenge was the modelling itself. A Formula 1 car has a very complex shape, many aerodynamic details, and several parts that are extremely thin in real life.",
            "To make the model work as a physical 3D print, I had to adjust some elements so they would still look visually accurate, but also be strong enough and printable at this scale. It was not just about creating a model that looked good on screen. Every part had to make sense as a real object.",
            "A lot of things went wrong along the way. Some prints failed, some parts had to be redesigned, and I had to solve practical issues such as color choices, part connections, and the overall quality of the final finish.",
            "It was not an easy project, but that was also what made it exciting. It combined motorsport, 3D modelling, technical problem-solving, and a lot of patience."
          ],
          "cs": [
            "Největší technickou výzvou bylo samotné modelování. Formule má velmi komplexní tvar, spoustu aerodynamických detailů a mnoho částí, které jsou v reálném měřítku extrémně tenké.",
            "Aby model fungoval jako fyzický 3D tisk, musel jsem některé prvky upravit tak, aby byly stále vizuálně věrné, ale zároveň dostatečně pevné a tisknutelné v daném měřítku. Nešlo tedy jen o to vytvořit model, který dobře vypadá na obrazovce. Každý díl musel dávat smysl i jako reálný objekt.",
            "V průběhu projektu se objevila spousta problémů. Některé tisky se nepovedly, některé části bylo potřeba předělat a řešil jsem i praktické věci jako výběr barev, návaznost jednotlivých dílů nebo kvalitu finálního zpracování.",
            "Nebyl to jednoduchý projekt, ale právě díky tomu mě tolik bavil. Kombinoval motorsport, 3D modelování, technické přemýšlení a trpělivou ruční práci."
          ]
        }
      },
      {
        "heading": {
          "en": "The process",
          "cs": "Proces"
        },
        "body": {
          "en": [
            "I built the project step by step, part by part. Throughout the process, I had to constantly balance visual accuracy with the limitations of 3D printing.",
            "Some details had to be simplified, others had to be strengthened, and some parts required a completely different approach to make them work at this scale. Formula 1 cars are full of thin, sharp, and complex elements that may look good in a digital model, but quickly hit physical limits once they need to be printed.",
            "The process was not only about modelling. It also involved testing, fixing, reprinting, and gradually refining the final result. It was a project where the digital design constantly had to meet the reality of a physical object.",
            "In the end, the result turned out exactly the way I hoped. I received the highest grade for the final school defense, but looking back, what happened afterwards became even more interesting to me."
          ],
          "cs": [
            "Projekt jsem stavěl postupně, část po části. Musel jsem neustále balancovat mezi vizuální přesností a technickými limity 3D tisku.",
            "Některé detaily bylo potřeba zjednodušit, jiné zesílit a u některých částí najít úplně jiný způsob, jak je v tomhle měřítku vytvořit. Formule je plná tenkých, ostrých a složitě tvarovaných prvků, které v digitálním modelu mohou vypadat dobře, ale při tisku začnou rychle narážet na fyzické limity materiálu.",
            "Součástí procesu tak nebylo jen modelování, ale i testování, opravy, opakované tisky a postupné ladění výsledku. Byl to projekt, kde se digitální návrh velmi rychle potkával s realitou fyzického objektu.",
            "Výsledek se nakonec povedl podle mých představ. U maturitní obhajoby jsem dostal nejlepší známku, ale zpětně pro mě bylo ještě zajímavější to, co se stalo potom."
          ]
        }
      },
      {
        "heading": {
          "en": "Social media response",
          "cs": "Reakce na sociálních sítích"
        },
        "body": {
          "en": [
            "After sharing the project online, it received much more attention than I expected. It performed especially well on Reddit in the Red Bull Racing fan community, where it became one of the top posts.",
            "People in the comments asked whether they could buy the model or get the STL files. At the time, I decided not to sell it because I was not sure about the rights and monetization rules around fan-made work inspired by Formula 1 teams.",
            "Even without selling it, the response meant a lot. What started as a school assignment and personal hobby suddenly reached a community of people who shared the same passion for motorsport."
          ],
          "cs": [
            "Po zveřejnění online získal projekt mnohem větší pozornost, než jsem čekal. Nejvíce se chytil na Redditu v komunitě fanoušků Red Bull Racing, kde se dostal mezi nejlepší příspěvky.",
            "Lidé se v komentářích ptali, jestli by si model mohli koupit, případně jestli bych jim poskytl STL soubory. V té době jsem se ale rozhodl model neprodávat, protože jsem si nebyl jistý, jak by to bylo s právy a monetizací fan-made modelu inspirovaného F1 týmem.",
            "I bez prodeje pro mě ale reakce znamenaly hodně. Projekt, který začal jako maturitní práce a osobní hobby, najednou zaujal komunitu lidí, kteří mají k motorsportu podobný vztah jako já."
          ]
        }
      },
      {
        "heading": {
          "en": "What I learned",
          "cs": "Co mi projekt dal"
        },
        "body": {
          "en": [
            "This project gave me much more than experience with Blender and 3D printing. It taught me patience, attention to detail, and how to solve problems that only appear when a digital design becomes a physical object.",
            "It also showed me the value of personal projects. Even when they are not made for a client, a deadline, or a commercial outcome, they can often teach you more than a standard assignment.",
            "I am still proud of this model today. And I have been thinking more and more about returning to this type of project again — this time purely for fun."
          ],
          "cs": [
            "Tenhle projekt mi dal mnohem víc než jen zkušenost s Blenderem a 3D tiskem. Naučil mě trpělivosti, práci s detailem a řešení problémů, které se objeví až ve chvíli, kdy se digitální návrh začne měnit ve fyzický objekt.",
            "Ukázal mi taky, že osobní projekty mají hodnotu. I když nevznikají pro klienta, deadline nebo komerční výsledek, dokážou člověka posunout často víc než běžné zadání.",
            "Dodnes jsem na tenhle model pyšný. A čím dál víc přemýšlím, že bych se k podobnému typu projektu znovu vrátil — tentokrát čistě pro radost."
          ]
        }
      }
    ]
  },
  {
    "slug": "nevypustdusi-merch",
    "title": {
      "en": "Designing merch for mental health is not just about graphics",
      "cs": "Navrhnout merch pro téma duševního zdraví není jen o grafice"
    },
    "description": {
      "en": "A school project for Nevypusť duši where we explored how to turn a sensitive topic into merchandise with meaning and visual strength.",
      "cs": "Školní projekt pro Nevypusť duši, ve kterém jsme hledali, jak citlivé téma převést do merche, který má smysl i vizuální sílu."
    },
    "image": "/images/articles/nevypustdusi/nevypustdusi_taska.jpg",
    "imageAlt": "Nevypusť duši — tote bag merch design",
    "date": "2025",
    "height": "md",
    "summary": {
      "en": "A school project for Nevypusť duši where we explored how to turn a sensitive topic into merchandise with meaning and visual strength.",
      "cs": "Školní projekt pro Nevypusť duši, ve kterém jsme hledali, jak citlivé téma převést do merche, který má smysl i vizuální sílu."
    },
    "body": {
      "en": [
        "This project was created at school as part of the Introduction to Multimedia course. The assignment was to design merchandise for Nevypusť duši, a Czech non-profit organization focused on mental health awareness and improving mental health care in the Czech Republic.",
        "From the beginning, it was clear that this would not be just about creating a nice graphic for a T-shirt or tote bag. Mental health is a sensitive topic, and the design had to treat it with care. The merchandise needed to feel visually appealing, but it could not be superficial, cheap, or disconnected from the organization’s values.",
        "Our work was mainly based on the official website and brand manual of Nevypusť duši. We tried to understand their visual language, tone of voice, and the way they communicate topics that can be deeply personal for many people. The goal was not to create something completely separate from the existing identity, but to design merchandise that would naturally build on it while bringing in new ideas.",
        "During the process, we explored different visual directions, motifs, and formats. We were looking for a balance between simplicity, visual impact, and a message that people would actually want to wear or use. For me personally, it was an interesting experience in seeing how design can work outside of digital products — not as an interface, but as a carrier of values, attitude, and meaning.",
        "The project received very positive feedback directly from Nevypusť duši. They appreciated the professional and creative approach, the sensitive handling of the topic, and the ability to listen to their needs. Some of the designs were even considered for their future merchandise.",
        "This project reminded me that good design is not always about products, conversion, or usability. Sometimes its role is to carry an idea in a way that feels visually strong, human, and respectful of the context it belongs to."
      ],
      "cs": [
        "Tenhle projekt vznikl ve škole v rámci předmětu Úvod do multimédií. Zadáním bylo navrhnout merch pro neziskovou organizaci Nevypusť duši, která šíří povědomí o duševním zdraví a aktivně se podílí na zlepšování péče o duševní zdraví v Česku.",
        "Od začátku bylo jasné, že tohle nebude jen o hezké grafice na tričko nebo plátěnou tašku. Téma duševního zdraví vyžaduje citlivější přístup. Design musel být vizuálně atraktivní, ale zároveň nesměl působit povrchně, lacině nebo odtrženě od hodnot organizace.",
        "Při práci jsme vycházeli především z oficiálního webu a brand manuálu Nevypusť duši. Snažili jsme se pochopit jejich vizuální jazyk, tón komunikace a způsob, jakým mluví o tématech, která mohou být pro mnoho lidí osobní a citlivá. Cílem nebylo vytvořit něco úplně mimo existující identitu, ale navrhnout merch, který na ni přirozeně naváže a zároveň přinese nové nápady.",
        "Během procesu jsme zkoušeli různé vizuální směry, motivy a formáty. Hledali jsme rovnováhu mezi jednoduchostí, výrazností a sdělením, které by lidé opravdu chtěli nosit nebo používat. Pro mě osobně to byla zajímavá zkušenost v tom, jak může design fungovat mimo digitální produkt — ne jako rozhraní, ale jako nosič postoje, hodnot a tématu.",
        "Projekt nakonec získal velmi pozitivní zpětnou vazbu přímo od Nevypusť duši. Ocenili profesionální a kreativní přístup, citlivé uchopení tématu i schopnost naslouchat jejich potřebám. Některé z návrhů dokonce zvažovali pro svůj budoucí merch.",
        "Tenhle projekt mi připomněl, že dobrý design nemusí vždy řešit jen produkt, konverzi nebo použitelnost. Někdy jde hlavně o to, jak vizuálně předat myšlenku tak, aby byla silná, lidská a respektovala kontext, ve kterém vzniká."
      ]
    }
  }
];

export const articles: Article[] = rawArticles.map((article) => ({
  ...article,
  gallery: galleries[article.slug] ?? [],
}));
