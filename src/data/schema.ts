import { DOCTOR_CONTACTS, LOCALE_PATHS, PUBLICATIONS, type Locale } from './profile';
import { SITE_CONTENT } from './translations';

export function buildJsonLdGraph(locale: Locale, siteUrl: string) {
  const base = siteUrl.replace(/\/$/, '');
  const pageUrl = `${base}${LOCALE_PATHS[locale]}`;
  const content = SITE_CONTENT[locale];

  const physicianId = `${base}/#physician`;
  const clinicId = `${base}/#clinic`;
  const websiteId = `${base}/#website`;

  const sameAs = [
    DOCTOR_CONTACTS.googleProfileUrl,
    DOCTOR_CONTACTS.telegramUrl,
    DOCTOR_CONTACTS.instagramUrl,
    DOCTOR_CONTACTS.facebookUrl,
    DOCTOR_CONTACTS.youtubeUrl,
    DOCTOR_CONTACTS.whatsappDirectUrl,
    'https://doi.org/10.5281/zenodo.20598806',
    'https://explore.openaire.eu/search/result?pid=10.5281%2Fzenodo.20598806',
  ];

  const scholarlyArticles = PUBLICATIONS.map((pub) => ({
    '@type': 'ScholarlyArticle',
    '@id': `${base}/#publication-${pub.id}`,
    headline: pub.title,
    name: pub.title,
    datePublished: pub.publishedDate,
    inLanguage: 'en',
    url: pub.articleUrl,
    sameAs: [pub.doiUrl, pub.openAireUrl].filter(Boolean),
    identifier: pub.doi ? `https://doi.org/${pub.doi}` : pub.articleUrl,
    isPartOf: {
      '@type': 'Periodical',
      name: pub.journal,
      ...(pub.issn ? { issn: pub.issn } : {}),
    },
    pagination: pub.pages,
    keywords: pub.keywords.join(', '),
    abstract: pub.abstract,
    author: pub.authors.map((name, idx) =>
      idx === 0
        ? { '@id': physicianId }
        : {
            '@type': 'Person',
            name,
            affiliation: {
              '@type': 'EducationalOrganization',
              name: DOCTOR_CONTACTS.university,
            },
          }
    ),
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${base}/`,
        name: 'Dr. Jasurbek — Psixiatr Jasurbek Jumanazar o‘g‘li',
        inLanguage: ['uz', 'ru', 'en'],
        publisher: { '@id': physicianId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: content.meta.title,
        description: content.meta.description,
        inLanguage: content.htmlLang,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': physicianId },
        dateModified: '2026-12-26',
      },
      {
        '@type': ['Physician', 'Person'],
        '@id': physicianId,
        name: 'Dr. Jasurbek Jumanazar o‘g‘li',
        alternateName: [
          'Psixiatr Jasurbek Jumanazar o‘g‘li',
          'Egamberdiyev Jasur Jumanazar ugli',
          'Психиатр Жасурбек Жуманазар угли',
          '@psixiatr_jasurbek',
        ],
        url: pageUrl,
        image: `${base}/og-dr-jasurbek.jpg`,
        telephone: DOCTOR_CONTACTS.phoneRaw,
        email: DOCTOR_CONTACTS.email,
        birthDate: '1992-08-08',
        jobTitle: 'Psychiatrist & Assistant Lecturer in Pharmacology',
        medicalSpecialty: 'https://schema.org/Psychiatric',
        description: content.meta.description,
        knowsLanguage: ['uz', 'ru', 'en'],
        knowsAbout: [
          'Psychiatry',
          'Neurosis',
          'Insomnia',
          'Depression',
          'Anxiety Disorders',
          'Panic Attacks',
          'Obsessive-Compulsive Disorder',
          'Clinical Pharmacology',
          'Hemostasis Pharmacology',
        ],
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Andijan State Medical Institute',
            description: 'General Medicine (2013–2019) and Master’s in Pharmacology (2019–2021)',
          },
          {
            '@type': 'EducationalOrganization',
            name: 'Baliqchi Medical College',
            description: 'Laboratory Diagnostics (Graduated with Honors)',
          },
        ],
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: 'Andijan State Medical Institute — Department of Pharmacology, Clinical Pharmacology, and Medical Biotechnology',
        },
        worksFor: { '@id': clinicId },
        sameAs,
      },
      {
        '@type': 'MedicalClinic',
        '@id': clinicId,
        name: 'Shox MED Private Clinic',
        medicalSpecialty: 'https://schema.org/Psychiatric',
        telephone: DOCTOR_CONTACTS.phoneRaw,
        email: DOCTOR_CONTACTS.email,
        url: DOCTOR_CONTACTS.googleProfileUrl,
        areaServed: {
          '@type': 'Country',
          name: 'Uzbekistan',
        },
        availableService: content.specialties.items.map((item) => ({
          '@type': 'MedicalTherapy',
          name: item.name,
          description: item.summary,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: content.htmlLang,
        mainEntity: content.faq.items.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Dr. Jasurbek',
            item: `${base}/`,
          },
          ...(locale !== 'uz'
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: locale.toUpperCase(),
                  item: pageUrl,
                },
              ]
            : []),
        ],
      },
      ...scholarlyArticles,
    ],
  };
}
