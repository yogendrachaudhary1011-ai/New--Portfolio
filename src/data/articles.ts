import { galleries } from "./galleries";
import type { Article } from "./types";

const rawArticles: Omit<Article, "gallery">[] = [
  {
    slug: "b2b-saas-design-systems",
    title: {
      en: "Structuring 120+ screens for complex B2B SaaS workflows",
      ne: "जटिल B2B SaaS कार्यप्रवाहका लागि १२०+ स्क्रिनको संरचना कसरी बनाउने",
    },
    description: {
      en: "Practical patterns for designing data-heavy accounting modules, structured tables, role permissions, and safe confirmation flows for irreversible actions.",
      ne: "डेटा-प्रधान एकाउन्टिङ मोड्युल, तालिका, रोल र अनुमति तथा संवेदनशील कार्यका लागि सुरक्षित कन्फर्मेसन फ्लो डिजाइन गर्ने व्यावहारिक तरिकाहरू।",
    },
    image: "/images/eqvista/eqvista_3.jpg",
    imageAlt: "B2B SaaS dashboard and structured data workflow UI",
    date: "2026",
    height: "sm",
    summary: {
      en: "How clear information architecture, structured tables, and reusable Figma component variants keep data-dense SaaS applications calm and predictable at scale.",
      ne: "स्पष्ट इन्फर्मेसन आर्किटेक्चर, तालिका संरचना र पुनः प्रयोग हुने Figma कम्पोनेन्टले जटिल SaaS सफ्टवेयरलाई कसरी सहज बनाउँछ।",
    },
    body: {
      en: [
        "Data-heavy B2B SaaS products—especially across accounting, purchasing, supplier payments, and business settings—quickly become overwhelming if every screen invents its own layout rules.",
        "When designing multi-module interfaces covering party management, purchase orders, bills, vouchers with reversal, and fiscal-year closing, consistency starts with shared structural patterns: predictable table columns, inline status actions, clear filter bars, and consistent spacing across dialogs.",
        "Irreversible operations such as data migration, permissions changes, or period closing also require deliberate friction. Well-timed confirmation dialogs explain the consequence clearly without slowing down routine everyday actions.",
        "By standardizing states, tokens, and reusable Figma components early, teams can scale past 120+ screens while keeping handoff unambiguous for developers.",
      ],
      ne: [
        "एकाउन्टिङ, खरिद, सप्लायर भुक्तानी र सेटिङजस्ता डेटा-प्रधान B2B SaaS सफ्टवेयरमा प्रत्येक स्क्रिनले फरक लेआउट अपनाएमा प्रयोगकर्ता छिट्टै अलमलमा पर्छन्।",
        "पार्टी म्यानेजमेन्ट, पर्चेज अर्डर, बिल, भौचर र फिस्कल-इयर क्लोजिङजस्ता मोड्युलहरू डिजाइन गर्दा एकरूप तालिका संरचना, फिल्टर र स्पष्ट स्ट्याटस एक्सनहरू महत्त्वपूर्ण हुन्छन्।",
        "डेटा माइग्रेसन वा परमिसन परिवर्तनजस्ता संवेदनशील कार्यका लागि स्पष्ट कन्फर्मेसन डाइलगहरूले गल्ती रोक्न मद्दत गर्छन्।",
        "सुरुवाती चरणमै रियुजेबल Figma कम्पोनेन्ट र स्टेटहरू व्यवस्थित गर्दा १२०+ स्क्रिनसम्म पुग्दा पनि डिजाइन र डेभलपर ह्यान्डअफ दुवै सहज रहन्छ।",
      ],
    },
  },
  {
    slug: "interface-edge-states",
    title: {
      en: "Designing complete interface states: empty, pending, locked & error",
      ne: "सम्पूर्ण इन्टरफेस स्टेटहरूको डिजाइन: Empty, Pending, Locked र Error",
    },
    description: {
      en: "Why real-world usability in two-sided marketplaces and registration portals depends just as much on edge states as on the happy path.",
      ne: "दुई-पक्षीय मार्केटप्लेस र दर्ता पोर्टलहरूमा वास्तविक उपयोगिताका लागि मुख्य स्क्रिनजत्तिकै एज स्टेटहरू किन महत्वपूर्ण हुन्छन्।",
    },
    image: "/images/mapwhizz/mapwhizz-commute-analysis-macbook.png",
    imageAlt: "Multi-state interface flows and responsive application views",
    date: "2026",
    height: "lg",
    summary: {
      en: "Document verification, multi-step registration flows, and two-sided service bookings rely on clear visual communication whenever a workflow is waiting, restricted, or empty.",
      ne: "डकुमेन्ट भेरिफिकेसन, बहु-चरण दर्ता र बुकिङ फ्लोहरूमा प्रणाली प्रतीक्षामा वा सीमित हुँदा स्पष्ट दृश्य संवाद अनिवार्य हुन्छ।",
    },
    sections: [
      {
        heading: {
          en: "Beyond the happy path",
          ne: "मुख्य स्क्रिनभन्दा पर",
        },
        body: {
          en: [
            "During early wireframes, it is tempting to design only populated screens where everything is verified and approved. Yet users spend significant time in transitional states: uploading documents for approval, awaiting booking confirmation, browsing filtered results with no matches, or encountering restricted actions.",
            "In two-sided marketplaces and multi-step registration portals, every card and step indicator benefits from explicit empty, pending, locked, and error patterns.",
          ],
          ne: [
            "प्रारम्भिक वायरफ्रेमिङमा सबै डेटा भरिएको र प्रमाणित भएको आदर्श अवस्था मात्र डिजाइन गर्ने प्रलोभन हुन्छ। तर वास्तविक प्रयोगकर्ताले प्रमाणीकरण पर्खिरहेको, खाली नतिजा देखिने वा अनुमति नभएको अवस्था धेरै भोग्छन्।",
            "दुई-पक्षीय मार्केटप्लेस र बहु-चरण दर्ता पोर्टलमा स्पष्ट empty, pending, locked र error ढाँचाहरूले प्रयोगकर्ताको विश्वास बढाउँछन्।",
          ],
        },
      },
      {
        heading: {
          en: "Practical checks during review",
          ne: "समीक्षाका क्रममा ध्यान दिने बुँदा",
        },
        body: {
          en: [
            "Clarify why an action is locked and what the user needs to complete first.",
            "Give status badges and card actions clear visual hierarchy so users know what happens next without guessing.",
            "Test multi-step search, filtering, and pagination flows on both mobile and desktop breakpoints before final handoff.",
          ],
          ne: [
            "कुनै एक्सन किन लक गरिएको छ र अगाडि के पूरा गर्नुपर्छ भन्ने स्पष्ट लेख्नुहोस्।",
            "स्ट्याटस ब्याज र कार्ड एक्सनहरूमा स्पष्ट प्राथमिक र द्वितीयक पदानुक्रम राख्नुहोस्।",
            "ह्यान्डअफअघि डेस्कटप र मोबाइल दुवैमा खोज, फिल्टर र पेजिनेसन प्रवाह परीक्षण गर्नुहोस्।",
          ],
        },
      },
    ],
  },
  {
    slug: "ai-assisted-design-handoff",
    title: {
      en: "Integrating AI tools into UX documentation & developer handoff",
      ne: "UX डकुमेन्टेसन र डेभलपर ह्यान्डअफमा AI टुलको प्रयोग",
    },
    description: {
      en: "Using Claude, ChatGPT, and Figma AI to tighten copy, structure component notes, and speed up cross-functional collaboration with engineers.",
      ne: "कपी सुधार, कम्पोनेन्ट नोट्स र इन्जिनियरहरूसँगको सहकार्य छिटो बनाउन Claude, ChatGPT र Figma AI को व्यावहारिक उपयोग।",
    },
    image: "/images/boldideas/thumbnails/boldideas-04.png",
    imageAlt: "Design systems and component documentation workflow",
    date: "2026",
    height: "md",
    summary: {
      en: "How AI-assisted documentation and structured usability feedback loops help product teams move cleanly from Figma prototypes to production code.",
      ne: "AI-सहायक डकुमेन्टेसन र युजेबिलिटी परीक्षणले Figma प्रोटोटाइपबाट उत्पादन कोडसम्मको यात्रा कसरी सहज बनाउँछ।",
    },
    body: {
      en: [
        "Great visual mockups only ship smoothly when developers have clear interaction notes, consistent component variants, and well-defined edge-case expectations.",
        "In day-to-day product collaboration, AI tools like Claude, ChatGPT, and Figma AI are most valuable as structured helpers—turning rough usability test notes into actionable UI refinements, checking microcopy clarity across error states, and organizing handoff specs.",
        "Combined with organized Figma variants across desktop and mobile viewports, clearer documentation reduces back-and-forth during implementation and keeps product intent intact.",
      ],
      ne: [
        "राम्रो भिजुअल मकअप तब मात्र सहज रूपमा विकासमा उत्रिन्छ जब डेभलपरसँग स्पष्ट अन्तरक्रिया नोट्स, एकरूप कम्पोनेन्ट भेरिएन्ट र एज-केस विवरण उपलब्ध हुन्छन्।",
        "दैनिक सहकार्यमा Claude, ChatGPT र Figma AI ले युजेबिलिटी परीक्षणका नोटहरू व्यवस्थित गर्न, इरर र स्ट्याटस कपी तिखार्न र ह्यान्डअफ स्पेक तयार पार्न मद्दत गर्छन्।",
        "डेस्कटप र मोबाइल भ्युपोर्टका लागि सुव्यवस्थित Figma भेरिएन्टसँग जोडिँदा कार्यान्वयनका क्रममा हुने दोहोरो संवाद घट्छ र प्रोडक्टको गुणस्तर कायम रहन्छ।",
      ],
    },
  },
];

export const articles: Article[] = rawArticles.map((article) => ({
  ...article,
  gallery: galleries[article.slug] ?? [],
}));
