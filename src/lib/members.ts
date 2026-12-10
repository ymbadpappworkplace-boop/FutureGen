import type { L } from "./i18n";

export const memberCategories = {
  advisors: { en: "Office Bearers", si: "YMBA නිලධාරීන්" },
  board: { en: "Board Member", si: "අධ්‍යක්ෂ මණ්ඩලය" },
  management: { en: "Management", si: "කළමනාකාරිත්වය" },
  team: { en: "FutureGen Team", si: "FutureGen කණ්ඩායම" },
} satisfies Record<string, L>;
export type MemberCategory = keyof typeof memberCategories;

/** A titled list in a profile popup, such as qualifications or past positions. */
export type ProfileList = { title: L; items: L[] };
export type Member = {
  id: string;
  name: L;
  role: L;
  category: MemberCategory | null;
  image?: string;
  /** Framing for round or square crops when the photo is wide or loose: CSS object-position, zoom and zoom origin. */
  focus?: { position?: string; zoom?: number; origin?: string };
  /** Profile popup text: one string per paragraph. */
  bio?: { si: string[]; en: string[] };
  lists?: ProfileList[];
};

const qualifications: L = { en: "Qualifications", si: "සුදුසුකම්" };

// Profiles of the Colombo YMBA office bearers, from https://www.colomboymba.org/organization
// (and leader.colomboymba.org for the President). Order is the order shown on /community.
export const leadership: Member[] = [
  {
    id: "mahendra",
    category: "advisors",
    image: "/mahendra.avif",
    focus: { position: "50% 0%", zoom: 1.6, origin: "50% 22%" },
    name: { en: "Mr. Mahendra Jayasekera", si: "මහේන්ද්‍ර ජයසේකර මහතා" },
    role: { en: "Hon. President — Colombo YMBA", si: "ගරු සභාපති — කොළඹ YMBA" },
    bio: {
      en: [
        "A chartered accountant and business leader, Mr. Mahendra Jayasekera has led the Colombo YMBA as President since 2021. He joined the Board in 2005 and served as Honorary Secretary from 2013.",
        "He is a former Managing Director of Lanka Walltiles PLC, Lanka Tiles PLC, Lanka Ceramics PLC, Swisstek (Ceylon) PLC and Swisstek Aluminium Limited, chairs the Sri Lanka Cost and Management Accounting Standards Board, and has been President of the Sri Lanka Ceramics Council since 2011.",
        "A devoted student of the Dhamma, he holds an MA in Buddhist Studies and has voluntarily trained more than 15,000 Dhamma School teachers.",
      ],
      si: [
        "වරලත් ගණකාධිකාරීවරයෙකු සහ ව්‍යාපාරික නායකයෙකු වන මහේන්ද්‍ර ජයසේකර මහතා 2021 සිට කොළඹ YMBA සංගමයේ සභාපති ලෙස සංගමය මෙහෙයවයි. ඔහු 2005 දී අධ්‍යක්ෂ මණ්ඩලයට එක්වූ අතර 2013 සිට ගරු ලේකම් ලෙස සේවය කළේය.",
        "ලංකා වෝල්ටයිල්ස් PLC, ලංකා ටයිල්ස් PLC, ලංකා සෙරමික්ස් PLC, ස්විස්ටෙක් (සිලෝන්) PLC සහ ස්විස්ටෙක් ඇලුමිනියම් ලිමිටඩ් හි හිටපු කළමනාකාර අධ්‍යක්ෂවරයා වන ඔහු, ශ්‍රී ලංකා පිරිවැය හා කළමනාකරණ ගිණුම්කරණ ප්‍රමිති මණ්ඩලයේ සභාපතිවරයා වන අතර 2011 සිට ශ්‍රී ලංකා සෙරමික් සභාවේ සභාපති ලෙසද කටයුතු කරයි.",
        "ධර්මය හදාරන කැපවූ ශ්‍රාවකයෙකු වන ඔහු බෞද්ධ අධ්‍යයනය පිළිබඳ ශාස්ත්‍රපති උපාධියක් හිමි අතර දහම් පාසල් ගුරුවරුන් 15,000කට අධික සංඛ්‍යාවක් ස්වේච්ඡාවෙන් පුහුණු කර ඇත.",
      ],
    },
    lists: [
      {
        title: qualifications,
        items: [
          { en: "BBA (Hons), University of Sri Jayewardenepura", si: "ව්‍යාපාර පරිපාලනවේදී (ගෞරව) උපාධිය, ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලය" },
          { en: "Fellow, Institute of Chartered Accountants of Sri Lanka", si: "අධිසාමාජික, ශ්‍රී ලංකා වරලත් ගණකාධිකාරී ආයතනය" },
          { en: "Postgraduate Diploma (Distinction) and MA in Buddhist Studies, University of Kelaniya", si: "බෞද්ධ අධ්‍යයනය පිළිබඳ පශ්චාත් උපාධි ඩිප්ලෝමාව (විශිෂ්ට සාමාර්ථ) සහ ශාස්ත්‍රපති උපාධිය, කැලණිය විශ්වවිද්‍යාලය" },
        ],
      },
      {
        title: { en: "Leadership roles", si: "නායකත්ව තනතුරු" },
        items: [
          { en: "Chairman, Sri Lanka Cost and Management Accounting Standards Board", si: "සභාපති, ශ්‍රී ලංකා පිරිවැය හා කළමනාකරණ ගිණුම්කරණ ප්‍රමිති මණ්ඩලය" },
          { en: "President, Sri Lanka Ceramics Council (since 2011)", si: "සභාපති, ශ්‍රී ලංකා සෙරමික් සභාව (2011 සිට)" },
          { en: "Executive and non-executive director of many listed and unlisted companies", si: "ලැයිස්තුගත සහ ලැයිස්තුගත නොවන සමාගම් රැසක විධායක සහ විධායක නොවන අධ්‍යක්ෂ" },
        ],
      },
    ],
  },
  {
    id: "prasantha",
    category: "advisors",
    image: "/prashantha.jpg",
    name: { en: "Mr. Prasantha Abeykoon", si: "ප්‍රසාන්ත අබේකෝන් මහතා" },
    role: { en: "Hon. General Secretary — Colombo YMBA", si: "ගරු මහ ලේකම් — කොළඹ YMBA" },
    bio: {
      en: ["As Honorary General Secretary, Mr. Prasantha Abeykoon serves on the executive leadership of the Colombo YMBA, supporting the administration of the Association and its programmes."],
      si: ["ගරු මහ ලේකම්වරයා ලෙස ප්‍රසාන්ත අබේකෝන් මහතා කොළඹ YMBA විධායක නායකත්වයේ සේවය කරමින් සංගමයේ පරිපාලනයට සහ එහි වැඩසටහන්වලට සහාය වෙයි."],
    },
  },
  {
    id: "ranjan",
    category: "advisors",
    image: "/ranjan de silva.avif",
    name: { en: "Mr. Ranjan de Silva", si: "රන්ජන් ද සිල්වා මහතා" },
    role: { en: "Hon. Treasurer — Colombo YMBA", si: "ගරු භාණ්ඩාගාරික — කොළඹ YMBA" },
    bio: {
      en: [
        "A senior director with more than three decades of experience in trading, marketing, finance and support services across manufacturing, trading and service organisations, Mr. Ranjan de Silva now works as an independent management consultant.",
        "From 1988 to 2014 he served Associated Motorways (Pvt) Ltd as General Manager, Director, Deputy Managing Director (Motor) and Group Director, responsible for every AMW automotive brand across sales, marketing and after-sales.",
      ],
      si: [
        "නිෂ්පාදන, වෙළඳ සහ සේවා ආයතන හරහා වෙළඳාම, අලෙවිකරණය, මූල්‍ය සහ සහාය සේවා ක්ෂේත්‍රවල දශක තුනකට අධික අත්දැකීම් ඇති ජ්‍යෙෂ්ඨ අධ්‍යක්ෂවරයෙකු වන රන්ජන් ද සිල්වා මහතා දැනට ස්වාධීන කළමනාකරණ උපදේශකවරයෙකු ලෙස කටයුතු කරයි.",
        "1988 සිට 2014 දක්වා ඇසෝසියේටඩ් මෝටර්වේස් (පුද්ගලික) සමාගමේ සාමාන්‍යාධිකාරී, අධ්‍යක්ෂ, නියෝජ්‍ය කළමනාකාර අධ්‍යක්ෂ (මෝටර්) සහ සමූහ අධ්‍යක්ෂ ලෙස සේවය කළ ඔහු, AMW සියලු මෝටර් රථ සන්නාමවල විකුණුම්, අලෙවිකරණය සහ පසු-විකුණුම් සේවා සඳහා වගකීම දැරීය.",
      ],
    },
    lists: [
      {
        title: qualifications,
        items: [{ en: "Fellow, Chartered Institute of Management Accountants (UK), 1985", si: "අධිසාමාජික, වරලත් කළමනාකරණ ගණකාධිකාරී ආයතනය (එක්සත් රාජධානිය), 1985" }],
      },
      {
        title: { en: "Past positions", si: "පෙර තනතුරු" },
        items: [
          { en: "Chairman, Ceylon Motor Traders' Association", si: "සභාපති, ලංකා මෝටර් වෙළෙන්දන්ගේ සංගමය" },
          { en: "Chairman, Imports Section, Ceylon Chamber of Commerce (2006/9)", si: "සභාපති, ආනයන අංශය, ලංකා වාණිජ මණ්ඩලය (2006/9)" },
          { en: "Chairman, Sri Lanka–China Business Council (2011/12)", si: "සභාපති, ශ්‍රී ලංකා–චීන ව්‍යාපාරික සභාව (2011/12)" },
          { en: "Trustee, Sir Cyril de Zoysa Trust (2012)", si: "භාරකරු, ශ්‍රීමත් සිරිල් ද සොයිසා භාරය (2012)" },
        ],
      },
    ],
  },
  {
    id: "sunil",
    category: "advisors",
    image: "/sunil.avif",
    name: { en: "Mr. Sunil S. Sirisena", si: "සුනිල් එස්. සිරිසේන මහතා" },
    role: { en: "Hon. Vice President — Colombo YMBA", si: "ගරු උප සභාපති — කොළඹ YMBA" },
    bio: {
      en: ["A retired Special Grade officer of the Sri Lanka Administrative Service, Mr. Sunil S. Sirisena has held some of the most senior posts in public administration, including Secretary to the Ministries of Education, Foreign Employment and Trade."],
      si: ["ශ්‍රී ලංකා පරිපාලන සේවයේ විශේෂ ශ්‍රේණියේ විශ්‍රාමික නිලධාරියෙකු වන සුනිල් එස්. සිරිසේන මහතා අධ්‍යාපන, විදේශ රැකියා සහ වෙළඳ අමාත්‍යාංශවල ලේකම් ධුරය ඇතුළු රාජ්‍ය පරිපාලනයේ ඉහළම තනතුරු රැසක් හෙබවීය."],
    },
    lists: [
      {
        title: qualifications,
        items: [
          { en: "BA (Hons) and MA in Economics, University of Peradeniya", si: "ආර්ථික විද්‍යාව පිළිබඳ ශාස්ත්‍රවේදී (ගෞරව) සහ ශාස්ත්‍රපති උපාධි, පේරාදෙණිය විශ්වවිද්‍යාලය" },
          { en: "Postgraduate Diploma in Statistics, University of Kelaniya", si: "සංඛ්‍යාන විද්‍යාව පිළිබඳ පශ්චාත් උපාධි ඩිප්ලෝමාව, කැලණිය විශ්වවිද්‍යාලය" },
          { en: "Postgraduate Diploma in Development Administration, SLIDA", si: "සංවර්ධන පරිපාලනය පිළිබඳ පශ්චාත් උපාධි ඩිප්ලෝමාව, SLIDA" },
          { en: "Postgraduate Diploma in Defence (USA)", si: "ආරක්ෂක අධ්‍යයනය පිළිබඳ පශ්චාත් උපාධි ඩිප්ලෝමාව (ඇමරිකා එක්සත් ජනපදය)" },
        ],
      },
      {
        title: { en: "Public service", si: "රාජ්‍ය සේවය" },
        items: [
          { en: "Additional Secretary, Ministry of Defence", si: "අතිරේක ලේකම්, ආරක්ෂක අමාත්‍යාංශය" },
          { en: "Secretary, Ministry of Education", si: "ලේකම්, අධ්‍යාපන අමාත්‍යාංශය" },
          { en: "Secretary, Ministry of Foreign Employment Promotion & Welfare", si: "ලේකම්, විදේශ රැකියා ප්‍රවර්ධන හා සුබසාධන අමාත්‍යාංශය" },
          { en: "Secretary, Ministry of Trade", si: "ලේකම්, වෙළඳ අමාත්‍යාංශය" },
          { en: "Chairman, National Film Corporation", si: "සභාපති, ජාතික චිත්‍රපට සංස්ථාව" },
          { en: "Chairman, National Savings Bank", si: "සභාපති, ජාතික ඉතිරිකිරීමේ බැංකුව" },
          { en: "Director General, Telecommunications Regulatory Commission", si: "අධ්‍යක්ෂ ජනරාල්, විදුලි සංදේශ නියාමන කොමිෂන් සභාව" },
        ],
      },
    ],
  },
  {
    id: "nalaka",
    category: "board",
    image: "/Nalaka.png",
    name: { en: "Mr. Nalaka Siriwardena", si: "නාලක සිරිවර්ධන මහතා" },
    role: { en: "Board Member — Colombo YMBA", si: "අධ්‍යක්ෂ මණ්ඩල සාමාජික — කොළඹ YMBA" },
    bio: {
      en: ["A valued member of the Board of Directors, Mr. Nalaka Siriwardena contributes to the growth of the Colombo YMBA and its programmes."],
      si: ["අධ්‍යක්ෂ මණ්ඩලයේ වටිනා සාමාජිකයෙකු වන නාලක සිරිවර්ධන මහතා කොළඹ YMBA සංගමයේ සහ එහි වැඩසටහන්වල වර්ධනයට දායක වෙයි."],
    },
  },
  {
    id: "chandana",
    category: "management",
    image: "/chandana Wijesundara.jpg",
    focus: { position: "47% 0%", zoom: 1.7, origin: "50% 25%" },
    name: { en: "Mr. Chandana Wijesundara", si: "චන්දන විජේසුන්දර මහතා" },
    role: { en: "DGM — Colombo YMBA", si: "නියෝජ්‍ය සාමාන්‍යාධිකාරී — කොළඹ YMBA" },
    bio: {
      en: ["As Deputy General Manager, Mr. Chandana Wijesundara oversees the day-to-day management of the Colombo YMBA, supporting its staff, services and programmes."],
      si: ["නියෝජ්‍ය සාමාන්‍යාධිකාරීවරයා ලෙස චන්දන විජේසුන්දර මහතා කොළඹ YMBA සංගමයේ දෛනික කළමනාකරණය අධීක්ෂණය කරමින් එහි කාර්ය මණ්ඩලයට, සේවාවන්ට සහ වැඩසටහන්වලට සහාය වෙයි."],
    },
  },
];

// The YMBA FutureGen founder and project team (second section on /community).
export const team: Member[] = [
  {
    id: "premarathna",
    category: "team",
    image: "/Mariyakulame Premarathna Thero.png",
    name: { en: "Ven. Mariyakulame Premarathna Thero", si: "පූජ්‍ය මාරියකුලමේ ප්‍රේමරතන හිමි" },
    role: { en: "Founder — YMBA FutureGen", si: "ආරම්භක — YMBA FutureGen" },
    bio: {
      en: ["The Venerable Thero founded YMBA FutureGen to carry the Colombo YMBA's long mission of Buddhist education to a new generation, through Dhamma programmes, the Academy and digital tools built for young people."],
      si: ["කොළඹ YMBA සංගමයේ දිගුකාලීන බෞද්ධ අධ්‍යාපන මෙහෙවර දහම් වැඩසටහන්, ඇකඩමිය සහ තරුණයින් සඳහා නිර්මිත ඩිජිටල් මෙවලම් හරහා නව පරපුරක් වෙත රැගෙන යාම සඳහා පූජ්‍ය හිමියන් YMBA FutureGen ආරම්භ කළහ."],
    },
  },
  {
    id: "nadeeshan",
    category: "team",
    image: "/nadeeshandevinda.avif",
    name: { en: "Mr. Nadeeshan Devinda", si: "නදීශාන් දෙවින්ද මහතා" },
    role: { en: "Project Coordinator — YMBA", si: "ව්‍යාපෘති සම්බන්ධීකාරක — YMBA" },
    bio: {
      en: ["Mr. Nadeeshan Devinda coordinates the YMBA FutureGen project, bringing its events, Academy and digital platforms together and keeping the team connected with members across Sri Lanka."],
      si: ["YMBA FutureGen ව්‍යාපෘතියේ පිංකම්, ඇකඩමිය සහ ඩිජිටල් වේදිකා එකට ගළපමින්, ශ්‍රී ලංකාව පුරා සාමාජිකයින් සමඟ කණ්ඩායම සම්බන්ධ කරමින් නදීශාන් දෙවින්ද මහතා ව්‍යාපෘතිය සම්බන්ධීකරණය කරයි."],
    },
  },
];

/** Inline styles for a member photo: `img` goes on the <Image>, `zoom` on an absolute wrapper around it. */
export const portrait = (m: Member) => ({
  img: { objectPosition: m.focus?.position ?? "50% 12%" },
  zoom: m.focus?.zoom ? { transform: `scale(${m.focus.zoom})`, transformOrigin: m.focus.origin ?? "50% 20%" } : undefined,
});

// Everyone shown on /community: only these seven people appear on the site.
export const members: Member[] = [...leadership, ...team];

export const memberCopy = {
  title: { en: "FutureGen Members", si: "FutureGen සාමාජිකයින්" },
  intro: { en: "Meet the leaders inspiring societal change through Buddhist education and digital empowerment.", si: "බෞද්ධ අධ්‍යාපනය සහ ඩිජිටල් සවිබලගැන්වීම තුළින් සමාජ වෙනසකට මඟ පෙන්වන නායකයින් හඳුනාගන්න." },
  // Profile popup
  open: { en: "View profile", si: "පැතිකඩ බලන්න" },
  close: { en: "Close profile", si: "පැතිකඩ වසන්න" },
  about: { en: "About", si: "හැඳින්වීම" },
  profilePending: { en: "A full profile will be added soon.", si: "සම්පූර්ණ පැතිකඩ ළඟදීම එක් කෙරේ." },
  source: { en: "Profile details: Colombo YMBA", si: "පැතිකඩ තොරතුරු: කොළඹ YMBA" },
};
