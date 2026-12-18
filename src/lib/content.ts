/**
 * All copy for the website lives here, in Sinhala (si) and English (en).
 * Have a native Sinhala speaker review the wording before launch.
 * Items marked `sample: true` are demo content — replace them with real posts / events.
 */
import type { L, Lang } from "./i18n";

export const ui = {
  site: {
    title: {
      si: "YMBA FutureGen — කොළඹ තරුණ බෞද්ධ සංගමය",
      en: "YMBA FutureGen — Colombo Young Men's Buddhist Association",
    },
    description: {
      si: "පිංකම්, දහම් අධ්‍යාපනය, ප්‍රජාව සහ තාක්ෂණය එක්තැන් කරන කොළඹ තරුණ බෞද්ධ සංගමයේ නව අන්තර්ජාල දැනුම් මධ්‍යස්ථානය.",
      en: "The new online knowledge hub of the Colombo Young Men's Buddhist Association: merit-making events, Dhamma education, community and technology.",
    },
    slogan: {
      si: "සීලය සහ ප්‍රඥාව සාර්ථකත්වයට මඟ පාදයි",
      en: "Morality and wisdom lead to success",
    },
    org: { si: "කොළඹ තරුණ බෞද්ධ සංගමය", en: "Colombo Young Men's Buddhist Association" },
  },
  nav: {
    home: { si: "මුල් පිටුව", en: "Home" },
    events: { si: "පිංකම්", en: "Events" },
    blog: { si: "බ්ලොග්", en: "Blog" },
    academy: { si: "ඇකඩමිය", en: "Academy" },
    software: { si: "මෘදුකාංග", en: "Software" },
    community: { si: "ප්‍රජාව", en: "Community" },
    about: { si: "අප ගැන", en: "About" },
    contact: { si: "සම්බන්ධ වන්න", en: "Contact" },
    donate: { si: "පරිත්‍යාග", en: "Donate" },
    join: { si: "සාමාජික වන්න", en: "Join" },
    menu: { si: "මෙනුව", en: "Menu" },
    close: { si: "වසන්න", en: "Close" },
    search: { si: "සොයන්න", en: "Search" },
    searchPlaceholder: { si: "පිටු, ලිපි, පාඨමාලා සොයන්න…", en: "Search pages, articles, courses…" },
    noResults: { si: "ප්‍රතිඵල නැත", en: "No results" },
    theme: { si: "තේමාව මාරු කරන්න", en: "Toggle theme" },
    language: { si: "Switch to English", en: "සිංහලට මාරු වන්න" },
    langShort: { si: "EN", en: "සිං" },
    skip: { si: "ප්‍රධාන අන්තර්ගතයට පිවිසෙන්න", en: "Skip to content" },
    pages: { si: "පිටු", en: "Pages" },
  },
  common: {
    learnMore: { si: "වැඩි විස්තර", en: "Learn more" },
    read: { si: "කියවන්න", en: "Read" },
    back: { si: "ආපසු", en: "Back" },
    notFoundTitle: { si: "පිටුව හමු නොවීය", en: "Page not found" },
    notFoundText: {
      si: "ඔබ සොයන පිටුව ගෙන ගොස් හෝ ඉවත් කර තිබිය හැක.",
      en: "The page you're looking for has moved or doesn't exist.",
    },
    goHome: { si: "මුල් පිටුවට", en: "Back to home" },
    whatsapp: { si: "WhatsApp හරහා කතා කරන්න", en: "Chat with us on WhatsApp" },
    whatsappShort: { si: "අප හා කතා කරන්න", en: "Chat with us" },
  },
  home: {
    blogPreviewTitle: { si: "FutureGen බ්ලොග්", en: "FutureGen Blog" },
    blogPreviewIntro: {
      si: "බුදු දහමින් ආලෝකමත් වූ සිතුවිලි, ඉගැන්වීම් සහ ජීවිතයට අරුතක් එක් කරන අදහස් ගවේෂණය කරන්න. සෑම වදනක්ම ඔබව සැනසීම සහ අවබෝධය වෙත රැගෙන යාවි.",
      en: "Explore thoughts, teachings, and reflections inspired by the Buddha’s path. Let each word guide you toward peace and understanding.",
    },
    eyebrow: { si: "පංසලෙන් ගමට ගම පංසලට", en: "From the temple to the village, from the village to the temple" },
    line1: { si: "Welcome to Your New", en: "Welcome to Your New" },
    line2: { si: "Knowledge Hub", en: "Knowledge Hub" },
    ctaEvents: { si: "පිංකම් බලන්න", en: "See events" },
    ctaJoin: { si: "සාමාජික වන්න", en: "Become a member" },
    ctaRegisterPinkama: { si: "පිංකමට ලියාපදිංචි වන්න", en: "Register the Pinkama" },
    motto: {
      si: "පංසලෙන් ගමට, ගමෙන් පංසලට",
      en: "From the temple to the village, and from the village to the temple",
    },
    nextEvent: { si: "ඉදිරි පිංකම", en: "Next pinkama" },
    recentEvent: { si: "මෑත පිංකම", en: "Recent pinkama" },
    words: [
      { si: "ධර්මය", en: "Dhamma" },
      { si: "අධ්‍යාපනය", en: "Education" },
      { si: "ප්‍රජාව", en: "Community" },
      { si: "තාක්ෂණය", en: "Technology" },
      { si: "සේවය", en: "Service" },
      { si: "ප්‍රඥාව", en: "Wisdom" },
    ] as L[],
    pillarsTitle: { si: "සියල්ල එකම තැනක", en: "Everything, in one place" },
    pillars: {
      events: {
        title: { si: "පිංකම්", en: "Events & pinkam" },
        text: {
          si: "පිං පැමිණවීමේ පූජා, සහන වැඩසටහන් සහ ප්‍රජා පිංකම් භක්තියෙන් සහ විනිවිදභාවයෙන් සංවිධානය කෙරේ.",
          en: "Merit-making pujas, relief drives and community gatherings, organised with devotion and openness.",
        },
      },
      academy: {
        title: { si: "FutureGen ඇකඩමිය", en: "FutureGen Academy" },
        text: {
          si: "සෑම දහම් පාසල් සිසුවෙකු සඳහාම AI-සහාය ඇති පාඨමාලා සහ විභාග විශ්ලේෂණ.",
          en: "AI-assisted courses and exam analyses for every Dahampasal student.",
        },
      },
      software: {
        title: { si: "DSMS මෘදුකාංගය", en: "DSMS software" },
        text: {
          si: "පැමිණීම, ප්‍රතිඵල සහ දැනුම්දීම් ඔබේ අතේ.",
          en: "Attendance, results and notices, in your pocket.",
        },
      },
      community: {
        title: { si: "ප්‍රජාව සහ බ්ලොග්", en: "Community & blog" },
        text: {
          si: "ශ්‍රී ලංකාව පුරා YMBA පවුලේ කතා, ලිපි සහ අදහස්.",
          en: "Stories, articles and voices from the YMBA family across Sri Lanka.",
        },
      },
    },
    quote: {
      si: "මාධ්‍ය අවධානය ගිලිහෙන මොහොතේ, සැබෑ මනුෂ්‍යත්වය අවදි කරමු.!",
      en: "When media attention fades, let us awaken true humanity!",
    },
    quoteLead: { si: "අපේම මිනිසුන් වෙනුවෙන්...!", en: "For our very own people…!" },
    quoteCta: { si: "පිංකම ගැන කියවන්න", en: "Read the story" },
    academyText: {
      si: "ලාංකීය බෞද්ධ අධ්‍යාපනය ශක්තිමත් කරමින්, පරපුර අතර පාලමක් නිර්මාණය කිරීමට සහ අතීත ප්‍රඥාව ඩිජිටල් අනාගතයකට රැගෙන එන්නට දරන වෑයමකි.",
      en: "An effort to strengthen Sri Lankan Buddhist education, build a bridge between generations, and carry the wisdom of the past into a digital future.",
    },
    academyCta: { si: "සියලු පාඨමාලා", en: "Browse courses" },
    softwareTitle: { si: "දහම් පාසල ඔබේ අතේ", en: "Your Dahampasal, in your pocket" },
    softwareText: {
      si: "දහම් පාසල් කළමනාකරණ පද්ධතිය (DSMS) සමඟ පැමිණීම, ප්‍රතිඵල, දැනුම්දීම් සහ සිසු ගුරු වාර්තා එකම ඇප් එකකින් කළමනාකරණය කරන්න.",
      en: "Run attendance, results, notices and student records from one app with the Dahampasal Management System (DSMS).",
    },
    getApp: { si: "ඇප් එක ලබාගන්න", en: "Get the app" },
    seeFeatures: { si: "විශේෂාංග බලන්න", en: "See features" },
    blogTitle: { si: "නවතම ලිපි", en: "Latest articles" },
    allPosts: { si: "සියලු ලිපි", en: "All articles" },
    leadersTitle: { si: "නායකත්වය", en: "Leadership" },
    leadersCta: { si: "සම්පූර්ණ කණ්ඩායම හමුවන්න", en: "Meet the full team" },
    leadersText: {
      si: "FutureGen ව්‍යාපෘතිය මෙහෙයවන කණ්ඩායම.",
      en: "The team steering the FutureGen initiative.",
    },
    ctaTitle: { si: "සාමාජිකත්වය ලබාගන්න", en: "Become a member" },
    ctaText: {
      si: "YMBA පවුලට එක්වන්න. විනාඩි දෙකක් පමණයි.",
      en: "Join the YMBA family. It takes two minutes.",
    },
    ctaButton: { si: "ආරම්භ කරමු", en: "Let's go" },
    ctaKicker: { si: "සාමාජිකත්වය", en: "Membership" },
    ctaPeople: { si: "කොළඹ YMBA නායකත්වය මඟ පෙන්වයි", en: "Guided by the Colombo YMBA leadership" },
    ctaCard: {
      label: { si: "ඩිජිටල් සාමාජිකත්වය", en: "Digital membership" },
      name: { si: "ඔබේ නම", en: "Your name" },
      role: { si: "FutureGen සාමාජික", en: "FutureGen member" },
      status: { si: "සක්‍රීය", en: "Active" },
    },
    kickers: {
      pillars: { si: "ගවේෂණය කරන්න", en: "Explore" },
      blog: { si: "කියවන්න", en: "Read" },
      academy: { si: "ඉගෙනගන්න", en: "Learn" },
      software: { si: "තාක්ෂණය", en: "Technology" },
      leaders: { si: "අපේ කණ්ඩායම", en: "Our team" },
    },
    partners: { si: "එක්ව ගමන් කරන්නේ", en: "Walking together with" },
  },
  events: {
    title: { si: "පිංකම්", en: "Events & pinkam" },
    intro: {
      si: "පිං පැමිණවීමේ පූජා, සහන වැඩසටහන් සහ ප්‍රජා කටයුතු එක තැනකින්.",
      en: "Merit-making pujas, relief drives and community gatherings in one place.",
    },
    upcoming: { si: "ඉදිරි පිංකම්", en: "Upcoming" },
    past: { si: "පසුගිය පිංකම්", en: "Past events" },
    empty: {
      si: "දැනට ඉදිරි පිංකම් නැත. නව දැනුම්දීම් සඳහා අපව අනුගමනය කරන්න.",
      en: "No upcoming events right now. Follow us to hear first.",
    },
    venue: { si: "ස්ථානය", en: "Venue" },
    when: { si: "දිනය සහ වේලාව", en: "Date and time" },
    badgeUpcoming: { si: "ඉදිරියට", en: "Upcoming" },
    badgePast: { si: "අවසන්", en: "Completed" },
    done: { si: "මෙම පිංකම දැනටමත් පැවැත්විණි.", en: "This pinkama has already taken place." },
    donateCta: { si: "සහන සඳහා පරිත්‍යාග කරන්න", en: "Donate to relief" },
    all: { si: "සියලු පිංකම්", en: "All events" },
    cd: {
      d: { si: "දින", en: "Days" },
      h: { si: "පැය", en: "Hours" },
      m: { si: "මිනිත්තු", en: "Min" },
      s: { si: "තත්පර", en: "Sec" },
    },
    eyebrow: { si: "භක්තියෙන් එක්වන අපේ ප්‍රජාව", en: "A community gathering in devotion" },
    next: { si: "ඊළඟ වැඩසටහන", en: "Coming up next" },
    hub: {
      eyebrow: { si: "අපගේ වැඩසටහන්", en: "Our programmes" },
      title: { si: "ඔබට ගැළපෙන වැඩසටහන තෝරන්න", en: "Find your way to take part" },
      intro: {
        si: "දිස්ත්‍රික් මට්ටමේ එක්වීම්, ලොව පුරා සිටින සැමට එක්විය හැකි Zoom වැඩසටහන සහ තෙසැත්තෑ ඥාන ආශිර්වාද මහා පූජාව.",
        en: "Gatherings in your district, a Zoom programme open to every country, and the Thesaththa Gnana Ashirwada Maha Puja.",
      },
    },
    tracks: {
      district: {
        label: { si: "01", en: "01" },
        title: { si: "දිස්ත්‍රික් වැඩසටහන්", en: "District Events" },
        text: { si: "ඔබේ ප්‍රදේශයේම පැවැත්වෙන දහම්, අධ්‍යාපන සහ ප්‍රජා වැඩසටහන්.", en: "Dhamma, education and community programmes held close to home." },
        cta: { si: "වැඩසටහන් බලන්න", en: "See district events" },
      },
      worldwide: {
        label: { si: "02", en: "02" },
        title: { si: "FutureGen ලෝක ව්‍යාප්ත වැඩසටහන", en: "FutureGen World Wide Event" },
        text: { si: "ලොව ඕනෑම තැනක සිට Zoom හරහා එක්වන්න.", en: "Join from anywhere in the world, live on Zoom." },
        cta: { si: "වැඩසටහනට පිවිසෙන්න", en: "Open the event page" },
        badge: { si: "Zoom · දෙසැම්බර් 18", en: "On Zoom · 18 December" },
      },
      puja: {
        label: { si: "03", en: "03" },
        title: { si: "තෙසැත්තෑ ඥාන ආශිර්වාද මහා පූජාව", en: "Thesaththa Gnana Ashirwada Maha Puja" },
        text: { si: "ගංවතුර හා නායයෑම් විපතට පත් සැමට පිං පැමිණවීමේ සහ සහන සැලසීමේ පිංකම් මාලාව.", en: "Merit and relief for everyone affected by the floods and landslides." },
        cta: { si: "පිංකම් මාලාව බලන්න", en: "View the puja series" },
      },
    },
    district: {
      eyebrow: { si: "01 · දිස්ත්‍රික් වැඩසටහන්", en: "01 · District Events" },
      title: { si: "ඔබේ ප්‍රදේශයේ FutureGen", en: "FutureGen in your district" },
      intro: {
        si: "දිවයින පුරා දිස්ත්‍රික්කවල පැවැත්වෙන ඉදිරි සහ පසුගිය වැඩසටහන්.",
        en: "Upcoming and past programmes held in districts across the island.",
      },
      empty: {
        si: "දැනට දිස්ත්‍රික් වැඩසටහන් සැලසුම් කර නැත. ඔබේ ප්‍රදේශයේ එකක් සංවිධානය කිරීමට අප සමඟ එක්වන්න.",
        en: "No district events are scheduled yet. Help us bring one to your area.",
      },
      hostTitle: { si: "ඔබේ දිස්ත්‍රික්කයට FutureGen ගෙන එන්න", en: "Bring FutureGen to your district" },
      hostText: {
        si: "ඔබේ විහාරස්ථානයේ, දහම් පාසලේ හෝ ප්‍රජා ශාලාවේ වැඩසටහනක් පැවැත්වීමට අපව සම්බන්ධ කරගන්න.",
        en: "Host a programme at your temple, Dhamma school or community hall. Tell us where, and we will plan it with you.",
      },
      hostCta: { si: "අප අමතන්න", en: "Get in touch" },
    },
    puja: {
      eyebrow: { si: "03 · මහා පූජාව", en: "03 · Maha Puja" },
      open: { si: "සම්පූර්ණ පිංකම් මාලාව බලන්න", en: "Show the full programme" },
      close: { si: "සඟවන්න", en: "Hide the programme" },
      details: { si: "පිංකම් විස්තර", en: "Puja details" },
      arahants: { si: "මහා රහතන් වහන්සේලා සිහි කරමින්", en: "In remembrance of the great Arahants" },
    },
    worldwide: {
      metaTitle: { si: "FutureGen ලෝක ව්‍යාප්ත වැඩසටහන · Zoom", en: "FutureGen World Wide Event · Live on Zoom" },
      eyebrow: { si: "සජීවීව Zoom හරහා", en: "Live on Zoom" },
      title: { si: "FutureGen ලෝක ව්‍යාප්ත වැඩසටහන", en: "FutureGen World Wide Event" },
      intro: {
        si: "ශ්‍රී ලංකාවේ සිට ලෝකයේ සෑම අස්සක් මුල්ලක් දක්වාම විසිරී සිටින FutureGen ප්‍රජාව එකම තිරයක් ඉදිරියේ එක්වන සන්ධ්‍යාවක්.",
        en: "One evening when the FutureGen community, from Sri Lanka to every corner of the world, meets on a single screen.",
      },
      join: { si: "Zoom හරහා එක්වන්න", en: "Join on Zoom" },
      live: { si: "සජීවී", en: "Live" },
      day: { si: "දිවා කාලය", en: "Daytime" },
      night: { si: "රාත්‍රී කාලය", en: "Night-time" },
      nextDay: { si: "ඊළඟ දිනය", en: "Next day" },
      requestLink: { si: "Zoom සබැඳිය ඉල්ලන්න", en: "Request the Zoom link" },
      requestMessage: {
        si: "FutureGen ලෝක ව්‍යාප්ත වැඩසටහනේ Zoom සබැඳිය ලබා දෙන්න.",
        en: "Please send me the Zoom link for the FutureGen World Wide Event.",
      },
      linkSoon: {
        si: "Zoom සබැඳිය වැඩසටහනට පෙර මෙහි පළ කෙරේ.",
        en: "The Zoom link will be posted here before the event.",
      },
      when: { si: "දිනය සහ වේලාව", en: "Date and time" },
      sriLanka: { si: "ශ්‍රී ලංකා වේලාව", en: "Sri Lanka time" },
      platform: { si: "වේදිකාව", en: "Platform" },
      platformValue: { si: "Zoom · නොමිලේ, ඕනෑම රටක සිට", en: "Zoom · free, from any country" },
      back: { si: "සියලු පිංකම්", en: "All events" },
      aboutEyebrow: { si: "වැඩසටහන ගැන", en: "About the event" },
      aboutTitle: { si: "දුර නොතකා එක් ප්‍රජාවක්", en: "One community, however far apart" },
      about: {
        si: [
          "විදේශගතව ජීවත් වන ශ්‍රී ලාංකිකයන්, ශිෂ්‍යයන් සහ පවුල් බොහොමයකට සිය මව්බිමේ දහම් හා ප්‍රජා කටයුතු සමඟ නිරතුරුව සම්බන්ධ වීමට අවස්ථාව නැත. FutureGen ලෝක ව්‍යාප්ත වැඩසටහන එම දුර අඩු කිරීමට ගන්නා උත්සාහයකි.",
          "කොළඹ YMBA සමඟ එක්ව, රටවල් රැසක සිටින තරුණ තරුණියන්, දෙමාපියන් සහ ගුරුවරුන් එකම සජීවී සැසියකට එක් කරමින්, දහම, අධ්‍යාපනය සහ සේවය පිළිබඳ අපගේ ගමන බෙදා ගනිමු.",
        ],
        en: [
          "Many Sri Lankans living abroad, from students to whole families, rarely get to share in the Dhamma and community life of home. The FutureGen World Wide Event is our way of closing that distance.",
          "Together with the Colombo YMBA, we bring young people, parents and teachers from many countries into one live session to share where FutureGen is heading in Dhamma, education and service.",
        ],
      },
      agendaTitle: { si: "වැඩසටහන් පෙළ", en: "Programme" },
      agenda: [
        { si: "පිළිගැනීම සහ පංචශීලය", en: "Welcome and observance of the Five Precepts" },
        { si: "ආශිර්වාද දේශනය", en: "Blessing and Dhamma talk" },
        { si: "FutureGen ගමන: අධ්‍යාපනය, DSMS සහ ඇකඩමිය", en: "The FutureGen journey: education, DSMS and the Academy" },
        { si: "ලොව පුරා සාමාජිකයන්ගේ අදහස්", en: "Voices from members around the world" },
        { si: "ප්‍රශ්න සහ පිළිතුරු, පින් අනුමෝදනාව", en: "Questions, answers and sharing of merit" },
      ],
      zonesTitle: { si: "ඔබේ රටේ වේලාව", en: "Time where you are" },
      zonesIntro: {
        si: "වැඩසටහන ආරම්භ වන්නේ ශ්‍රී ලංකා වේලාවෙනි. ප්‍රධාන නගරවල අනුරූප වේලාවන් පහත දැක්වේ.",
        en: "The event starts on Sri Lanka time. Here is the start time in some of the cities where our community lives.",
      },
      stepsTitle: { si: "එක්වන ආකාරය", en: "How to join" },
      steps: [
        {
          title: { si: "Zoom ස්ථාපනය කරන්න", en: "Install Zoom" },
          text: { si: "ජංගම දුරකථනයට, පරිගණකයට හෝ බ්‍රවුසරයෙන් Zoom භාවිත කළ හැක.", en: "Use the Zoom app on your phone or computer, or join from a web browser." },
        },
        {
          title: { si: "සබැඳිය ලබා ගන්න", en: "Get the link" },
          text: { si: "මෙම පිටුවෙන් හෝ WhatsApp හරහා Zoom සබැඳිය ලබා ගන්න.", en: "Open the Zoom link from this page, or ask for it on WhatsApp." },
        },
        {
          title: { si: "මිනිත්තු 10කට පෙර එක්වන්න", en: "Join 10 minutes early" },
          text: { si: "ශබ්දය නිහඬ කර, ඔබේ නම සහ රට සමඟ පිවිසෙන්න.", en: "Mute your microphone and enter with your name and country." },
        },
      ],
      shareTitle: { si: "මෙම ආරාධනය බෙදා ගන්න", en: "Share the invitation" },
      shareText: {
        si: "විදේශගත ඔබේ ඥාතීන්ට සහ මිතුරන්ට මෙම වැඩසටහන ගැන දන්වන්න.",
        en: "Let family and friends abroad know about the event.",
      },
      shareWhatsApp: { si: "WhatsApp හරහා බෙදන්න", en: "Share on WhatsApp" },
      shareMessage: {
        si: "FutureGen ලෝක ව්‍යාප්ත වැඩසටහන, දෙසැම්බර් 18, Zoom හරහා. විස්තර:",
        en: "FutureGen World Wide Event, 18 December, live on Zoom. Details:",
      },
    },
  },
  blog: {
    title: { si: "බ්ලොග්", en: "Blog" },
    intro: {
      si: "ප්‍රජාවෙන්, ගුරුවරුන්ගෙන් සහ ස්වේච්ඡා සේවකයන්ගෙන් ලිපි සහ සටහන්.",
      en: "Articles and notes from our community, teachers and volunteers.",
    },
    all: { si: "සියල්ල", en: "All" },
    cat: {
      dhamma: { si: "ධර්මය", en: "Dhamma" },
      education: { si: "අධ්‍යාපනය", en: "Education" },
      community: { si: "ප්‍රජාව", en: "Community" },
      technology: { si: "තාක්ෂණය", en: "Technology" },
    },
    search: { si: "ලිපි සොයන්න", en: "Search articles" },
    minRead: { si: "මිනිත්තු {n}ක කියවීම", en: "{n} min read" },
    none: { si: "ගැළපෙන ලිපි නැත.", en: "No matching articles." },
    more: { si: "තවත් ලිපි", en: "More articles" },
    back: { si: "සියලු ලිපි", en: "All articles" },
    by: { si: "ලේඛක", en: "By" },
  },
  academy: {
    title: { si: "FutureGen ඇකඩමිය", en: "FutureGen Academy" },
    quote: {
      si: "ලාංකීය බෞද්ධ අධ්‍යාපනය ශක්තිමත් කරමින්, පරපුර අතර පාලමක් නිර්මාණය කිරීමට සහ අතීත ප්‍රඥාව ඩිජිටල් අනාගතයකට රැගෙන එන්නට දරන වෑයමකි.",
      en: "Strengthening Sri Lankan Buddhist education, bridging generations and carrying the wisdom of the past into a digital future.",
    },
    intro: {
      si: "YMBA FutureGen Academy යනු කොළඹ තරුණ බෞද්ධ සංගමය (YMBA) විසින් දියත් කරන ලද අධ්‍යාපනික වැඩසටහනකි. අපගේ දහම් පාසල් කළමනාකරණ පද්ධතිය (DSMS) භාවිතා කරන්නන් සඳහා NotebookLM AI තාක්ෂණය යොදා ගනිමින් පුළුල් අධ්‍යාපනික පාඨමාලා පිරිනමනු ලැබේ.",
      en: "YMBA FutureGen Academy is an educational programme launched by the Colombo Young Men's Buddhist Association (YMBA). Users of our Dahampasal Management System (DSMS) get comprehensive courses built with NotebookLM AI technology.",
    },
    level: {
      all: { si: "සියල්ල", en: "All levels" },
      beginner: { si: "ආරම්භක", en: "Beginner" },
      intermediate: { si: "මධ්‍යම", en: "Intermediate" },
      advanced: { si: "උසස්", en: "Advanced" },
    },
    kind: {
      pdf: { si: "PDF", en: "PDF" },
      course: { si: "පාඨමාලාව", en: "Course" },
    },
    search: { si: "පාඨමාලා සොයන්න", en: "Search courses" },
    none: { si: "ගැළපෙන පාඨමාලා නැත.", en: "No matching courses." },
    howTitle: { si: "ඉගෙනීම ක්‍රියා කරන ආකාරය", en: "How learning works" },
    steps: [
      {
        icon: "cap",
        image: "/academy/step-choose.jpg",
        focus: "50% 62%",
        title: { si: "පාඨමාලාව තෝරන්න", en: "Choose a course" },
        text: {
          si: "ඔබේ ශ්‍රේණියට හෝ විභාගයට ගැළපෙන පාඨමාලාව තෝරන්න.",
          en: "Pick the course that matches your grade or exam.",
        },
      },
      {
        icon: "sparkles",
        image: "/academy/step-ai.jpg",
        focus: "50% 38%",
        title: { si: "AI සමඟ ඉගෙනගන්න", en: "Study with AI" },
        text: {
          si: "NotebookLM මගින් සාරාංශ, පුහුණු ප්‍රශ්න සහ ශ්‍රව්‍ය විග්‍රහ ලබාගන්න.",
          en: "Get summaries, practice questions and audio overviews generated with NotebookLM.",
        },
      },
      {
        icon: "users",
        image: "/academy/step-teacher.jpg",
        focus: "50% 40%",
        title: { si: "ගුරුවරයා සමඟ සමාලෝචනය", en: "Review with your teacher" },
        text: {
          si: "ඉගෙනගත් දේ ඔබේ ගුරුවරයා සමඟ සාකච්ඡා කර තහවුරු කරගන්න.",
          en: "Talk through what you learned with your teacher to make it stick.",
        },
      },
    ] as { icon: "cap" | "sparkles" | "users"; image: string; focus: string; title: L; text: L }[],
    openDsms: { si: "DSMS හරහා පිවිසෙන්න", en: "Open in DSMS" },
  },
  products: {
    title: { si: "ඇකඩමියේ නිෂ්පාදන", en: "Academy products" },
    intro: {
      si: "පහත සෑම නිෂ්පාදනයක්ම Nas.io හි සත්කාරකත්වය දරයි. කාඩ්පත මත ක්ලික් කළ විට එය Nas.io හි නව ටැබයකින් විවෘත වේ.",
      en: "Each product below is hosted on Nas.io. Click a card and it opens on Nas.io in a new tab.",
    },
    webview: { si: "Nas.io දර්ශනය", en: "Nas.io preview" },
    items: { si: "අයිතම", en: "items" },
    sections: { si: "කොටස්", en: "sections" },
    free: { si: "නොමිලේ", en: "Free" },
    getAccess: { si: "පිවිසුම ලබාගන්න", en: "Get access" },
    open: { si: "Nas.io හි විවෘත කරන්න", en: "Open on Nas.io" },
    hostedNote: {
      si: "සියලුම නිෂ්පාදන Nas.com හි සත්කාරකත්වය දරන අතර, පිවිසුම ලබාගැනීමෙන් පසු Nas.io ගිණුමක් හරහා භාවිත කළ හැක.",
      en: "All products are hosted on Nas.com and are used through a Nas.io account once you get access.",
    },
    browseAll: { si: "Nas.io හි සියල්ල බලන්න", en: "Browse all on Nas.io" },
  },
  software: {
    title: { si: "DSMS", en: "DSMS" },
    subtitle: { si: "දහම් පාසල් කළමනාකරණ පද්ධතිය", en: "Dahampasal Management System" },
    intro: {
      si: "දහම් පාසලක දෛනික කටයුතු සරල කරන, ගුරුවරුන් සහ දෙමාපියන් සම්බන්ධ කරන ඇප් එකක්.",
      en: "An app that simplifies the daily work of a Dahampasal and keeps teachers and parents connected.",
    },
    featuresTitle: { si: "ඇතුළත ඇත්තේ මොනවාද", en: "What's inside" },
    features: [
      {
        icon: "check",
        image: "/software/attendance.jpg",
        focus: "50% 50%",
        title: { si: "පැමිණීම", en: "Attendance" },
        text: {
          si: "ඉක්මනින් පැමිණීම සටහන් කර වාර්තා එක බැල්මකින් බලන්න.",
          en: "Mark attendance quickly and see reports at a glance.",
        },
      },
      {
        icon: "chart",
        image: "/software/results.jpg",
        focus: "50% 45%",
        title: { si: "ප්‍රතිඵල සහ වාර්තා", en: "Results & reports" },
        text: {
          si: "විභාග ප්‍රතිඵල ඇතුළත් කර සිසු ප්‍රගති වාර්තා සකසන්න.",
          en: "Enter exam marks and produce student progress reports.",
        },
      },
      {
        icon: "bell",
        image: "/software/notices.jpg",
        focus: "50% 50%",
        title: { si: "දැනුම්දීම්", en: "Notices" },
        text: {
          si: "දෙමාපියන්ට සහ සිසුන්ට දැනුම්දීම් සහ පිංකම් ආරාධනා යවන්න.",
          en: "Send notices and event invitations to parents and students.",
        },
      },
      {
        icon: "users",
        image: "/software/people.jpg",
        focus: "50% 62%",
        title: { si: "සිසු සහ ගුරු වාර්තා", en: "People records" },
        text: {
          si: "සිසුන්, ගුරුවරුන් සහ ශ්‍රේණි එක් තැනක කළමනාකරණය කරන්න.",
          en: "Manage students, teachers and grades in one place.",
        },
      },
      {
        icon: "cap",
        image: "/software/academy.jpg",
        focus: "50% 50%",
        title: { si: "ඇකඩමි පාඨමාලා", en: "Academy courses" },
        text: {
          si: "FutureGen ඇකඩමි පාඨමාලා වෙත ඇප් එකෙන්ම පිවිසෙන්න.",
          en: "Open FutureGen Academy courses straight from the app.",
        },
      },
      {
        icon: "smartphone",
        image: "/software/mobile.jpg",
        focus: "50% 45%",
        title: { si: "ජංගම දුරකථනයට ගැළපේ", en: "Made for mobile" },
        text: {
          si: "ඕනෑම තැනක සිට දුරකථනයෙන් භාවිතා කරන්න.",
          en: "Use it from your phone, wherever you are.",
        },
      },
    ] as { icon: "check" | "chart" | "bell" | "users" | "cap" | "smartphone"; image: string; focus: string; title: L; text: L }[],
    mock: {
      attendance: { si: "අද පැමිණීම", en: "Today's attendance" },
      results: { si: "ප්‍රතිඵල", en: "Results" },
      notice: { si: "නව දැනුම්දීමක්", en: "New notice" },
      grades: { si: "ශ්‍රේණි", en: "Grades" },
    },
    // /software page
    eyebrow: { si: "YMBA FutureGen ඩිජිටල් මෙවලමක්", en: "A YMBA FutureGen digital tool" },
    madeFor: { si: "සඳහා නිර්මිතයි", en: "Made for" },
    kickers: {
      features: { si: "විශේෂාංග", en: "Features" },
      audiences: { si: "කාටද", en: "Who it's for" },
      start: { si: "ආරම්භය", en: "Get started" },
    },
    featuresText: {
      si: "දහම් පාසලක් පවත්වාගෙන යාමට අවශ්‍ය සියල්ල එකම ඇප් එකක.",
      en: "Everything a Dahampasal needs to run, in one app.",
    },
    audiencesTitle: { si: "දහම් පාසලේ සැමට", en: "For everyone in the Dahampasal" },
    audiences: [
      {
        icon: "home",
        image: "/software/principals.jpg",
        focus: "50% 62%",
        title: { si: "විදුහල්පතිවරුන්", en: "Principals" },
        text: {
          si: "සිසුන්, ගුරුවරුන් සහ ශ්‍රේණි එක් තැනකින් කළමනාකරණය කර පැමිණීම සහ ප්‍රතිඵල වාර්තා බලන්න.",
          en: "Manage students, teachers and grades in one place, and follow attendance and results reports.",
        },
      },
      {
        icon: "cap",
        image: "/software/teachers.jpg",
        focus: "50% 35%",
        title: { si: "ගුරුවරුන්", en: "Teachers" },
        text: {
          si: "පැමිණීම සටහන් කර, ලකුණු ඇතුළත් කර, ඇකඩමි පාඨමාලා පන්තියට ගෙන එන්න.",
          en: "Mark attendance, enter marks and bring Academy courses into the classroom.",
        },
      },
      {
        icon: "users",
        image: "/software/parents.jpg",
        focus: "50% 50%",
        title: { si: "දෙමාපියන්", en: "Parents" },
        text: {
          si: "දැනුම්දීම් සහ පිංකම් ආරාධනා ලබාගෙන දහම් පාසල සමඟ සම්බන්ධව සිටින්න.",
          en: "Receive notices and event invitations and stay connected with the Dahampasal.",
        },
      },
      {
        icon: "user",
        image: "/software/students.jpg",
        focus: "50% 40%",
        title: { si: "සිසුන්", en: "Students" },
        text: {
          si: "තමන්ගේ පැමිණීම, ලකුණු සහ ප්‍රගතිය බලා ඇකඩමි පාඨමාලා හරහා ඕනෑම වේලාවක ඉගෙන ගන්න.",
          en: "See your own attendance, marks and progress, and keep learning any time with Academy courses.",
        },
      },
      {
        icon: "book",
        image: "/software/dhamma-schools.jpg",
        focus: "50% 55%",
        title: { si: "දහම් පාසල්", en: "Dhamma schools" },
        text: {
          si: "සම්පූර්ණ දහම් පාසල එක් ඩිජිටල් පද්ධතියකින් පවත්වාගෙන යන්න: කඩදාසි ලේඛන අඩුයි, නිවැරදි වාර්තා වැඩියි.",
          en: "Run the whole Dhamma school from one digital system: less paperwork and more accurate records.",
        },
      },
    ] as { icon: "home" | "cap" | "users" | "user" | "book"; image: string; focus: string; title: L; text: L }[],
    startTitle: { si: "පියවර තුනකින් ආරම්භ කරන්න", en: "Get started in three steps" },
    start: [
      {
        title: { si: "ඇප් එක විවෘත කරන්න", en: "Open the app" },
        text: { si: "ඕනෑම බ්‍රවුසරයකින් හෝ දුරකථනයෙන් DSMS වෙත පිවිසෙන්න.", en: "Open DSMS in any browser or on your phone." },
      },
      {
        title: { si: "ප්‍රවේශය ඉල්ලන්න", en: "Request access" },
        text: { si: "ඔබේ දහම් පාසල සඳහා ප්‍රවේශය ලබාගැනීමට අප හා සම්බන්ධ වන්න.", en: "Contact us to request access for your Dahampasal." },
      },
      {
        title: { si: "භාවිතය ආරම්භ කරන්න", en: "Start using it" },
        text: { si: "පැමිණීම, ප්‍රතිඵල සහ දැනුම්දීම් එකම තැනකින් කළමනාකරණය කරන්න.", en: "Manage attendance, results and notices from one place." },
      },
    ] as { title: L; text: L }[],
    ctaTitle: { si: "DSMS ඔබේ දහම් පාසලට ගෙන එන්න", en: "Bring DSMS to your Dahampasal" },
    ctaText: {
      si: "ප්‍රශ්න තිබේද? ඇප් එක උත්සාහ කරන්න, නැතහොත් අප හා කතා කරන්න.",
      en: "Have questions? Try the app, or talk to us.",
    },
  },
  community: {
    title: { si: "ප්‍රජාව", en: "Community" },
    intro: {
      si: "YMBA පවුලට එක්වී ශ්‍රී ලංකාව පුරා දහම් සේවයේ නියැලෙන්න.",
      en: "Join the YMBA family and serve the Dhamma across Sri Lanka.",
    },
    ways: [
      {
        icon: "heart",
        image: "/community/member.jpg",
        title: { si: "සාමාජිකයෙකු වන්න", en: "Become a member" },
        text: {
          si: "පිංකම්, වැඩසටහන් සහ ඇකඩමිය සඳහා පූර්ණ ප්‍රවේශය ලබාගන්න.",
          en: "Get full access to events, programmes and the Academy.",
        },
        path: "/join",
        cta: { si: "සාමාජික වන්න", en: "Apply to join" },
      },
      {
        icon: "users",
        image: "/community/volunteer.jpg",
        title: { si: "ස්වේච්ඡා සේවකයෙකු වන්න", en: "Volunteer" },
        text: {
          si: "ඔබේ කාලය සහ කුසලතා පිංකම් සහ සහන වැඩසටහන් සඳහා දායක කරන්න.",
          en: "Offer your time and skills to our pujas and relief drives.",
        },
        path: "/contact",
        cta: { si: "අප හා සම්බන්ධ වන්න", en: "Get in touch" },
      },
      {
        icon: "book",
        image: "/community/write.jpg",
        title: { si: "ලිපියක් ලියන්න", en: "Write for us" },
        text: {
          si: "ධර්මය, අධ්‍යාපනය හෝ තාක්ෂණය ගැන ඔබේ අදහස් බෙදාගන්න.",
          en: "Share your thoughts on Dhamma, education or technology.",
        },
        path: "/contact",
        cta: { si: "ලිපියක් යවන්න", en: "Pitch an article" },
      },
    ] as { icon: "heart" | "users" | "book"; image: string; title: L; text: L; path: string; cta: L }[],
    follow: { si: "අප සමඟ රැඳී සිටින්න", en: "Follow along" },
    eyebrow: { si: "YMBA FutureGen ප්‍රජාව", en: "The YMBA FutureGen community" },
    heroJoin: { si: "ප්‍රජාවට එක්වන්න", en: "Join the community" },
    heroMeet: { si: "සාමාජිකයින් හමුවන්න", en: "Meet the members" },
    stats: {
      members: { si: "සාමාජිකයින්", en: "Members" },
      office: { si: "YMBA නායකත්වය", en: "YMBA leadership" },
      team: { si: "FutureGen කණ්ඩායම", en: "FutureGen team" },
    },
    guided: { si: "මඟ පෙන්වන්නේ", en: "Guided by" },
    leadKicker: { si: "නායකත්වය", en: "Leadership" },
    leadTitle: { si: "කොළඹ YMBA නායකත්වය", en: "The Colombo YMBA leadership" },
    leadText: {
      si: "සංගමය සහ FutureGen වැඩසටහන මෙහෙයවන නිලධාරීන්, FutureGen ආරම්භක හිමියන් සහ ව්‍යාපෘති සම්බන්ධීකාරක. වැඩි විස්තර සඳහා පැතිකඩක් තෝරන්න.",
      en: "The office bearers who guide the Association, with the FutureGen founder and project coordinator. Select a profile to read more.",
    },
    viewProfile: { si: "පැතිකඩ බලන්න", en: "View profile" },
    waysKicker: { si: "සම්බන්ධ වන්න", en: "Get involved" },
    waysTitle: { si: "ඔබටත් මෙම ගමනේ කොටස්කරුවෙකු විය හැක", en: "There is a place for you here" },
    followText: {
      si: "පිංකම්, සජීවී වැඩසටහන් සහ නව ලිපි ගැන මුලින්ම දැනගන්න.",
      en: "Be the first to hear about pujas, live programmes and new articles.",
    },
  },
  about: {
    title: { si: "අපේ කතාව", en: "Our Story" },
    intro: {
      si: "2023 දී කුඩා අදහසකින් ඇරඹුණු ගමනක්, අද ලංකාව පුරා දහම් පාසල්, සිසුන් සහ ගුරුවරුන් එක් කරන ඩිජිටල් වේදිකාවක් බවට පත්ව තිබේ.",
      en: "What began as a small idea in 2023 is now a digital platform connecting Dahampasals, students and teachers across Sri Lanka.",
    },
    founded: { si: "2023 සිට", en: "Since 2023" },
    journeyCta: { si: "ගමන බලන්න", en: "Follow the journey" },
    chapterLabel: { si: "පරිච්ඡේදය 01 · ආරම්භය", en: "Chapter 01 · The beginning" },
    stats: [
      { value: "2023", label: { si: "ඇරඹුණු වර්ෂය", en: "The year we began" } },
      { value: "16", label: { si: "AI දහම් ගුරු සහායකයන්", en: "AI Dhamma Guru assistants" } },
      { value: "4", label: { si: "Nas.io නිෂ්පාදන", en: "Products on Nas.io" } },
      { value: "1", label: { si: "එකම වේදිකාව", en: "Connected platform" } },
    ] as { value: string; label: L }[],
    storyLabel: { si: "එය ඇරඹුණේ 2023 දී", en: "It started in 2023" },
    storyLead: {
      si: "අපි පටන් ගත්තේ ප්‍රශ්නයකින්. අවුරුදු දහස් ගණනක් තිස්සේ පරම්පරාවෙන් පරම්පරාවට ගෙන ආ දහම් අධ්‍යාපනය, අද ජීවත් වන ලෝකයට ගැළපෙන්නේ කොහොමද?",
      en: "We started with a question: how do we bring a tradition of Dhamma education, carried across thousands of years, into the world we live in today?",
    },
    storyText: {
      si: "2023 දී කොළඹ තරුණ බෞද්ධ සංගමය තුළින් FutureGen උපත ලැබීය. අපගේ අරමුණ තනි එකක් පමණි — ඩිජිටල් මෙවලම් හරහා දහම් අධ්‍යාපනය සරල, ප්‍රවේශ්‍ය සහ තරුණ පරපුරට ආකර්ෂණීය කිරීම.",
      en: "In 2023, FutureGen was born within the Colombo Young Men's Buddhist Association. Our purpose was simple: use digital tools to make Dhamma education simpler, more accessible and more engaging for a new generation.",
    },
    timelineTitle: { si: "ගමනේ සන්ධිස්ථාන", en: "Milestones on the journey" },
    timelineIntro: {
      si: "එක් පියවරකින් තවත් පියවරක් — අපි ගිය දුර.",
      en: "One step at a time — the road we have travelled.",
    },
    chapters: [
      {
        year: { si: "2023", en: "2023" },
        icon: "sparkles",
        title: { si: "පළමු අදහස", en: "The first spark" },
        text: {
          si: "දහම් පාසල් අධ්‍යාපනය ඩිජිටල් යුගයට රැගෙන එන අදහසක් සමඟ FutureGen ඇරඹුණි. කුඩා කණ්ඩායමක්, ලොකු සිහිනයක්.",
          en: "FutureGen began with an idea: bring Dahampasal education into the digital age. A small team, with a big dream.",
        },
      },
      {
        year: { si: "2023", en: "2023" },
        icon: "smartphone",
        title: { si: "දහම් පාසල් ඇප් එක", en: "The Dahampasal app" },
        text: {
          si: "DSMS (දහම් පාසල් කළමනාකරණ පද්ධතිය) නිර්මාණය කළෙමු. පැමිණීම, ප්‍රතිඵල, දැනුම්දීම් සහ සිසු වාර්තා එකම ඇප් එකකින් — ගුරුවරුන්ගේ කාලය ඉතිරි කරමින්.",
          en: "We built DSMS, the Dahampasal Management System: attendance, results, notices and student records in one app, giving teachers their time back.",
        },
      },
      {
        year: { si: "ඉන් පසු", en: "Since then" },
        icon: "chart",
        title: { si: "නිතර අලුත් වෙමින්", en: "Always evolving" },
        text: {
          si: "අවුරුදු ගණනක් තිස්සේ ගුරුවරුන්ගේ හඬට සවන් දී, අලුත් විශේෂාංග එකතු කරමින් ඇප් එක දිගටම වර්ධනය කළෙමු.",
          en: "Year after year we listened to teachers and kept adding new features, growing the app alongside the schools it serves.",
        },
      },
      {
        year: { si: "Nas.io", en: "Nas.io" },
        icon: "cap",
        title: { si: "පාඨමාලා සහ අභියෝග", en: "Courses and challenges" },
        text: {
          si: "FutureGen ඇකඩමිය හරහා Nas.io මත AI සහාය ඇති පාඨමාලා සහ අභියෝග දියත් කළෙමු — සිසුන්, වෘත්තීය නියුක්ත අය සහ දහම් පාසල් ගුරුවරුන් සඳහා.",
          en: "Through FutureGen Academy we launched AI-assisted courses and challenges on Nas.io — for students, working professionals and Dhamma school teachers.",
        },
      },
      {
        year: { si: "අද", en: "Today" },
        icon: "globe",
        title: { si: "සියල්ල එකම තැනක", en: "Everything in one place" },
        text: {
          si: "මෘදුකාංග, ඇකඩමිය, ප්‍රජාව සහ පිංකම් — වෙන් වෙන් මෙවලම් නොව, එකිනෙකට සම්බන්ධ එකම වේදිකාවක් බවට පත්ව ඇත.",
          en: "Software, academy, community and merit-making events are no longer separate tools — they are becoming one connected platform.",
        },
      },
      {
        year: { si: "ඉදිරියේ", en: "Next" },
        icon: "heart",
        title: { si: "ලංකාවෙන් ලෝකයට", en: "From Sri Lanka to the world" },
        text: {
          si: "අපගේ ගමනේ අවසානය ලංකාව නොවේ. ලෝකයේ ඕනෑම තැනක සිටින ඕනෑම කෙනෙකුට දහම් අධ්‍යාපනය නවීන ආකාරයෙන් ලබා දීමයි.",
          en: "Sri Lanka is not the end of this journey. Our goal is to make Dhamma education available, in a modern way, to anyone, anywhere in the world.",
        },
      },
    ] as { year: L; icon: "sparkles" | "smartphone" | "chart" | "cap" | "globe" | "heart"; title: L; text: L }[],
    audienceTitle: { si: "අපි ගොඩනඟන්නේ කා වෙනුවෙන්ද", en: "Who we build for" },
    audienceIntro: {
      si: "එකම දහම, වෙනස් ජීවිත. එක් එක් කෙනාට තමන්ගේ අවශ්‍යතාවට ගැළපෙන ආකාරයෙන් ඉගෙන ගැනීමට ඉඩ දීම අපගේ අරමුණයි.",
      en: "One Dhamma, many lives. Our aim is to let each person learn in the way that fits their own life.",
    },
    audiences: [
      {
        icon: "cap",
        title: { si: "සිසුන්", en: "Students" },
        text: {
          si: "1 ශ්‍රේණියේ සිට ධර්මාචාර්ය දක්වා — ඔබ සමඟ ඉගෙන ගන්නා AI සහායකයන් සහ පාඨමාලා.",
          en: "From Grade 1 to Dhammacharya — AI assistants and courses that learn along with you.",
        },
      },
      {
        icon: "chart",
        title: { si: "වෘත්තීය නියුක්ත අය", en: "Working professionals" },
        text: {
          si: "වැඩ කරන දින අතරේ තමන්ගේ වේගයට දහම ඉගෙන ගැනීමට කෙටි පාඩම් සහ AI මඟපෙන්වීම්.",
          en: "Short lessons and AI guidance that fit around a working day.",
        },
      },
      {
        icon: "users",
        title: { si: "දහම් පාසල් ගුරුවරු", en: "Dhamma school teachers" },
        text: {
          si: "සෑම පන්තියක්ම ශක්තිමත් කරන මෙවලම්, ද්‍රව්‍ය සහ ගුරු සහායකයන්.",
          en: "Tools, material and teaching assistants that make every class stronger.",
        },
      },
    ] as { icon: "cap" | "chart" | "users"; title: L; text: L }[],
    platformTitle: { si: "එක් වේදිකාවක්. සියල්ල එකට.", en: "One platform. Everything together." },
    platformText: {
      si: "අපි ගොඩනඟන්නේ තනි වේදිකාවක් — දහම් පාසල් කළමනාකරණය, AI පාඨමාලා, ප්‍රජාව සහ පිංකම් එකට එක් වන තැනක්. එක් එක් කොටස වෙන වෙනම වැඩ කරන අතර, එකට එක් වූ විට සම්පූර්ණ අත්දැකීමක් ලබා දෙයි.",
      en: "We are building one platform — a place where Dahampasal management, AI-powered courses, community and merit-making come together. Each piece works on its own, and together they form one complete experience.",
    },
    platformPills: [
      { si: "DSMS මෘදුකාංගය", en: "DSMS software" },
      { si: "FutureGen ඇකඩමිය", en: "FutureGen Academy" },
      { si: "AI සහායකයන්", en: "AI assistants" },
      { si: "ප්‍රජාව", en: "Community" },
      { si: "පිංකම්", en: "Events" },
    ] as L[],
    mission: { si: "අපගේ මෙහෙවර", en: "Our mission" },
    missionText: {
      si: "ලාංකීය බෞද්ධ අධ්‍යාපනය ශක්තිමත් කරමින්, පරපුර අතර පාලමක් නිර්මාණය කිරීම.",
      en: "To strengthen Sri Lankan Buddhist education and build a bridge between generations.",
    },
    vision: { si: "අපගේ දැක්ම", en: "Our vision" },
    visionText: {
      si: "අතීත ප්‍රඥාව ඩිජිටල් අනාගතයකට රැගෙන යාම — ලංකාවෙන් ලෝකයට.",
      en: "To carry the wisdom of the past into a digital future — from Sri Lanka to the world.",
    },
    valuesTitle: { si: "අපගේ අගයන්", en: "What we stand for" },
    values: [
      {
        title: { si: "ශීලය", en: "Morality" },
        text: {
          si: "අප කරන සෑම දෙයක්ම සදාචාරයෙන් සහ විනිවිදභාවයෙන් සිදු කරමු.",
          en: "We act with integrity and openness in everything we do.",
        },
      },
      {
        title: { si: "ප්‍රඥාව", en: "Wisdom" },
        text: {
          si: "දැනුම බෙදාගනිමින් අඛණ්ඩව ඉගෙනීමට දිරිමත් කරමු.",
          en: "We share knowledge and keep learning.",
        },
      },
      {
        title: { si: "මෛත්‍රිය", en: "Compassion" },
        text: {
          si: "අපේම මිනිසුන්ට ඔවුන්ට අවශ්‍ය මොහොතේ පිහිට වෙමු.",
          en: "We stand by our own people when they need us most.",
        },
      },
    ],
    closingLabel: { si: "අපගේ ගමන", en: "The journey ahead" },
    closingTitle: { si: "දහම් අධ්‍යාපනය — ලංකාවෙන් ලෝකයට", en: "Dhamma education — from Sri Lanka to the world" },
    closingText: {
      si: "අපි තාක්ෂණය ගොඩනඟන්නේ තාක්ෂණය වෙනුවෙන් නොව, දහම ජීවත් වන පරපුරක් වෙනුවෙනි. ඔබත් මේ ගමනට එක්වන්න.",
      en: "We do not build technology for its own sake. We build it so the Dhamma keeps living from generation to generation. Join us on the journey.",
    },
    ctaAcademy: { si: "ඇකඩමිය ගවේෂණය කරන්න", en: "Explore the Academy" },
    ctaJoin: { si: "අප හා එක්වන්න", en: "Join us" },
    kickers: {
      beginning: { si: "ආරම්භය", en: "The beginning" },
      journey: { si: "ගමන", en: "The journey" },
      audience: { si: "අප සේවය කරන්නේ", en: "Who we serve" },
      purpose: { si: "අරමුණ", en: "Purpose" },
      values: { si: "අගයන්", en: "Values" },
      leaders: { si: "නායකත්වය", en: "Leadership" },
    },
    leadersText: {
      si: "YMBA හි අත්දැකීම සහ FutureGen හි නව්‍යතාව එක් කරමින් ගමන මෙහෙයවන කණ්ඩායම.",
      en: "The team guiding the journey, bringing together YMBA's experience and FutureGen's fresh thinking.",
    },
    bornAt: { si: "කොළඹ YMBA තුළ උපත ලැබීය", en: "Born within the Colombo YMBA" },
  },
  donate: {
    title: { si: "පරිත්‍යාග", en: "Donate" },
    intro: {
      si: "ඔබේ දායකත්වය පිංකම්, සහන වැඩසටහන් සහ දහම් අධ්‍යාපනය ශක්තිමත් කරයි.",
      en: "Your gift powers merit-making events, relief work and Dhamma education.",
    },
    once: { si: "එක් වරක්", en: "One time" },
    monthly: { si: "මාසිකව", en: "Monthly" },
    other: { si: "වෙනත් මුදලක්", en: "Other amount" },
    amountLabel: { si: "මුදල (රු.)", en: "Amount (LKR)" },
    give: { si: "{amt} පරිත්‍යාග කරන්න", en: "Donate {amt}" },
    showBank: { si: "බැංකු විස්තර බලන්න", en: "Show bank details" },
    bankTitle: { si: "බැංකු තැන්පතුව", en: "Bank transfer" },
    bankNote: {
      si: "තැන්පත් කිරීමෙන් පසු රිසිට්පත අපට එවන්න.",
      en: "After transferring, send us the receipt so we can acknowledge your gift.",
    },
    labels: {
      accountName: { si: "ගිණුම් නම", en: "Account name" },
      bank: { si: "බැංකුව", en: "Bank" },
      branch: { si: "ශාඛාව", en: "Branch" },
      accountNo: { si: "ගිණුම් අංකය", en: "Account number" },
    },
    usesTitle: { si: "ඔබේ දායකත්වය යොදවන්නේ", en: "Where your gift goes" },
    uses: [
      {
        title: { si: "සහන වැඩසටහන්", en: "Relief drives" },
        text: {
          si: "ගංවතුර සහ නායයෑම් වැනි ව්‍යසනවලින් පීඩාවට පත් පවුල්වලට සහාය.",
          en: "Support for families hit by floods, landslides and other disasters.",
        },
      },
      {
        title: { si: "දහම් අධ්‍යාපනය", en: "Dhamma education" },
        text: {
          si: "ඇකඩමි පාඨමාලා සහ දහම් පාසල් සඳහා ද්‍රව්‍ය.",
          en: "Academy courses and learning material for Dahampasals.",
        },
      },
      {
        title: { si: "තාක්ෂණය", en: "Technology" },
        text: {
          si: "DSMS සහ අනෙකුත් මෙවලම් සැමට ලබාගත හැකි ලෙස පවත්වාගෙන යාම.",
          en: "Keeping DSMS and our other tools within everyone's reach.",
        },
      },
    ],
  },
  contact: {
    title: { si: "සම්බන්ධ වන්න", en: "Contact us" },
    intro: {
      si: "ප්‍රශ්න, යෝජනා හෝ සහභාගීත්වය සඳහා අප වෙත ලියන්න.",
      en: "Questions, ideas or want to take part? Write to us.",
    },
    name: { si: "නම", en: "Name" },
    email: { si: "විද්‍යුත් තැපෑල", en: "Email" },
    phone: { si: "දුරකථන (විකල්ප)", en: "Phone (optional)" },
    message: { si: "පණිවිඩය", en: "Message" },
    interest: { si: "ඔබේ උනන්දුව", en: "I'm interested in" },
    interests: [
      { value: "general", label: { si: "සාමාන්‍ය විමසුමක්", en: "A general question" } },
      { value: "volunteer", label: { si: "ස්වේච්ඡා සේවය", en: "Volunteering" } },
      { value: "software", label: { si: "DSMS මෘදුකාංගය", en: "DSMS software" } },
      { value: "donation", label: { si: "පරිත්‍යාග", en: "Donations" } },
    ] as { value: string; label: L }[],
    send: { si: "පණිවිඩය යවන්න", en: "Send message" },
    sending: { si: "යවමින්…", en: "Sending…" },
    success: {
      si: "ස්තූතියි! ඔබේ පණිවිඩය ලැබුණි. ඉක්මනින් ඔබ හා සම්බන්ධ වෙමු.",
      en: "Thank you. Your message is in and we'll reply soon.",
    },
    error: {
      si: "යැවීමට නොහැකි විය. විස්තර පරීක්ෂා කර නැවත උත්සාහ කරන්න.",
      en: "Couldn't send your message. Check the fields and try again.",
    },
    reach: { si: "අප හමුවන්න", en: "Reach us" },
    joinTitle: { si: "සාමාජික වන්න", en: "Become a member" },
    joinIntro: {
      si: "විස්තර කිහිපයක් දෙන්න. අපි ඔබ හා සම්බන්ධ වෙමු.",
      en: "Share a few details and we'll be in touch.",
    },
    joinSend: { si: "සාමාජිකත්වය සඳහා අයදුම් කරන්න", en: "Apply for membership" },
    join: {
      eyebrow: { si: "YMBA FutureGen සාමාජිකත්වය", en: "YMBA FutureGen membership" },
      heroLead: { si: "YMBA පවුලේ", en: "Become part of the" },
      heroAccent: { si: "කොටස්කරුවෙකු වන්න", en: "YMBA family" },
      trust: [
        { si: "විනාඩි දෙකක් පමණයි", en: "Takes about two minutes" },
        { si: "සම්බන්ධීකාරකවරයෙකු ඔබ අමතයි", en: "A coordinator contacts you personally" },
        { si: "සිංහලෙන් හෝ ඉංග්‍රීසියෙන්", en: "In Sinhala or English" },
      ] as L[],
      formTitle: { si: "සාමාජිකත්ව අයදුම්පත", en: "Membership application" },
      formHint: { si: "* ලකුණු කළ ක්ෂේත්‍ර අනිවාර්යයි.", en: "Fields marked * are required." },
      interestLabel: { si: "මා එක්වීමට කැමති", en: "I'd like to join as" },
      interests: [
        { value: "member", label: { si: "සාමාජිකයෙකු ලෙස", en: "A member" } },
        { value: "volunteer", label: { si: "ස්වේච්ඡා සේවකයෙකු ලෙස", en: "A volunteer" } },
        { value: "teacher", label: { si: "දහම් පාසල් ගුරුවරයෙකු ලෙස", en: "A Dhamma school teacher" } },
        { value: "student", label: { si: "සිසුවෙකු / දෙමාපියෙකු ලෙස", en: "A student or parent" } },
      ] as { value: string; label: L }[],
      message: { si: "අපට කියන්න කැමති දෙයක් (විකල්ප)", en: "Anything you'd like to tell us? (optional)" },
      privacy: {
        si: "ඔබේ සාමාජිකත්වය ගැන ඔබ හා සම්බන්ධ වීමට පමණක් මෙම තොරතුරු භාවිත කෙරේ.",
        en: "We only use these details to contact you about your membership.",
      },
      successTitle: { si: "YMBA පවුලට සාදරයෙන් පිළිගනිමු!", en: "Welcome to the family!" },
      successText: {
        si: "ඔබේ අයදුම්පත ලැබුණි. සම්බන්ධීකාරකවරයෙකු ඉක්මනින් ඔබ හා සම්බන්ධ වනු ඇත.",
        en: "Your application is in. A coordinator will contact you soon.",
      },
      stepsKicker: { si: "ක්‍රියාවලිය", en: "How it works" },
      stepsTitle: { si: "සරල පියවර තුනක්", en: "Three simple steps" },
      steps: [
        { icon: "user", title: { si: "අයදුම් කරන්න", en: "Apply" }, text: { si: "මෙම පිටුවේ ඇති කෙටි පෝරමය පුරවන්න.", en: "Fill in the short form on this page." } },
        { icon: "phone", title: { si: "අපෙන් පිළිතුරක්", en: "Hear from us" }, text: { si: "සම්බන්ධීකාරකවරයෙකු ඊමේල් හෝ දුරකථනයෙන් ඔබ අමතයි.", en: "A coordinator reaches out by email or phone." } },
        { icon: "sparkles", title: { si: "සක්‍රීය වන්න", en: "Get involved" }, text: { si: "පිංකම්, ඇකඩමි පාඨමාලා සහ ප්‍රජා කණ්ඩායම් වලට එක්වන්න.", en: "Join events, Academy courses and community groups." } },
      ] as { icon: "user" | "phone" | "sparkles"; title: L; text: L }[],
      perksKicker: { si: "සාමාජිකත්වය", en: "Membership" },
      perksTitle: { si: "සාමාජිකත්වය ඔබට ගෙන එන දේ", en: "What membership brings" },
      perks: [
        { icon: "bell", title: { si: "කලින්ම දැනගන්න", en: "Hear first" }, text: { si: "පිංකම් සහ වැඩසටහන් ගැන කලින් දැනුම්දීම්.", en: "Early notice of events and programmes." } },
        { icon: "cap", title: { si: "ඇකඩමිය", en: "Academy" }, text: { si: "FutureGen ඇකඩමි පාඨමාලා වෙත ප්‍රවේශය.", en: "Access to FutureGen Academy courses." } },
        { icon: "users", title: { si: "ප්‍රජාව", en: "Community" }, text: { si: "ප්‍රජා කණ්ඩායම් සහ ස්වේච්ඡා අවස්ථා.", en: "Community groups and volunteering opportunities." } },
        { icon: "heart", title: { si: "පිං කටයුතු", en: "Merit-making" }, text: { si: "පූජා සහ සහන වැඩසටහන් වලට දායක වන්න.", en: "Take part in pujas and relief drives." } },
      ] as { icon: "bell" | "cap" | "users" | "heart"; title: L; text: L }[],
      faqKicker: { si: "ප්‍රශ්න", en: "Questions" },
      faqTitle: { si: "අයදුම් කිරීමට පෙර", en: "Before you apply" },
      faqs: [
        {
          q: { si: "අයදුම් කිරීමට කොපමණ කාලයක් ගතවේද?", en: "How long does it take to apply?" },
          a: { si: "පෝරමය පිරවීමට විනාඩි දෙකක් පමණ ගතවේ. නම සහ ඊමේල් ලිපිනය පමණක් අනිවාර්යයි.", en: "The form takes about two minutes. Only your name and email are required." },
        },
        {
          q: { si: "අයදුම් කළ පසු කුමක් සිදුවේද?", en: "What happens after I apply?" },
          a: { si: "අපගේ සම්බන්ධීකාරකවරයෙකු ඊමේල් හෝ දුරකථනයෙන් ඔබ හා සම්බන්ධ වී ඊළඟ පියවර පැහැදිලි කරනු ඇත.", en: "One of our coordinators will contact you by email or phone and explain the next steps." },
        },
        {
          q: { si: "ශ්‍රී ලංකාවෙන් පිටත සිට එක්විය හැකිද?", en: "Can I join from outside Sri Lanka?" },
          a: { si: "ඔව්. අපගේ ලෝක ව්‍යාප්ත වැඩසටහන් Zoom හරහා පැවැත්වෙන නිසා ඕනෑම තැනක සිට සහභාගී විය හැක.", en: "Yes. Our World Wide programmes run on Zoom, so you can take part from anywhere." },
        },
        {
          q: { si: "තවත් ප්‍රශ්න තිබේ නම්?", en: "I still have a question." },
          a: { si: "WhatsApp හරහා හෝ සම්බන්ධ වන්න පිටුව හරහා අපට පණිවිඩයක් එවන්න. අපි සතුටින් උදව් කරන්නෙමු.", en: "Message us on WhatsApp or through the contact page. We're happy to help." },
        },
      ] as { q: L; a: L }[],
      helpTitle: { si: "යමෙකු සමඟ කතා කිරීමට කැමතිද?", en: "Prefer to talk to someone?" },
      helpText: {
        si: "WhatsApp හරහා පණිවිඩයක් එවන්න හෝ අප හා සම්බන්ධ වන්න. ආරම්භ කිරීමට අපි ඔබට උදව් කරන්නෙමු.",
        en: "Message us on WhatsApp or send a note, and we'll help you get started.",
      },
      whatsapp: { si: "WhatsApp හරහා කතා කරන්න", en: "Chat on WhatsApp" },
      contact: { si: "අප හා සම්බන්ධ වන්න", en: "Contact us" },
    },
  },
  footer: {
    explore: { si: "ගවේෂණය", en: "Explore" },
    connect: { si: "සම්බන්ධ වන්න", en: "Connect" },
    rights: { si: "සියලු හිමිකම් ඇවිරිණි.", en: "All rights reserved." },
    more: { si: "තවත් පෙන්වන්න", en: "More" },
    less: { si: "අඩුවෙන් පෙන්වන්න", en: "Less" },
    top: { si: "ඉහළට යන්න", en: "Back to top" },
  },
  /** AI assistant widget (ChatWidget) and the server replies of /api/chat. */
  chat: {
    open: { si: "FutureGen සහායකයා විවෘත කරන්න", en: "Open the FutureGen assistant" },
    launcher: { si: "AI සහායකයා", en: "Ask AI" },
    title: { si: "FutureGen සහායකයා", en: "FutureGen Assistant" },
    subtitle: { si: "සිංහලෙන් හෝ ඉංග්‍රීසියෙන් අසන්න", en: "Ask in Sinhala or English" },
    online: { si: "සක්‍රීයයි · සිංහල සහ English", en: "Online · Sinhala & English" },
    greeting: { si: "ආයුබෝවන්!", en: "Ayubowan!" },
    welcome: {
      si: "මම YMBA FutureGen නිල ඩිජිටල් සහායකයා. DSMS, FutureGen ඇකඩමිය, පිංකම්, සාමාජිකත්වය හෝ පරිත්‍යාග ගැන ඕනෑම දෙයක් අසන්න.",
      en: "I'm the official YMBA FutureGen Digital Assistant. Ask me anything about DSMS, FutureGen Academy, pinkam, membership or giving.",
    },
    you: { si: "ඔබ", en: "You" },
    placeholder: { si: "ඔබේ ප්‍රශ්නය ලියන්න…", en: "Type your question…" },
    send: { si: "යවන්න", en: "Send" },
    stop: { si: "නවත්වන්න", en: "Stop" },
    close: { si: "වසන්න", en: "Close" },
    clear: { si: "සංවාදය මකන්න", en: "Clear chat" },
    copy: { si: "පිටපත් කරන්න", en: "Copy" },
    copied: { si: "පිටපත් විය", en: "Copied" },
    helpful: { si: "ප්‍රයෝජනවත්", en: "Helpful" },
    notHelpful: { si: "ප්‍රයෝජනවත් නොවේ", en: "Not helpful" },
    thanks: { si: "ස්තූතියි!", en: "Thanks for the feedback!" },
    sources: { si: "මූලාශ්‍ර", en: "Sources" },
    retry: { si: "නැවත උත්සාහ කරන්න", en: "Try again" },
    thinking: { si: "සොයමින්…", en: "Looking that up…" },
    topic: { si: "මාතෘකාව", en: "Topic" },
    suggestions: { si: "මෙය අසා බලන්න", en: "Try asking" },
    human: { si: "මිනිසෙකු සමඟ කතා කරන්න", en: "Talk to a person" },
    privacy: {
      si: "මුරපද හෝ බැංකු විස්තර වැනි පෞද්ගලික තොරතුරු මෙහි ඇතුළත් නොකරන්න. AI පිළිතුරුවල වැරදි තිබිය හැක.",
      en: "Please don't share personal details such as passwords or bank information. AI answers can contain mistakes.",
    },
    products: {
      auto: { si: "සියල්ල", en: "Everything" },
      dsms: { si: "DSMS", en: "DSMS" },
      academy: { si: "ඇකඩමිය", en: "Academy" },
      events: { si: "පිංකම්", en: "Events" },
      community: { si: "සාමාජිකත්වය", en: "Membership" },
      giving: { si: "පරිත්‍යාග", en: "Giving" },
    },
    quick: [
      { si: "YMBA FutureGen ගැන කියන්න", en: "Tell me about YMBA FutureGen" },
      { si: "ඔබ ලබා දෙන සේවා මොනවාද?", en: "What products do you offer?" },
      { si: "DSMS මඟින් කළ හැක්කේ මොනවාද?", en: "What can DSMS do?" },
      { si: "FutureGen ඇකඩමිය ආරම්භ කරන්නේ කෙසේද?", en: "How do I get started with the Academy?" },
      { si: "ඊළඟ මහා පූජාව කවදාද?", en: "When is the next Maha Puja?" },
      { si: "සාමාජිකයෙකු වන්නේ කෙසේද?", en: "How can I become a member?" },
      { si: "Merit Share වැඩසටහන කුමක්ද?", en: "What are Merit Shares?" },
    ] as L[],
    notFound: {
      si: "මේ පිළිබඳ තහවුරු කළ තොරතුරු අපගේ වත්මන් ලේඛනවල හමු නොවීය. කරුණාකර සහාය සඳහා අපගේ කණ්ඩායම අමතන්න.",
      en: "I couldn't find confirmed information about this in our current documentation. Please contact our support team for assistance.",
    },
    clarify: {
      si: "ඔබ අසන්නේ කුමන සේවාව ගැනද? පහතින් මාතෘකාවක් තෝරා නැවත අසන්න.",
      en: "Which service do you mean? Pick a topic below and ask again.",
    },
    busy: {
      si: "අපගේ AI සේවාව මේ මොහොතේ ඉතා කාර්යබහුලයි. අපගේ ලේඛනවලින් හමු වූ තොරතුරු මෙන්න:",
      en: "Our AI service is very busy right now. Here is what I found in our documentation:",
    },
    rateLimited: {
      si: "ඔබ ඉතා ඉක්මනින් ප්‍රශ්න අසයි. මොහොතකින් නැවත උත්සාහ කරන්න.",
      en: "You're sending messages too quickly. Please wait a moment and try again.",
    },
    network: { si: "සම්බන්ධතා දෝෂයකි. නැවත උත්සාහ කරන්න.", en: "Connection problem. Please try again." },
    interrupted: { si: "පිළිතුර අතරමඟ නැවතුණි.", en: "The answer was interrupted." },
    invalid: { si: "කරුණාකර ප්‍රශ්නයක් ලියන්න (අකුරු 1,000 දක්වා).", en: "Please type a question (up to 1,000 characters)." },
  },
};

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

/** Which section of the events page an event belongs to. */
export type EventProgramme = "district" | "puja";

export type EventItem = {
  slug: string;
  programme: EventProgramme;
  date: string; // ISO with Sri Lanka offset
  title: L;
  venue: L;
  summary: L;
  story: Record<Lang, string[]>;
  quote?: L;
  seed: number;
  /** Optional photo in public/ shown on the event card instead of the generated cover. */
  image?: string;
  sample?: boolean;
};

export const events: EventItem[] = [
  {
    slug: "thesaththa-gnana-ashirwada-maha-pujawa",
    programme: "puja",
    date: "2027-02-27T18:00:00+05:30",
    seed: 0,
    title: {
      si: "තෙසැත්තෑ ඥාන ආශිර්වාද මහා පූජාව",
      en: "Thesaththa Gnana Ashirwada Maha Puja",
    },
    venue: {
      si: "තිලකරත්නාරාම පුරාණ මහා විහාරය, බොරැල්ල",
      en: "Thilakarathnarama Purana Maha Viharaya, Borella",
    },
    summary: {
      si: "ගංවතුරින් සහ නායයෑම් වලින් මියගිය සැමට පිං පැමිණවීමේ සහ අවතැන් වූ අය වෙනුවෙන් සහන සැලසීමේ මහානුභාව සම්පන්න පිංකම් මාලාව.",
      en: "A great merit-transference offering for all who perished in floods and landslides, together with relief for those who were displaced.",
    },
    quote: {
      si: "මාධ්‍ය අවධානය ගිලිහෙන මොහොතේ, සැබෑ මනුෂ්‍යත්වය අවදි කරමු.!",
      en: "When media attention fades, let us awaken true humanity!",
    },
    story: {
      si: [
        "අපේම මිනිසුන් වෙනුවෙන්...! ගංවතුරින් සහ නායයෑම් වලින් මියගිය සැමට පිං පැමිණවීමටත්, අවතැන් වූ අය වෙනුවෙන් සහන සැලසීමටත් YMBA FutureGen විසින් තෙසැත්තෑ ඥාන ආශිර්වාද මහා පූජාව සහිත පිංකම් මාලාවක් සංවිධානය කරයි.",
        "පූජාව බොරැල්ල තිලකරත්නාරාම පුරාණ මහා විහාරයේදී 2027 පෙබරවාරි 27 වන දින සවස 6.00 ට පැවැත්වේ.",
        "ව්‍යසනය ඉක්මනින් අමතක වෙයි; එහෙත් එයින් පීඩාවට පත් පවුල්වල දුක අමතක නොවේ. මේ මොහොතේ ඔවුන් සමඟ සිටිමු.",
      ],
      en: [
        "For our very own people…! In memory of everyone lost to floods and landslides, and in support of those who were displaced, YMBA FutureGen presents the Thesaththa Gnana Ashirwada Maha Puja and a series of merit-making programmes.",
        "The puja takes place at Thilakarathnarama Purana Maha Viharaya, Borella, on 27 February 2027 at 6.00 pm.",
        "Headlines move on quickly, but the grief of affected families does not. Let us stand with them.",
      ],
    },
  },
  {
    slug: "community-dhamma-evening",
    programme: "district",
    date: "2026-12-12T17:00:00+05:30",
    seed: 2,
    image: "/Community Dhamma Evening.jpg",
    sample: true,
    title: { si: "ප්‍රජා දහම් සවස", en: "Community Dhamma Evening" },
    venue: { si: "ස්ථානය පසුව දැනුම් දෙනු ලැබේ", en: "Venue to be announced" },
    summary: {
      si: "දහම් සාකච්ඡාව, භාවනාව සහ තේ සංග්‍රහයක් සමඟ ප්‍රජාව එක්රැස් වන සවසක්.",
      en: "An evening of Dhamma discussion, meditation and tea as the community comes together.",
    },
    story: {
      si: ["මෙය නියැදි අන්තර්ගතයකි. සැබෑ පිංකමක විස්තර මෙහි ඇතුළත් කරන්න."],
      en: ["This is sample content. Replace it with the details of a real event."],
    },
  },
  {
    slug: "dahampasal-teachers-workshop",
    programme: "district",
    date: "2027-02-20T09:00:00+05:30",
    seed: 3,
    image: "/dahampasal teachers workshop.jpg",
    sample: true,
    title: { si: "දහම් පාසල් ගුරු වැඩමුළුව", en: "Dahampasal Teachers' Workshop" },
    venue: { si: "ස්ථානය පසුව දැනුම් දෙනු ලැබේ", en: "Venue to be announced" },
    summary: {
      si: "DSMS සහ FutureGen ඇකඩමිය ගුරුවරුන්ට හඳුන්වා දෙන ප්‍රායෝගික වැඩමුළුවක්.",
      en: "A hands-on workshop introducing DSMS and FutureGen Academy to teachers.",
    },
    story: {
      si: ["මෙය නියැදි අන්තර්ගතයකි. සැබෑ පිංකමක විස්තර මෙහි ඇතුළත් කරන්න."],
      en: ["This is sample content. Replace it with the details of a real event."],
    },
  },
];

/** The online event at /events/worldwide. Its Zoom link is `siteConfig.worldwideZoomUrl`. */
export const worldwideEvent = {
  date: "2026-12-18T19:00:00+05:30", // TODO: confirm the start time (date is 18 December)
  durationMinutes: 90, // TODO: confirm
  // Cities shown in the "time where you are" table. Times are worked out from `date`.
  zones: [
    { tz: "Asia/Colombo", city: { si: "කොළඹ", en: "Colombo" } },
    { tz: "Europe/London", city: { si: "ලන්ඩන්", en: "London" } },
    { tz: "Europe/Rome", city: { si: "රෝමය / පැරිස්", en: "Rome / Paris" } },
    { tz: "Asia/Dubai", city: { si: "ඩුබායි", en: "Dubai" } },
    { tz: "Asia/Qatar", city: { si: "දෝහා", en: "Doha" } },
    { tz: "Asia/Seoul", city: { si: "සෝල් / ටෝකියෝ", en: "Seoul / Tokyo" } },
    { tz: "Australia/Melbourne", city: { si: "මෙල්බර්න් / සිඩ්නි", en: "Melbourne / Sydney" } },
    { tz: "America/Toronto", city: { si: "ටොරොන්ටෝ / නිව් යෝර්ක්", en: "Toronto / New York" } },
  ] as { tz: string; city: L }[],
};

/* ------------------------------------------------------------------ */
/* Blog                                                              */
/* ------------------------------------------------------------------ */

export type PostCategory = "dhamma" | "education" | "community" | "technology";

export type Post = {
  slug: string;
  category: PostCategory;
  date: string;
  read: number;
  seed: number;
  title: L;
  excerpt: L;
  author: L;
  body: Record<Lang, string[]>;
};

const team: L = { si: "FutureGen කණ්ඩායම", en: "The FutureGen team" };

export const posts: Post[] = [
  {
    slug: "why-dhamma-education-needs-a-digital-home",
    category: "technology",
    date: "2026-10-12",
    read: 3,
    seed: 0,
    author: team,
    title: {
      si: "දහම් අධ්‍යාපනයට ඩිජිටල් නිවහනක් අවශ්‍ය ඇයි?",
      en: "Why Dhamma education needs a digital home",
    },
    excerpt: {
      si: "දහම් පාසල අපේ සංස්කෘතියේ මුල්ය. තාක්ෂණයට එය ආරක්ෂා කර ශක්තිමත් කළ හැකි ආකාරය.",
      en: "The Dahampasal is the root of our culture. Here is how technology can protect and strengthen it.",
    },
    body: {
      si: [
        "පරම්පරා ගණනාවක් තිස්සේ ශ්‍රී ලාංකික දරුවන් ධර්මය හඳුනාගන්නේ දහම් පාසලෙනි. පන්ති කාමරය බොහෝ වෙනස් නොවුවද, එය වටා ඇති ලෝකය වෙනස් වී ඇත.",
        "FutureGen පවතින්නේ එම පරතරය පිරවීමටය: පහසුවෙන් සොයාගත හැකි පාඩම් ද්‍රව්‍ය, ගුරුවරුන්ගේ පරිපාලන කටයුතු සැහැල්ලු කරන මෙවලම්, සහ ඉරිදා පන්තියෙන් ඔබ්බටත් සම්බන්ධව සිටින ප්‍රජාවක්.",
      ],
      en: [
        "For generations, the Dahampasal has been where Sri Lankan children first meet the Dhamma. The classroom has not changed much, but the world around it has.",
        "FutureGen exists to close that gap: lesson material that is easy to find, tools that lighten teachers' administrative work, and a community that stays connected beyond Sunday morning.",
      ],
    },
  },
  {
    slug: "learning-smarter-with-ai-study-guides",
    category: "education",
    date: "2026-09-28",
    read: 4,
    seed: 1,
    author: team,
    title: {
      si: "AI අධ්‍යයන මාර්ගෝපදේශ සමඟ දක්ෂව ඉගෙනීම",
      en: "Learning smarter with AI study guides",
    },
    excerpt: {
      si: "අපගේ ඇකඩමිය පසුගිය ප්‍රශ්න පත්‍ර සහ පෙළපොත් කුඩා කොටස් වශයෙන් අධ්‍යයන ද්‍රව්‍ය බවට පත් කරන ආකාරය.",
      en: "How the Academy turns past papers and textbooks into guided, bite-sized study material.",
    },
    body: {
      si: [
        "Google හි NotebookLM භාවිතා කරමින් ඇකඩමි කණ්ඩායම විෂය නිර්දේශ ද්‍රව්‍ය සහ පසුගිය ප්‍රශ්න පත්‍ර සාරාංශ, ප්‍රශ්න බැංකු සහ ශ්‍රව්‍ය විග්‍රහ බවට පත් කරයි.",
        "සිසුන් අතට පත්වීමට පෙර සෑම ප්‍රතිදානයක්ම සුදුසුකම්ලත් ගුරුවරුන් විසින් පරීක්ෂා කළ යුතු යැයි අපගේ අරමුණයි; වේගය නිවැරදිභාවයට හානි නොවිය යුතුය.",
      ],
      en: [
        "Using Google's NotebookLM, the Academy team turns syllabus material and past papers into summaries, question banks and audio overviews.",
        "Our aim is for every output to be checked by a qualified teacher before it reaches students, because speed should never cost accuracy.",
      ],
    },
  },
  {
    slug: "when-the-cameras-leave",
    category: "community",
    date: "2026-01-20",
    read: 3,
    seed: 2,
    author: team,
    title: {
      si: "කැමරා ඉවත් වූ පසු: ක්‍රියාත්මක වන කරුණාව",
      en: "When the cameras leave: compassion in action",
    },
    excerpt: {
      si: "සහන වැඩ අවසන් වන්නේ ප්‍රවෘත්ති නිමා වූ විට නොවේ. ගංවතුර සහ නායයෑම් වලින් පීඩාවට පත් පවුල් වෙනුවෙන් අප පෙනී සිටින්නේ ඇයි.",
      en: "Relief doesn't end when the headlines do. Why we stand with families hit by floods and landslides.",
    },
    body: {
      si: [
        "ගංවතුර සහ නායයෑම් මිනිත්තු කිහිපයකින් ජීවිත උදුරා ගනී; නමුත් යළි ගොඩනැගීමට මාස ගණනක් ගත වේ. තෙසැත්තෑ ඥාන ආශිර්වාද මහා පූජාව සහිත පිංකම් මාලාව සංවිධානය කළේ මිය ගිය අයට පින් පැමිණවීමටත්, නිවාස අහිමි වූ අයට සහන සැලසීමටත්ය.",
        "අපගේ විශ්වාසය සරලය: මාධ්‍ය අවධානය ගිලිහෙන මොහොතේ, සැබෑ මනුෂ්‍යත්වය අවදි විය යුතුය.",
      ],
      en: [
        "Floods and landslides take lives in minutes, but recovery takes months. The Thesaththa Gnana Ashirwada Maha Puja series was organised to transfer merit to those who lost their lives and to support those who lost their homes.",
        "Our belief is simple: when media attention fades, true humanity must awaken.",
      ],
    },
  },
  {
    slug: "five-minutes-of-dhamma-a-day",
    category: "dhamma",
    date: "2026-08-15",
    read: 2,
    seed: 3,
    author: team,
    title: { si: "දිනකට විනාඩි පහක දහමක්", en: "Five minutes of Dhamma a day" },
    excerpt: {
      si: "කාර්යබහුල නූතන ජීවිතයට ගැලපෙන, නොකඩවා කරගෙන යා හැකි කුඩා පුරුදු.",
      en: "Small, steady practices that fit into a busy modern life.",
    },
    body: {
      si: [
        "පුහුණුවට නිදහස් දහවලක් අවශ්‍ය නැත. වැඩට පෙර සිහියෙන් ආශ්වාස කිහිපයක්, එක් දානමය ක්‍රියාවක්, බසයේදී සජ්ඣායනා කරන ගාථාවක් — මේවා ගොඩනැගිලි කොටස්ය.",
        "මෙම ලිපි මාලාවෙන් අපගේ ප්‍රජාවේ ගුරුවරුන්ගෙන් සහ ස්වේච්ඡා සේවකයන්ගෙන් ලැබෙන සරල, ප්‍රායෝගික සිතුවිලි බෙදාගනු ලැබේ.",
      ],
      en: [
        "You don't need a free afternoon to practise. A few mindful breaths before work, one act of generosity, a verse recited on the bus: these are the building blocks.",
        "This series shares simple, practical reflections from our community's teachers and volunteers.",
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Academy courses                                                     */
/* ------------------------------------------------------------------ */

export type Course = {
  id: string;
  title: L;
  subtitle: L;
  level: "beginner" | "intermediate" | "advanced";
  kind: "pdf" | "course";
  seed: number;
};

export const courses: Course[] = [
  {
    id: "dhammacharya",
    title: { si: "බෞද්ධ ධර්මාචාර්ය විභාගය", en: "Buddhist Dhammacharya Examination" },
    subtitle: { si: "විභාග විශ්ලේෂණ සහ අධ්‍යයන මාර්ගෝපදේශ", en: "Exam analysis and study guides" },
    level: "advanced",
    kind: "course",
    seed: 0,
  },
  {
    id: "abhidhamma",
    title: { si: "අභිධර්මය", en: "Abhidhamma" },
    subtitle: { si: "ධර්මාචාර්ය ශ්‍රේණිය", en: "Dhammacharya grade" },
    level: "advanced",
    kind: "course",
    seed: 1,
  },
  {
    id: "buddha-charitaya",
    title: { si: "බුද්ධ චරිතය", en: "Life of the Buddha" },
    subtitle: { si: "පියවරෙන් පියවර අධ්‍යයනය", en: "A step-by-step study" },
    level: "beginner",
    kind: "course",
    seed: 2,
  },
  {
    id: "dahampasal-final",
    title: { si: "දහම් පාසල් අවසාන සහතික පත්‍ර විභාගය", en: "Dahampasal Final Certificate Exam" },
    subtitle: { si: "ප්‍රශ්න පත්‍ර විශ්ලේෂණය", en: "Past paper analysis" },
    level: "intermediate",
    kind: "pdf",
    seed: 3,
  },
  {
    id: "pali-language",
    title: { si: "බුද්ධ ධර්මය හා පාලි භාෂාව", en: "Buddhist teachings and Pali" },
    subtitle: { si: "මූලික සිට උසස් දක්වා", en: "From basics to fluency" },
    level: "beginner",
    kind: "pdf",
    seed: 4,
  },
];

/* ------------------------------------------------------------------ */
/* Products (hosted on Nas.com)                                        */
/* ------------------------------------------------------------------ */

export type Product = {
  id: string;
  title: L;
  description: L;
  items: number;
  sections?: number;
  cover: string;
  url: string;
};

export const products: Product[] = [
  {
    id: "ai-dhamma-guru-classroom",
    title: { si: '"AI Dhamma Guru" දහම් පාසල් පංති කාමර සහායකයා', en: '“AI Dhamma Guru” Dahampasal Classroom Assistant' },
    description: {
      si: "1–10 ශ්‍රේණි, දහම් පාසල් අවසාන සහ ධර්මාචාර්ය විභාග සඳහා විෂය නිර්දේශයට පුහුණු කළ AI සහායකයන් 16ක්. කොටස් 4ක් යටතේ ලබාගත හැක.",
      en: "16 AI assistants trained on the syllabus for Grades 1–10, the Dahampasal final and the Dhammacharya exam, organised into 4 sections.",
    },
    items: 16,
    sections: 4,
    cover: "https://d2oi1rqwb0pj00.cloudfront.net/community-images/folderItem/common/nio_1779426812385_22d26c84-2c62-453e-8c15-23929e1fb33c_GV_50.webp",
    url: "https://nas.com/ymbafuturegen-academy/digital-files/ai-dhamma-guru-1",
  },
  {
    id: "futuregen-scholarship",
    title: { si: "YMBA FutureGen ශිෂ්‍යත්ව සහායකයා", en: "YMBA FutureGen Scholarship Assistant" },
    description: {
      si: "5 ශ්‍රේණිය ශිෂ්‍යත්ව විභාගයට සූදානම් වන සිසුන් සඳහා FutureGen AI සහායකයා සහ අධ්‍යයන ද්‍රව්‍ය.",
      en: "A FutureGen AI assistant and study material for students preparing for the Grade 5 scholarship examination.",
    },
    items: 2,
    cover: "https://d2oi1rqwb0pj00.cloudfront.net/community-images/folderItem/common/nio_1781680122035_259f418a-a2ab-43ec-864c-052c37be20b0_GV_50.webp",
    url: "https://nas.com/ymbafuturegen-academy/digital-files/futuregen-",
  },
  {
    id: "teacher-certificate-exam",
    title: { si: '"AI Dhamma Guru" දහම් පාසල් ගුරු සහතික පත්‍ර විභාග සහායකයා', en: "“AI Dhamma Guru” Dahampasal Teacher Certificate Exam Assistant" },
    description: {
      si: "දහම් පාසල් ගුරු සහතික පත්‍ර විභාගයට සූදානම් වන ගුරුවරුන් සඳහා AI සහායකයා සහ ප්‍රශ්න පත්‍ර විශ්ලේෂණ.",
      en: "An AI assistant and paper analysis for teachers preparing for the Dahampasal teacher certificate examination.",
    },
    items: 2,
    cover: "https://d2oi1rqwb0pj00.cloudfront.net/community-images/folderItem/common/nio_1781682000493_ade2c6ab-abf1-4ad2-bc8b-be24719f2e28_GV_50.webp",
    url: "https://nas.com/ymbafuturegen-academy/digital-files/ai-dhamma-guru-",
  },
  {
    id: "adult-dahampasal",
    title: { si: '"AI Dhamma Guru" වැඩිහිටි දහම් පාසල', en: "“AI Dhamma Guru” Adult Dahampasal" },
    description: {
      si: "වැඩිහිටි දහම් පාසල් සිසුන් සඳහා විෂය නිර්දේශයට පුහුණු කළ AI සහායකයා.",
      en: "An AI assistant trained on the syllabus for adult Dahampasal students.",
    },
    items: 1,
    cover: "https://d2oi1rqwb0pj00.cloudfront.net/community-images/folderItem/common/nio_1783131954956_f89508dd-b4b3-4490-95ea-5587d5cd0d03_GV_50.webp",
    url: "https://nas.com/ymbafuturegen-academy/digital-files/ai-dhamma-guru--1",
  },
];

/* ------------------------------------------------------------------ */
/* Leadership (placeholders: replace names and add photos in /public)  */
/* ------------------------------------------------------------------ */

export const leaders: { name: L; role: L; image: string }[] = [
  { name: { si: "මහේන්ද්‍ර ජයසේකර මහතා", en: "Mr Mahendra Jayasekara" }, role: { si: "සභාපති — YMBA", en: "President — YMBA" }, image: "/mahendra.avif" },
  { name: { si: "සුනිල් එස්. සිරිසේන මහතා", en: "Mr. Sunil S. Sirisena" }, role: { si: "උප සභාපති — YMBA", en: "Vice President — YMBA" }, image: "/sunil.avif" },
  { name: { si: "ප්‍රසන්ත අබේකෝන් මහතා", en: "Mr Prashantha Abekoon" }, role: { si: "මහ ලේකම් — YMBA", en: "Secretary General — YMBA" }, image: "/prashantha.jpg" },
  { name: { si: "රන්ජන් ද සිල්වා මහතා", en: "Mr. Ranjan de Silva" }, role: { si: "ගරු භාණ්ඩාගාරික — YMBA", en: "Hon. Treasurer — YMBA" }, image: "/ranjan de silva.avif" },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
