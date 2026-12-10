/**
 * Curated knowledge for the AI assistant, taken from the official document
 * "YMBA FutureGen: Master Product Database & AI Knowledge Base" (the PDF overview).
 *
 * Rules for editing:
 * - Only write facts that appear in an approved document. Never guess.
 * - Where the PDF and the website disagree, the website wins (see docs/ai-assistant/PHASE-1-REPORT.md §2.3).
 * - `keywords` are extra search terms (often Sinhala) that are indexed but never shown to the model.
 * Site copy from content.ts is added automatically in kb.ts, so don't repeat it here.
 */
import { siteConfig } from "@/lib/site";

export type ProductKey = "company" | "dsms" | "academy" | "events" | "community" | "giving";

export type KnowledgeDoc = {
  id: string;
  product: ProductKey;
  lang: "si" | "en";
  title: string;
  text: string;
  /** Site path ("/academy") or absolute URL shown as the source link. */
  url?: string;
  keywords?: string[];
  /** Core docs are always given to the model for their product (and "company" for every question). */
  core?: boolean;
};

export const curatedDocs: KnowledgeDoc[] = [
  {
    id: "company-overview",
    product: "company",
    lang: "en",
    core: true,
    title: "About YMBA FutureGen",
    url: "/about",
    keywords: ["futuregen", "ymba", "ගැන", "කවුද", "සංගමය", "ආයතනය", "about", "who"],
    text: [
      "YMBA FutureGen is an initiative of the Colombo Young Men's Buddhist Association (Colombo YMBA).",
      `Headquarters: ${siteConfig.postalAddress}.`,
      "It modernises Sri Lankan Buddhist Dahampasal (Dhamma school) education with an open-access, hybrid digital ecosystem that brings classical Theravada Buddhist scholarship together with AI study aids for Gen-Z and Gen-Alpha learners. It is designed to serve the national network of about 8,000 Dhamma schools, with fair access to learning, efficient school administration and sustainable donor support.",
      "Taglines: \"From the temple to the village, from the village to the temple\" and \"Morality and wisdom lead to success\".",
      "Everything is offered in both Sinhala and English.",
      "Main services: DSMS (Dahampasal Management System), FutureGen Academy with the AI Dhamma Guru assistants, events and pinkam (merit-making pujas, district and worldwide programmes, the 153-booth digital exhibition), community, blog and membership, and giving programmes (Merit Shares, corporate CSR, community donations).",
      "Project founder: Ven. Muriyakulame Pemaratana Thero.",
      "Colombo YMBA Executive Committee: President Mr. Mahendra Jayasekara, Vice President Mr. Sunil S. Sirisena, Secretary General Mr. Prashantha Abekoon, Hon. Treasurer Mr. Ranjan de Silva.",
      "A central management team of coordinators handles Dhamma school onboarding, field technical operations, event coordination, Academy curriculum, volunteer intake, monastic outreach and canonical review.",
    ].join("\n"),
  },
  {
    id: "company-contact",
    product: "company",
    lang: "en",
    core: true,
    title: "Contact and support",
    url: "/contact",
    keywords: ["contact", "email", "phone", "address", "support", "help", "whatsapp", "ලිපිනය", "දුරකථන", "ඊමේල්", "සම්බන්ධ", "උදව්", "සහාය"],
    text: [
      `Postal address: ${siteConfig.postalAddress}.`,
      `Email: ${siteConfig.email}.`,
      "A public phone number is not published in our documentation.",
      `Official FutureGen WhatsApp Community: ${siteConfig.whatsappCommunity}`,
      `FutureGen Academy portal: ${siteConfig.academyUrl}`,
      `Parent organisation (Colombo YMBA): ${siteConfig.parentUrl}`,
      "Visitors can also send a message through the Contact page of this website.",
      "For teacher training and district workshops, people should contact our coordinators through the WhatsApp Community.",
      "If a page of this website is unfinished or something is missing: this section of the FutureGen digital platform is undergoing active improvements by our development team. For immediate help, verified lesson packages and live community announcements, use the FutureGen Academy portal or contact our coordinators through the official FutureGen WhatsApp Community.",
    ].join("\n"),
  },
  {
    id: "dsms-overview",
    product: "dsms",
    lang: "en",
    core: true,
    title: "DSMS: Dahampasal Management System",
    url: "/software",
    keywords: ["dsms", "app", "ඇප්", "මෘදුකාංග", "පද්ධතිය", "login", "පිවිසුම", "attendance", "පැමිණීම", "results", "ප්‍රතිඵල", "notices", "දැනුම්දීම්", "principal", "විදුහල්පති"],
    text: [
      "DSMS (Dahampasal Management System) is a mobile and web school management application for Dhamma schools. Tagline: \"Your Dahampasal, in your pocket.\"",
      "It started with about 700 Dhamma schools, and the next-generation DSMS is built to support the national network of 8,000+ Dhamma schools.",
      "Core modules:",
      "- Today's Attendance: instant, synchronised student and teacher check-in, usable from standard mobile browsers.",
      "- Academic Results & Grades: central term assessments, grade distribution analytics and archived progress reports.",
      "- Notices & Broadcasts: direct communication between Dhamma school principals, teachers, parents and students.",
      "- Academy Resource Linking: links specific syllabus milestones directly to verified learning packages on the FutureGen Academy (Nas.io) portal.",
      "For school onboarding, attendance, grade entry, school login or the principal dashboard, schools should contact our technical coordinators through the WhatsApp Community.",
      "Not documented yet: DSMS pricing, the DSMS sign-in address, detailed system requirements beyond a standard mobile browser, installation guides and troubleshooting guides.",
    ].join("\n"),
  },
  {
    id: "academy-overview",
    product: "academy",
    lang: "en",
    core: true,
    title: "FutureGen Academy and AI Dhamma Guru",
    url: siteConfig.academyUrl,
    keywords: ["academy", "ඇකඩමි", "course", "පාඨමාලා", "nas", "notebooklm", "dhamma guru", "lesson", "පාඩම්", "grade", "ශ්‍රේණි", "ඉගෙන"],
    text: [
      "FutureGen Academy is an AI-assisted Dhamma education repository and virtual classroom network, built on a Nas.io community and on curated Google NotebookLM classrooms.",
      `Academy portal: ${siteConfig.academyUrl}. Products are used through a Nas.io account once you get access.`,
      "Every Dhamma lesson is packaged in nine standard formats: (1) Audio: spoken summaries, pronunciation help and guided reflections; (2) Video explainers; (3) Slide deck for projector or tablet; (4) Lesson plan for Dahampasal teachers with pacing and objectives; (5) Quiz for self-assessment; (6) Flashcards with doctrinal terms and Pali definitions; (7) Infographic; (8) Data table, for example the factors of the Noble Eightfold Path; (9) Mind map of core doctrinal relationships.",
      "The Academy is described as open-access. No paid plan is documented.",
    ].join("\n"),
  },
  {
    id: "academy-tracks",
    product: "academy",
    lang: "en",
    title: "Academy curriculum and exam tracks",
    url: "/academy",
    keywords: ["dhammacharya", "ධර්මාචාර්ය", "abhidhamma", "අභිධර්ම", "pali", "පාලි", "exam", "විභාග", "past paper", "final certificate", "අවසාන", "buddha", "බුදු"],
    text: [
      "Curriculum and exam preparation tracks:",
      "- Buddhist Dhammacharya Examination: advanced doctrinal guides, Pali commentaries and past-paper review.",
      "- Dahampasal Final Certificate Examination: revision syllabi, core topic summaries and downloadable PDF study manuals.",
      "- Abhidhamma Studies: structured modules explaining higher Buddhist philosophy.",
      "- Life of the Buddha: the historical Buddha, the founding of the Sangha and its social impact.",
      "- Buddhist Teachings & Pali Language: grammar basics, essential Pali chants and translations.",
    ].join("\n"),
  },
  {
    id: "academy-programmes",
    product: "academy",
    lang: "en",
    title: "Educator onboarding, Grade 5 scholarship and the A/L Zero-Tute Challenge",
    url: siteConfig.academyUrl,
    keywords: ["teacher", "ගුරු", "training", "පුහුණු", "onboarding", "scholarship", "ශිෂ්‍යත්ව", "grade 5", "a/l", "උසස් පෙළ", "zero-tute", "2nd shy", "tuition", "ටියුෂන්"],
    text: [
      "Educator Digital Onboarding: digital literacy training for Dhamma teachers aged 18 to 75, focused on simple AI prompting and DSMS administration. No prior IT experience is needed. Schedule and cost are not documented; teachers should contact our coordinators through the WhatsApp Community.",
      "Grade 5 Scholarship Examination prep: a primary test series with Paper I (40-question intelligence test) and Paper II (60-question subject paper), with marking rubrics.",
      "A/L Smart 2nd Shy Challenge (Zero-Tute Challenge): a free self-study framework using structured NotebookLM guides, so G.C.E. Advanced Level repeat candidates can succeed without commercial tuition classes.",
    ].join("\n"),
  },
  {
    id: "events-pujas",
    product: "events",
    lang: "en",
    core: true,
    title: "Maha Pujas, the 153 LED exhibition and training events",
    url: "/events",
    keywords: ["pinkam", "pinkama", "පිංකම", "puja", "පූජා", "exhibition", "ප්‍රදර්ශන", "led", "booth", "asu maha savaka", "අසූ මහා ශ්‍රාවක", "thesaththa", "තෙසැත්තෑ", "ඥාන", "viharaya", "විහාරය", "zoom", "webinar", "workshop", "වැඩමුළු"],
    text: [
      "Events & Pinkam: national merit-making activities, almsgiving and humanitarian relief under the banner \"For our very own people…!\".",
      "Thesaththa Gnana Ashirwada Maha Puja: a central blessing ceremony at Thilakarathnarama Purana Maha Viharaya, Borella, honouring the 73 types of Buddha-knowledge.",
      "Asu Maha Savaka Puja: a national commemoration of the 80 Great Chief Disciples (Asu Maha Savaka).",
      "Grand Digital Exhibition, the 153 LED Display Wall: an educational installation of 153 digital LED display booths: 80 booths profiling the 80 Great Disciples, and 73 booths on the 73 Knowledges of the Buddha (Thesaththa Gnana), the Four Noble Truths and Buddhist cosmology.",
      "Educator training: dual-track Zoom webinars (one track for Sri Lankan Dahampasal teachers, one for overseas Buddhist vihara educators), and regional in-person workshops in districts including Colombo, Kalutara, Gampaha and Galle, with hands-on DSMS onboarding and AI teaching strategies.",
    ].join("\n"),
  },
  {
    id: "community-membership",
    product: "community",
    lang: "en",
    core: true,
    title: "Community, blog and membership",
    url: "/join",
    keywords: ["member", "membership", "සාමාජික", "join", "එක්වන්න", "volunteer", "ස්වේච්ඡා", "blog", "බ්ලොග්", "ලිපි", "community", "ප්‍රජාව"],
    text: [
      "Digital membership: \"Become a member — Join the YMBA family\". The online application on the Join page takes about two minutes; only name and email are required. A coordinator then contacts the applicant.",
      "A membership fee is not documented.",
      "The FutureGen Blog covers four pillars: Dhamma (applying Buddhist philosophy today), Education (teaching, student psychology, hybrid learning), Community (stories from rural Dahampasals and volunteers) and Technology (responsible AI, prompt design for education, digital preservation).",
      `Community announcements are shared in the official WhatsApp Community: ${siteConfig.whatsappCommunity}`,
    ].join("\n"),
  },
  {
    id: "giving-model",
    product: "giving",
    lang: "en",
    core: true,
    title: "Giving: Merit Shares, corporate CSR and donations",
    url: "/donate",
    keywords: ["donate", "donation", "පරිත්‍යාග", "merit share", "කොටස්", "sponsor", "අනුග්‍රාහක", "csr", "200,000", "200000", "fund", "අරමුදල්", "price", "මිල", "cost"],
    text: [
      "FutureGen is funded in three ways:",
      "1. Merit Share philanthropic programme: donors and institutions can sponsor 153 designated Merit Shares at Rs. 200,000 per share. The proceeds fund the 153 LED Display Wall exhibition, the Maha Pujas and core digital infrastructure.",
      "2. Corporate CSR partnerships: sponsorship tiers that let companies underwrite district-level Dhamma teacher digital-literacy workshops and fund tablets and devices for rural Dhamma schools. The tier amounts are not documented.",
      "3. Direct community giving: small online donations for religious pinkam and student welfare funds, through the Donate page of this website.",
      "How to purchase a Merit Share step by step is not documented; donors should contact our coordinators.",
    ].join("\n"),
  },
];

/** Facts the documents do not contain. The model must say "not documented" for these. */
export const knownGaps = [
  "DSMS price or subscription plans",
  "DSMS sign-in / download address and detailed system requirements",
  "installation, troubleshooting guides and changelogs for any product",
  "a public phone number",
  "bank account details",
  "corporate CSR tier amounts and the step-by-step Merit Share purchase process",
  "membership fee",
  "privacy, refund or terms-of-use policies",
  "Educator Digital Onboarding schedule and cost",
];
