export type Locale = 'uz' | 'ru' | 'en';

export interface SocialLink {
  id: 'telegram' | 'instagram' | 'youtube' | 'facebook' | 'whatsapp' | 'google';
  label: string;
  handle: string;
  href: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  affiliation: string;
  journal: string;
  journalShort: string;
  publishedDate: string;
  volumeIssue: string;
  pages: string;
  issn?: string;
  doi?: string;
  doiUrl?: string;
  openAireUrl?: string;
  articleUrl: string;
  certificatePdf: string;
  keywords: string[];
  abstract: string;
  keyFinding: Record<Locale, string>;
  citationApa: string;
}

export const DOCTOR_CONTACTS = {
  email: 'Psixiatrjasurbek@gmail.com',
  phoneRaw: '+998979920808',
  phoneDisplay: '+998 97 992 08 08',
  whatsappDirectUrl: 'https://wa.me/qr/WTMNJNIPJUG7F1',
  whatsappChatBase: 'https://wa.me/998979920808',
  telegramUrl: 'https://t.me/psixiatr_jasurbek',
  instagramUrl: 'https://instagram.com/psixiatr_jasurbek',
  facebookUrl: 'https://facebook.com/share/1F2ed3Kvsi',
  youtubeUrl: 'https://www.youtube.com/@psixiatr_jasurbek',
  googleProfileUrl: 'https://share.google/YXqWSoizA8i3jBOJq',
  handle: '@psixiatr_jasurbek',
  clinicName: 'Shox MED',
  academicName: 'Egamberdiyev Jasur Jumanazar ugli',
  publicName: 'Jasurbek Jumanazar o‘g‘li',
  university: 'Andijan State Medical Institute',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@psixiatr_jasurbek',
    href: DOCTOR_CONTACTS.telegramUrl,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@psixiatr_jasurbek',
    href: DOCTOR_CONTACTS.instagramUrl,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@psixiatr_jasurbek',
    href: DOCTOR_CONTACTS.youtubeUrl,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+998 97 992 08 08',
    href: DOCTOR_CONTACTS.whatsappDirectUrl,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Psixiatr Jasurbek',
    href: DOCTOR_CONTACTS.facebookUrl,
  },
  {
    id: 'google',
    label: 'Google',
    handle: 'Shox MED · Dr. Jasurbek',
    href: DOCTOR_CONTACTS.googleProfileUrl,
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'emjnrc-2026',
    title: 'Antithrombotic Potential and Hemostatic Impact of Mumiyo (Shilajit) on the Coagulation Cascade',
    authors: ['Egamberdiyev Jasur Jumanazar ugli', 'Mamadaliyev Sherzod Iminjon ugli'],
    affiliation:
      'Andijan State Medical Institute, Department of Pharmacology, Clinical Pharmacology, and Medical Biotechnology',
    journal: 'Egyptian Medical Journal of the National Research Center',
    journalShort: 'EMJNRC',
    publishedDate: '2026-06-08',
    volumeIssue: 'June Issue, 2026',
    pages: 'pp. 301–304',
    issn: '2090-5386',
    doi: '10.5281/zenodo.20598806',
    doiUrl: 'https://doi.org/10.5281/zenodo.20598806',
    openAireUrl: 'https://explore.openaire.eu/search/result?pid=10.5281%2Fzenodo.20598806',
    articleUrl: 'http://www.mjnrc.com/index.php/emjn/article/view/177/version/177',
    certificatePdf: '/certificates/emjnrc-2026-coagulation-cascade.pdf',
    keywords: ['Blood Coagulation', 'Anticoagulant Dynamics', 'Factor II', 'Factor V', 'Thrombin Time', 'Hemostasis'],
    abstract:
      'This study investigated how long-term administration of Mumiyo (Shilajit) at a dose of 100 mg/kg affects blood clotting in a canine model over a six-day timeline (baseline, Day 3, Day 5, Day 6). Administration significantly prolonged whole blood clotting time (193±68 s to 475±26 s by Day 5, p < 0.01), heparin time (112±36 s to 344±38 s, p < 0.01), and thrombin time, paired with a compensatory late rise in Factor II, Factor V, and fibrinogen, demonstrating a dual-phase modulation of hemostasis.',
    keyFinding: {
      uz: '100 mg/kg dozada mumiyo uzoq qo‘llanilganda qon ivish vaqti va trombin vaqtining statistik ahamiyatli uzayishi hamda II va V faktorlarning kompensator dinamikasi aniqlandi.',
      ru: 'Установлено статистически значимое удлинение времени свёртывания крови и тромбинового времени при курсовом применении мумиё (100 мг/кг) с компенсаторной динамикой факторов II и V.',
      en: 'Demonstrated statistically significant prolongation of clotting, heparin, and thrombin times under chronic Mumiyo administration (100 mg/kg) alongside compensatory Factor II and V regulation.',
    },
    citationApa:
      'Egamberdiyev, J. J. u., & Mamadaliyev, S. I. u. (2026). Antithrombotic potential and hemostatic impact of Mumiyo (Shilajit) on the coagulation cascade. Egyptian Medical Journal of the National Research Center, June Issue, 301–304. https://doi.org/10.5281/zenodo.20598806',
  },
  {
    id: 'eijmr-2026',
    title: 'Modulatory Effects of Chronic Mumiyo Administration on Hemostatic Profiles: An In Vivo Canine Study',
    authors: ['Egamberdiyev Jasur Jumanazar ugli'],
    affiliation:
      'Andijan State Medical Institute, Department of Pharmacology, Clinical Pharmacology, and Medical Biotechnology',
    journal: 'Ethiopian International Journal of Multidisciplinary Research',
    journalShort: 'EIJMR',
    publishedDate: '2026-04-09',
    volumeIssue: 'Vol. 13, Issue 4',
    pages: 'pp. 598–602',
    articleUrl: 'https://www.eijmr.org/index.php/eijmr/article/view/6011',
    certificatePdf: '/certificates/eijmr-2026-hemostatic-profiles.pdf',
    keywords: ['Mumiyo', 'Fulvic Acid', 'Humic Substances', 'Anticoagulant Activity', 'Thrombin Time', 'Chronic Study'],
    abstract:
      'Evaluated the hemostatic impact of chronic Mumiyo (Shilajit) administration at 100 mg/kg in five healthy adult dogs across days 0, 3, 5, and 6. Findings documented sustained attenuation of procoagulant activity, prolonged recalcification, thrombin, and heparin times, and increased plasma heparin sensitivity, indicating a systemic shift toward a hypocoagulable equilibrium requiring careful clinical monitoring.',
    keyFinding: {
      uz: 'In vivo surunkali tajribada mumiyoning geparinga plazma sezgirligini oshirishi va tizimli gipokoagulyatsion siljish hosil qilishi ko‘rsatildi.',
      ru: 'В хроническом исследовании in vivo показано усиление чувствительности плазмы к гепарину и системный сдвиг гемостаза в сторону гипокоагуляции.',
      en: 'Documented progressive elevation in plasma heparin sensitivity and systemic hypocoagulable shift across a 6-day in vivo coagulation profile.',
    },
    citationApa:
      'Egamberdiyev, J. J. u. (2026). Modulatory effects of chronic Mumiyo administration on hemostatic profiles: An in vivo canine study. Ethiopian International Journal of Multidisciplinary Research, 13(4), 598–602. https://www.eijmr.org/index.php/eijmr/article/view/6011',
  },
  {
    id: 'jmsi-2026',
    title: 'Influence of Mumiyo on Hemostasis During Indomethacin-Induced Prostaglandin Suppression',
    authors: ['Egamberdiyev Jasur Jumanazar ugli'],
    affiliation:
      'Andijan State Medical Institute, Department of Pharmacology, Clinical Pharmacology, and Medical Biotechnology',
    journal: 'Journal of Multidisciplinary Sciences and Innovations',
    journalShort: 'JMSI',
    publishedDate: '2026-04-09',
    volumeIssue: 'Vol. 5, No. 4',
    pages: 'pp. 671–675',
    articleUrl: 'https://ijmri.de/index.php/jmsi/article/view/7075',
    certificatePdf: '/certificates/jmsi-2026-indomethacin-hemostasis.pdf',
    keywords: ['Mumiyo', 'Indomethacin', 'Prostaglandins', 'Thromboelastography', 'Blood Coagulation', 'Hemostasis'],
    abstract:
      'Assessed the effect of intravenous Mumiyo extract (50 mg/kg) on blood coagulation via thromboelastography following indomethacin-induced (5 mg/kg) suppression of prostaglandin synthesis. Mumiyo attenuated transient indomethacin-induced procoagulant shifts and nudged thromboelastographic indices toward normalization, indicating a regulatory mechanism partially independent of prostaglandin pathways.',
    keyFinding: {
      uz: 'Indometatsin bilan prostaglandin sintezi bloklanganda ham mumiyo tromboelastografiya ko‘rsatkichlarini me’yorlashtiruvchi ta’sir ko‘rsatishi aniqlandi.',
      ru: 'Методом тромбоэластографии показано, что мумиё нормализует сдвиги свёртываемости даже на фоне индометациновой блокады синтеза простагландинов.',
      en: 'Thromboelastography revealed that Mumiyo moderates indomethacin-induced procoagulant shifts via pathways partially independent of prostaglandin synthesis.',
    },
    citationApa:
      'Egamberdiyev, J. J. u. (2026). Influence of Mumiyo on hemostasis during indomethacin-induced prostaglandin suppression. Journal of Multidisciplinary Sciences and Innovations, 5(4), 671–675. https://ijmri.de/index.php/jmsi/article/view/7075',
  },
];

export const LOCALE_PATHS: Record<Locale, string> = {
  uz: '/',
  ru: '/ru/',
  en: '/en/',
};

export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return base ? `${base}/` : '/';
  return `${base}${clean}`;
}
