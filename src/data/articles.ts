import { galleries } from "./galleries";
import type { Article } from "./types";

const rawArticles: Omit<Article, "gallery">[] = [
  {
    "slug": "ferrari-499p",
    "title": {
      "en": "Ferrari 499P from scratch: Best 3D Graphics of the Semester",
      "ne": "सुरुदेखि निर्माण गरिएको Ferrari 499P: सेमेस्टरको उत्कृष्ट 3D ग्राफिक्स"
    },
    "description": {
      "en": "A full 3D model of the Ferrari 499P built in Blender — modelling, texturing, lighting and render series that won Best 3D Graphics of the Semester at Multifest.",
      "ne": "Blender मा बनाइएको Ferrari 499P को पूर्ण 3D मोडेल — मोडेलिङ, टेक्सचरिङ, लाइटिङ र रेन्डर शृङ्खला, जसले Multifest मा सेमेस्टरको उत्कृष्ट 3D ग्राफिक्स पुरस्कार जित्यो।"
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
      "ne": "ब्लुप्रिन्ट र तस्बिर सन्दर्भ प्रयोग गरेर मैले Blender मा Ferrari 499P को पूर्ण 3D मोडेल तयार पारें, Substance Painter मा टेक्सचर बनाएँ र विभिन्न कोणबाट रेन्डर शृङ्खला निकालें। यस परियोजनाले Multifest मा सेमेस्टरको उत्कृष्ट 3D ग्राफिक्स पुरस्कार जित्यो।"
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
      "ne": [
        "VŠE मा मल्टिमिडिया अध्ययनको क्रममा 3D ग्राफिक्स विषयअन्तर्गत मैले Ferrari 499P को कस्टम 3D मोडेल र विभिन्न कोणबाट करिब छवटा रेन्डरको शृङ्खला तयार पारें।",
        "मलाई Ferrari 499P को डिजाइन निकै मन परेको हुनाले यही कार रोजें। यसअघि मैले फर्मुला-शैलीको कारमा काम गरिसकेको थिएँ, तर यसपटक अझ चुनौतीपूर्ण आकार, विशिष्ट सिलुएट र मोटरस्पोर्ट सौन्दर्य भएको कार प्रयास गर्न चाहन्थें।",
        "सम्पूर्ण मोडेल शून्यबाट बनाइएको थियो। मैले किनिएको ब्लुप्रिन्ट र धेरै तस्बिर सन्दर्भ प्रयोग गरें। सबैभन्दा कठिन भाग कारको बाहिरी बडीको मोडेलिङ थियो, किनकि Ferrari 499P मा धेरै विशिष्ट एरोडाइनामिक विवरणहरू र जटिल बनोट छन्। मोडेलसँगै मैले टेक्सचर, मटेरियल, सिन सेटअप, लाइटिङ र अन्तिम पोस्ट-प्रोडक्सन पनि स्वयं तयार पारें।",
        "परियोजना Blender, Substance Painter र Photoshop प्रयोग गरेर बनाइएको थियो। मोडेलिङ, सिन सेटअप र रेन्डरिङका लागि Blender, टेक्सचरिङका लागि Substance Painter र अन्तिम सुधारका लागि Photoshop प्रयोग गरियो।",
        "अन्तिम नतिजा केवल कारको प्राविधिक मोडेल मात्र नभई त्यसको भिजुअल पहिचान देखाउने रेन्डर शृङ्खला थियो। प्रत्येक तस्बिर आफ्नै वातावरण, प्रकाश र अनुभूतिसहितको पूर्ण कलाकृति जस्तो देखियोस् भन्ने मेरो उद्देश्य थियो।",
        "पछि यो परियोजना VŠE को मल्टिमिडिया कार्यक्रमअन्तर्गत आयोजना हुने सेमेस्टर कार्यक्रम Multifest मा मनोनयन भयो। मनोनित 3D रेन्डरहरूमध्ये सार्वजनिक मतदानबाट यसले सेमेस्टरको उत्कृष्ट 3D ग्राफिक्स पुरस्कार जित्यो।",
        "प्रतिक्रिया अत्यन्त सकारात्मक रह्यो। मतदानबाट मात्र होइन, सहपाठी र शिक्षकहरूबाट पनि प्रशंसा प्राप्त भयो, र आगामी विद्यार्थीहरूलाई 3D ग्राफिक्स कक्षामा उदाहरणका रूपमा यो काम देखाइन्छ भन्ने जानकारी पनि पाएँ।",
        "आज 3D ग्राफिक्स मेरो मुख्य व्यावसायिक क्षेत्र नभए पनि, विशेषगरी मलाई निरन्तर प्रेरित गर्ने मोटरस्पोर्टसँग जोडिएका व्यक्तिगत भिजुअल परियोजनाका रूपमा म यसमा फर्कन चाहन्छु।"
      ]
    }
  },
  {
    "slug": "rb18-3d-printed-model",
    "title": {
      "en": "The school project people wanted to buy",
      "ne": "मानिसहरूले किन्न चाहेको विद्यालय परियोजना"
    },
    "description": {
      "en": "A fan-made 3D printed Formula 1 model inspired by Red Bull Racing — modelled in Blender, 200+ hours of work, 30,000+ views online.",
      "ne": "Red Bull Racing बाट प्रेरित फ्यान-मेड 3D प्रिन्टेड फर्मुला १ मोडेल — Blender मा मोडेल गरिएको, २००+ घण्टाको मिहिनेत, अनलाइन ३०,०००+ भ्यू।"
    },
    "image": "/images/rb18/thumbnail.jpeg",
    "imageAlt": "Fan-made 3D printed RB18 Formula 1 model",
    "date": "2023",
    "height": "lg",
    "summary": {
      "en": "A fan-made 3D printed F1 model that took over 200 hours to build and reached more than 30,000 views online.",
      "ne": "निर्माण गर्न २०० घण्टाभन्दा बढी लागेको र अनलाइन ३०,००० भन्दा धेरै पटक हेरिएको फ्यान-मेड 3D प्रिन्टेड F1 मोडेल।"
    },
    "sections": [
      {
        "heading": {
          "en": "About the project",
          "ne": "परियोजनाको बारेमा"
        },
        "body": {
          "en": [
            "This project started as my final school assignment. I wanted to create something that would not feel like just another school project, but a piece of work I genuinely cared about — something that would challenge my design thinking, technical skills, and attention to detail.",
            "I decided to model and 3D print a fan-made RB18 Formula 1 car inspired by Red Bull Racing. The project was created mainly in Blender, and the final physical model was approximately 40 cm long.",
            "From the first modelling steps to the final result, the project took around 200 hours of work, not including the actual printing time."
          ],
          "ne": [
            "यो परियोजना मेरो विद्यालयको अन्तिम असाइनमेन्टका रूपमा सुरु भएको थियो। म केवल औपचारिकता पूरा गर्ने परियोजना होइन, साँच्चै मनले चाहेको र मेरो डिजाइन सोच, प्राविधिक सीप र सूक्ष्मताप्रतिको ध्यानलाई चुनौती दिने सिर्जना बनाउन चाहन्थें।",
            "त्यसैले मैले Red Bull Racing बाट प्रेरित फ्यान-मेड RB18 फर्मुला १ कार मोडेल गरी 3D प्रिन्ट गर्ने निर्णय गरें। यो मुख्यतः Blender मा बनाइएको थियो र अन्तिम भौतिक मोडेल करिब ४० सेन्टिमिटर लामो थियो।",
            "सुरुवाती मोडेलिङदेखि अन्तिम रूप दिँदासम्म, प्रिन्टिङ समय बाहेक नै करिब २०० घण्टाको मिहिनेत लाग्यो।"
          ]
        }
      },
      {
        "heading": {
          "en": "Project in numbers",
          "ne": "अंकमा परियोजना"
        },
        "stats": [
          {
            "value": {
              "en": "200+",
              "ne": "२००+"
            },
            "label": {
              "en": "hours of work",
              "ne": "घण्टाको काम"
            }
          },
          {
            "value": {
              "en": "40 cm",
              "ne": "४० सेमी"
            },
            "label": {
              "en": "model length",
              "ne": "मोडेलको लम्बाइ"
            }
          },
          {
            "value": {
              "en": "99.7%",
              "ne": "९९.७%"
            },
            "label": {
              "en": "positive review ratio",
              "ne": "सकारात्मक प्रतिक्रिया दर"
            }
          },
          {
            "value": {
              "en": "30,000+",
              "ne": "३०,०००+"
            },
            "label": {
              "en": "total views",
              "ne": "जम्मा भ्यू"
            }
          }
        ]
      },
      {
        "heading": {
          "en": "The challenge",
          "ne": "चुनौती"
        },
        "body": {
          "en": [
            "The biggest technical challenge was the modelling itself. A Formula 1 car has a very complex shape, many aerodynamic details, and several parts that are extremely thin in real life.",
            "To make the model work as a physical 3D print, I had to adjust some elements so they would still look visually accurate, but also be strong enough and printable at this scale. It was not just about creating a model that looked good on screen. Every part had to make sense as a real object.",
            "A lot of things went wrong along the way. Some prints failed, some parts had to be redesigned, and I had to solve practical issues such as color choices, part connections, and the overall quality of the final finish.",
            "It was not an easy project, but that was also what made it exciting. It combined motorsport, 3D modelling, technical problem-solving, and a lot of patience."
          ],
          "ne": [
            "सबैभन्दा ठूलो प्राविधिक चुनौती मोडेलिङ नै थियो। फर्मुला १ कारको आकार अत्यन्त जटिल हुन्छ, जसमा धेरै एरोडाइनामिक विवरण र वास्तविक रूपमा अति पातला भागहरू हुन्छन्।",
            "यसलाई भौतिक 3D प्रिन्टका रूपमा सफल बनाउन मैले केही भागहरू दृश्य रूपमा यथार्थपरक देखिने तर यो स्केलमा बलियो र प्रिन्ट गर्न मिल्ने गरी समायोजन गर्नुपर्‍यो। स्क्रिनमा राम्रो देखिनु मात्र पर्याप्त थिएन; प्रत्येक भाग वास्तविक वस्तुका रूपमा पनि टिकाउ हुनुपर्थ्यो।",
            "कामको क्रममा धेरै समस्या आए। केही प्रिन्ट बिग्रिए, केही भाग पुनः डिजाइन गर्नुपर्‍यो, र रङ छनोट, भागहरू जोड्ने तरिका तथा अन्तिम फिनिसिङको गुणस्तरजस्ता व्यावहारिक समस्या समाधान गर्नुपर्‍यो।",
            "यो सहज परियोजना थिएन, तर त्यही कारणले नै रोचक बन्यो। यसले मोटरस्पोर्ट, 3D मोडेलिङ, प्राविधिक समस्या-समाधान र धैर्यतालाई एकसाथ जोड्यो।"
          ]
        }
      },
      {
        "heading": {
          "en": "The process",
          "ne": "प्रक्रिया"
        },
        "body": {
          "en": [
            "I built the project step by step, part by part. Throughout the process, I had to constantly balance visual accuracy with the limitations of 3D printing.",
            "Some details had to be simplified, others had to be strengthened, and some parts required a completely different approach to make them work at this scale. Formula 1 cars are full of thin, sharp, and complex elements that may look good in a digital model, but quickly hit physical limits once they need to be printed.",
            "The process was not only about modelling. It also involved testing, fixing, reprinting, and gradually refining the final result. It was a project where the digital design constantly had to meet the reality of a physical object.",
            "In the end, the result turned out exactly the way I hoped. I received the highest grade for the final school defense, but looking back, what happened afterwards became even more interesting to me."
          ],
          "ne": [
            "मैले परियोजनालाई चरणबद्ध रूपमा, एक-एक भाग गर्दै निर्माण गरें। सम्पूर्ण प्रक्रियामा दृश्य यथार्थता र 3D प्रिन्टिङका प्राविधिक सीमाबीच निरन्तर सन्तुलन मिलाउनुपर्‍यो।",
            "केही विवरण सरल बनाउनुपर्‍यो, केही भाग बलियो बनाउनुपर्‍यो र यो आकारमा काम गर्न केही भागका लागि पूर्ण रूपमा फरक तरिका अपनाउनुपर्‍यो। डिजिटल मोडेलमा राम्रो देखिने पातला र तिखा भागहरू प्रिन्ट गर्दा छिट्टै भौतिक सीमामा पुग्छन्।",
            "प्रक्रिया केवल मोडेलिङमा सीमित थिएन; परीक्षण, सुधार, पुनः प्रिन्ट र क्रमिक परिमार्जन पनि यसैमा समेटिए। डिजिटल डिजाइनले निरन्तर भौतिक वस्तुको यथार्थ सामना गर्ने अनुभव थियो।",
            "अन्त्यमा नतिजा मैले सोचेजस्तै आयो। विद्यालयको अन्तिम प्रस्तुतिमा मैले उच्चतम अंक प्राप्त गरें, तर पछाडि फर्केर हेर्दा त्यसपछि घटेको घटना झनै रोचक रह्यो।"
          ]
        }
      },
      {
        "heading": {
          "en": "Social media response",
          "ne": "सामाजिक सञ्जालको प्रतिक्रिया"
        },
        "body": {
          "en": [
            "After sharing the project online, it received much more attention than I expected. It performed especially well on Reddit in the Red Bull Racing fan community, where it became one of the top posts.",
            "People in the comments asked whether they could buy the model or get the STL files. At the time, I decided not to sell it because I was not sure about the rights and monetization rules around fan-made work inspired by Formula 1 teams.",
            "Even without selling it, the response meant a lot. What started as a school assignment and personal hobby suddenly reached a community of people who shared the same passion for motorsport."
          ],
          "ne": [
            "परियोजना अनलाइन साझा गरेपछि मैले सोचेभन्दा धेरै ध्यान प्राप्त भयो। विशेषगरी Reddit को Red Bull Racing फ्यान समुदायमा यो शीर्ष पोस्टमध्ये एक बन्यो।",
            "कमेन्टमा धेरैले यो मोडेल किन्न वा STL फाइल लिन मिल्छ कि भनेर सोधे। तर फर्मुला १ टिमबाट प्रेरित फ्यान-मेड कामको अधिकार र मोनेटाइजेसन नियमबारे स्पष्ट नभएकोले मैले त्यतिबेला नबेच्ने निर्णय गरें।",
            "बिक्री नगरे पनि त्यो प्रतिक्रिया मेरो लागि निकै अर्थपूर्ण रह्यो। विद्यालयको असाइनमेन्ट र व्यक्तिगत रुचिका रूपमा सुरु भएको काम अचानक मोटरस्पोर्टप्रति उस्तै लगाव राख्ने ठूलो समुदायसम्म पुग्यो।"
          ]
        }
      },
      {
        "heading": {
          "en": "What I learned",
          "ne": "मैले के सिकें"
        },
        "body": {
          "en": [
            "This project gave me much more than experience with Blender and 3D printing. It taught me patience, attention to detail, and how to solve problems that only appear when a digital design becomes a physical object.",
            "It also showed me the value of personal projects. Even when they are not made for a client, a deadline, or a commercial outcome, they can often teach you more than a standard assignment.",
            "I am still proud of this model today. And I have been thinking more and more about returning to this type of project again — this time purely for fun."
          ],
          "ne": [
            "यस परियोजनाले मलाई Blender र 3D प्रिन्टिङको अनुभवभन्दा धेरै कुरा दियो। यसले धैर्यता, सूक्ष्म विवरणप्रतिको ध्यान र डिजिटल डिजाइन भौतिक वस्तु बन्दा मात्र देखिने समस्या समाधान गर्ने सीप सिकायो।",
            "यसले मलाई व्यक्तिगत परियोजनाको महत्त्व पनि देखायो। क्लाइन्ट, समयसीमा वा व्यावसायिक नतिजाका लागि नबनाइए पनि यस्ता कामले सामान्य असाइनमेन्टभन्दा धेरै सिकाउन सक्छन्।",
            "आज पनि मलाई यो मोडेलमा गर्व लाग्छ, र यसपटक केवल रमाइलोका लागि यस्तै प्रकारको परियोजनामा फेरि फर्कने सोच बनाइरहेको छु।"
          ]
        }
      }
    ]
  },
  {
    "slug": "nevypustdusi-merch",
    "title": {
      "en": "Designing merch for mental health is not just about graphics",
      "ne": "मानसिक स्वास्थ्यका लागि मर्च डिजाइन गर्नु ग्राफिक्स मात्र होइन"
    },
    "description": {
      "en": "A school project for Nevypusť duši where we explored how to turn a sensitive topic into merchandise with meaning and visual strength.",
      "ne": "Nevypusť duši का लागि गरिएको विद्यालय परियोजना, जहाँ संवेदनशील विषयलाई अर्थपूर्ण र प्रभावशाली मर्चमा कसरी रूपान्तरण गर्ने भनेर खोजियो।"
    },
    "image": "/images/articles/nevypustdusi/nevypustdusi_taska.jpg",
    "imageAlt": "Nevypusť duši — tote bag merch design",
    "date": "2025",
    "height": "md",
    "summary": {
      "en": "A school project for Nevypusť duši where we explored how to turn a sensitive topic into merchandise with meaning and visual strength.",
      "ne": "Nevypusť duši का लागि गरिएको विद्यालय परियोजना, जहाँ संवेदनशील विषयलाई अर्थपूर्ण र प्रभावशाली मर्चमा रूपान्तरण गर्ने तरिका खोजियो।"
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
      "ne": [
        "यो परियोजना विद्यालयमा Introduction to Multimedia विषयअन्तर्गत तयार गरिएको थियो। कार्यभार चेक गणतन्त्रमा मानसिक स्वास्थ्य सचेतना र सेवाको सुधारमा कार्यरत गैर-नाफामूलक संस्था Nevypusť duši का लागि मर्च डिजाइन गर्नु थियो।",
        "सुरुदेखि नै स्पष्ट थियो कि यो केवल टि-सर्ट वा टोट ब्यागमा राम्रो ग्राफिक्स राख्ने काम मात्र होइन। मानसिक स्वास्थ्य संवेदनशील विषय भएकाले डिजाइनले यसलाई संवेदनशीलताका साथ समेट्नुपर्थ्यो — आकर्षक देखिने तर सतही वा संस्थाका मूल्यमान्यताबाट टाढा नहुने गरी।",
        "हाम्रो काम मुख्यतः Nevypusť duši को आधिकारिक वेबसाइट र ब्रान्ड म्यानुअलमा आधारित थियो। उनीहरूको भिजुअल भाषा, संवादको शैली र व्यक्तिगत विषयहरू प्रस्तुत गर्ने तरिका बुझ्दै विद्यमान पहिचानमाथि स्वाभाविक रूपमा निर्माण हुने नयाँ विचार ल्याउने लक्ष्य थियो।",
        "प्रक्रियाका क्रममा हामीले विभिन्न भिजुअल दिशा, मोटिफ र ढाँचाहरूको अन्वेषण गर्‍यौं। सरलता, दृश्य प्रभाव र मानिसहरूले साँच्चै लगाउन वा प्रयोग गर्न चाहने सन्देशबीच सन्तुलन खोजियो। डिजिटल प्रोडक्टबाहिर डिजाइनले कसरी मूल्य, दृष्टिकोण र अर्थ बोक्छ भन्ने बुझ्न यो निकै रोचक अनुभव रह्यो।",
        "परियोजनाले Nevypusť duši बाटै अत्यन्त सकारात्मक प्रतिक्रिया पायो। उनीहरूले व्यावसायिक र सिर्जनशील दृष्टिकोण, विषयप्रतिको संवेदनशीलता र आफ्ना आवश्यकता सुन्ने क्षमताको प्रशंसा गरे, र केही डिजाइनहरू भविष्यको मर्चका लागि समेत विचार गरियो।",
        "यो परियोजनाले मलाई सम्झायो कि राम्रो डिजाइन सधैं प्रोडक्ट, कन्भर्जन वा युजेबिलिटीमा मात्र सीमित हुँदैन। कहिलेकाहीँ यसको भूमिका विचारलाई बलियो, मानवीय र सन्दर्भप्रति सम्मानजनक ढंगले प्रस्तुत गर्नु पनि हो।"
      ]
    }
  }
];

export const articles: Article[] = rawArticles.map((article) => ({
  ...article,
  gallery: galleries[article.slug] ?? [],
}));
