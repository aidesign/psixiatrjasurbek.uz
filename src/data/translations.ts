import type { Locale } from './profile';

export interface ConditionItem {
  id: string;
  name: string;
  shortLabel: string;
  summary: string;
  signs: string[];
  approach: string;
  whenToSeek: string;
}

export interface TimelineEntry {
  period: string;
  location: string;
  title: string;
  description: string;
  quote?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  lang: Locale;
  htmlLang: string;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  skipToContent: string;
  nav: {
    about: string;
    specialties: string;
    philosophy: string;
    research: string;
    faq: string;
    contact: string;
    bookCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    facts: { label: string; value: string }[];
  };
  specialties: {
    heading: string;
    intro: string;
    signsLabel: string;
    approachLabel: string;
    whenLabel: string;
    ctaPrefix: string;
    items: ConditionItem[];
  };
  sanctuary: {
    heading: string;
    quote: string;
    body: string;
    pillars: { title: string; detail: string }[];
    canvasTitle: string;
    canvasHint: string;
    pauseLabel: string;
    resumeLabel: string;
    modes: { id: 'calm' | 'focus' | 'rest'; label: string; rhythm: string }[];
  };
  biography: {
    heading: string;
    intro: string;
    closingQuote: string;
    closingAttribution: string;
    entries: TimelineEntry[];
  };
  research: {
    heading: string;
    intro: string;
    affiliationNote: string;
    expandAbstract: string;
    collapseAbstract: string;
    copyCitation: string;
    copiedLabel: string;
    viewJournal: string;
    viewZenodo: string;
    viewOpenAire: string;
    viewCertificate: string;
    downloadCertificate: string;
    closeDialog: string;
    certificateTitle: string;
    abstractLabel: string;
    findingLabel: string;
  };
  community: {
    heading: string;
    lead: string;
    audienceFact: string;
    missionNote: string;
    openChannel: string;
    googleCta: string;
  };
  faq: {
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  consultation: {
    heading: string;
    intro: string;
    clinicLabel: string;
    clinicDetail: string;
    phoneLabel: string;
    emailLabel: string;
    directChannelsLabel: string;
    confidentialityTitle: string;
    confidentialityBody: string;
    formTitle: string;
    topicLabel: string;
    otherTopic: string;
    channelLabel: string;
    channels: { id: 'telegram' | 'whatsapp' | 'email'; label: string }[];
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    phoneHint: string;
    noteLabel: string;
    notePlaceholder: string;
    submitLabel: string;
    privacyNote: string;
    validationName: string;
    validationPhone: string;
    readyBanner: string;
    openDirectPrefix: string;
    callInstead: string;
  };
  footer: {
    roleLine: string;
    emergencyNotice: string;
    llmsLabel: string;
    rights: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  uz: {
    lang: 'uz',
    htmlLang: 'uz',
    ogLocale: 'uz_UZ',
    meta: {
      title: 'Psixiatr Jasurbek Jumanazar o‘g‘li — Shox MED klinikasi | Nevroz, depressiya, uyqusizlik va OKB davolash',
      description:
        'Psixiatr Jasurbek Jumanazar o‘g‘li (Egamberdiyev Jasur) — Shox MED xususiy klinikasi psixiatri, Andijon davlat tibbiyot instituti farmakologiya kafedrasi assistenti. Nevroz, depressiya, uyqusizlik, vahima xurujlari va OKB bo‘yicha ilmiy asoslangan qabul.',
      keywords:
        'psixiatr, Psixiatr Jasurbek, Jasurbek Jumanazar o‘g‘li, Shox MED psixiatr, nevroz davolash, depressiya, uyqusizlik, vahima xurujlari, OKB, OKR, Andijon psixiatr, farmakologiya',
    },
    skipToContent: 'Asosiy kontentga o‘tish',
    nav: {
      about: 'Hayot yo‘li',
      specialties: 'Yo‘nalishlar',
      philosophy: 'Yondashuv',
      research: 'Ilmiy maqolalar',
      faq: 'Savollar',
      contact: 'Qabul',
      bookCta: 'Qabulga yozilish',
      openMenu: 'Menyuni ochish',
      closeMenu: 'Menyuni yopish',
    },
    hero: {
      headline: 'Ko‘zga ko‘rinmaydigan dardlar uchun ilmiy asoslangan psixiatriya.',
      lead: 'Men — psixiatr Jasurbek Jumanazar o‘g‘li. Shox MED xususiy klinikasida nevroz, uyqusizlik, depressiya, vahima xurujlari va obsesiv-kompulsiv buzilishlar bo‘yicha individual, maxfiy va dalillarga asoslangan tibbiy yordam ko‘rsataman.',
      primaryCta: 'Qabulga yozilish',
      secondaryCta: '+998 97 992 08 08',
      portraitAlt: 'Psixiatr Jasurbek Jumanazar o‘g‘li oq xalatda Shox MED klinikasidagi qabul xonasida',
      facts: [
        { label: 'Klinik qabul', value: 'Shox MED xususiy klinikasi' },
        { label: 'Ilmiy faoliyat', value: 'ADTI Farmakologiya kafedrasi' },
        { label: 'Auditoriya', value: '50 000+ obunachi' },
        { label: 'Tajriba asosi', value: 'Reanimatsiya · 103 · Psixiatriya' },
      ],
    },
    specialties: {
      heading: 'Qaysi holatlar bilan murojaat qilinadi',
      intro:
        'Tashqaridan sog‘lom ko‘rinadigan inson ham ichida og‘ir ruhiy kechinmalarni boshdan kechirishi mumkin. Har bir holat avvalo aniq klinik suhbat, differensial baholash va farmakologiya bilimi asosida tahlil qilinadi.',
      signsLabel: 'Ko‘p uchraydigan belgilar',
      approachLabel: 'Klinik yondashuv',
      whenLabel: 'Qachon shifokorga murojaat qilish kerak',
      ctaPrefix: 'Ushbu holat bo‘yicha yozilish',
      items: [
        {
          id: 'nevroz',
          name: 'Nevroz va asab tizimi charchoqligi',
          shortLabel: 'Nevroz',
          summary:
            'Uzoq davom etgan ichki zo‘riqish natijasida asab tizimining funksional holsizlanishi, tez ta’sirchanlik va tanadagi tushunarsiz bezovtaliklar.',
          signs: [
            'Doimiy charchoq, quvvatsizlik va bosh og‘riqlari',
            'Arzimagan sabablarga ham tez asabiylashish yoki yig‘loqilik',
            'Yurak urishi tezlashishi, havo yetishmaslik hissi, bo‘g‘izda tugun sezilishi',
            'Diqqatni jamlay olmaslik va xotira susayishi hissi',
          ],
          approach:
            'Somatik tekshiruvlar natijasi toza chiqsa-da, bezovtalik yo‘qolmayotgan holatlarda asab tizimining tiklanish mexanizmini individual baholab, ortiqcha dorilarsiz aniq reja tuziladi.',
          whenToSeek:
            'Agar holsizlik, ichki taranglik va tanadagi noqulayliklar 2–3 haftadan ortiq davom etib, ish va oilaviy hayotga xalaqit bersa.',
        },
        {
          id: 'uyqusizlik',
          name: 'Uyqusizlik va uyqu buzilishlari',
          shortLabel: 'Uyqusizlik',
          summary:
            'Kechasi uxlab qolish qiyinligi, yarim tunda uyg‘onib ketish yoki ertalab mutlaqo dam olmagandek uyg‘onish holatlari.',
          signs: [
            'Yotoqqa yotgach 30–60 daqiqadan ortiq uxlay olmaslik',
            'Tunda tez-tez uyg‘onish va qaytib uxlab qolishda qiynalish',
            'Tushkun yoki bezovta fikrlarning aynan tunda kuchayishi',
            'Kunduzi uyquchanlik, lanjlik va bosh aylanishi',
          ],
          approach:
            'Uyqusizlikning asl sababi — xavotir, depressiya, stress yoki uyqu gigiyenasi buzilishini ajratib olib, qaramlik chaqirmaydigan, ilmiy asoslangan tartib va kerak bo‘lsa ehtiyotkor farmakoterapiya tanlanadi.',
          whenToSeek:
            'Agar uyqu muammosi haftasiga kamida uch kecha takrorlanib, kunduzgi holatingizni pasaytirayotgan bo‘lsa.',
        },
        {
          id: 'depressiya',
          name: 'Depressiya va ruhiy tushkunlik',
          shortLabel: 'Depressiya',
          summary:
            'Vaqtinchalik kayfiyat tushishi emas, balki hayotga qiziqish, energiya va umid hissini so‘ndiruvchi haqiqiy tibbiy holat.',
          signs: [
            'Avval zavq bergan mashg‘ulotlardan qoniqish olmaslik (angedoniya)',
            'Ikki haftadan ortiq davom etuvchi ichki bo‘shliq va tushkunlik',
            'Ishtaha, uyqu va kunlik quvvatning keskin o‘zgarishi',
            'O‘zini ayblash, kelajakka ishonchsizlik va qaror qabul qilishda qiynalish',
          ],
          approach:
            'Depressiyaning darajasi va biologik omillari aniqlanib, zamonaviy klinik protokollar asosida xavfsiz davolash va bosqichma-bosqich kuzatuv olib boriladi.',
          whenToSeek:
            'Agar tushkunlik ikki haftadan uzoq cho‘zilsa yoki oddiy kundalik vazifalarni bajarish ham og‘ir yukka aylansa — kutmasdan murojaat qiling.',
        },
        {
          id: 'xavotir',
          name: 'Doimiy xavotir va qo‘rquv holatlari',
          shortLabel: 'Xavotir va qo‘rquv',
          summary:
            'Hali sodir bo‘lmagan voqealar haqida to‘xtovsiz tashvishlanish, ichki titroq va xavfsizlik hissining yo‘qolishi.',
          signs: [
            'Kundalik hayotda go‘yo yomon narsa bo‘ladigandek doimiy bezovtalik',
            'Mushaklarda doimiy taranglik, bo‘yin va yelka qotishi',
            'Sog‘liq, yaqinlar yoki kelajak haqida nazorat qilib bo‘lmaydigan o‘ylar',
            'Ma’lum joylar, transport yoki olomondan qochish odati',
          ],
          approach:
            'Xavotirning kognitiv va vegetativ zanjirini tushuntirib berish bilan birga, asab tizimining haddan tashqari qo‘zg‘aluvchanligini yumshatuvchi ilmiy chora-tadbirlar qo‘llaniladi.',
          whenToSeek:
            'Agar xavotir fikrlari dam olishga qo‘ymasa va kunlik qarorlaringizni qo‘rquv boshqara boshlasa.',
        },
        {
          id: 'vahima',
          name: 'Vahima xurujlari (Panik ataka)',
          shortLabel: 'Vahima xurujlari',
          summary:
            'Kutilmaganda boshlanadigan kuchli qo‘rquv to‘lqini, yurak dukillashi, havo yetishmasligi va hushdan ketish yoki o‘lim qo‘rquvi.',
          signs: [
            'To‘satdan yurak qattiq urishi, ko‘krakda siqilish va terlash',
            'Nafas yetishmayotgandek his, bosh aylanishi va oyoq-qo‘l uvishishi',
            '«Hozir o‘lib qolaman» yoki «aqldan ozaman» degan keskin qo‘rquv',
            'Keyingi xuruj yana takrorlanishidan doimiy xavfsirash',
          ],
          approach:
            '103 tez yordam va reanimatsiyadagi ko‘p yillik amaliyotim tufayli kardiologik va vegetativ holatlarni aniq farqlayman; bemorga xuruj mexanizmini sodda tushuntirib, xurujlarni to‘xtatuvchi davolash rejasini beraman.',
          whenToSeek:
            'Agar yurak va umumiy tekshiruvlar me’yorda chiqsa-da, vahima xurujlari qayta-qayta takrorlanib, uydan chiqishga qo‘rquv uyg‘otsa.',
        },
        {
          id: 'okb',
          name: 'Obsesiv-kompulsiv buzilish (OKB / OKR)',
          shortLabel: 'OKB / OKR',
          summary:
            'Inson irodasiga qarshi ravishda qayta-qayta keladigan bezovta fikrlar (obsesiyalar) va ularni bosish uchun bajariladigan takroriy amallar (kompulsiyalar).',
          signs: [
            'Kirlanish, zarar yetkazish yoki diniy/axloqiy mavzulardagi majburiy fikrlar',
            'Eshik qulfi, gaz, qo‘l yuvish yoki sonlarni qayta-qayta tekshirish',
            'Fikrlar mantiqsizligini tushunib tursa ham to‘xtata olmaslik',
            'Bu holatdan uyalib, yillar davomida hech kimga ayta olmaslik',
          ],
          approach:
            'OKB iroda kuchsizligi emas, balki aniq davolanadigan neyrobiologik holatdir. Maxfiy muhitda bemorni ayblamasdan, zamonaviy protokollar bo‘yicha barqaror yengillikka olib chiqiladi.',
          whenToSeek:
            'Agar takroriy fikrlar yoki tekshirish odatlari kuniga bir soatdan ortiq vaqtingizni va ruhiy quvvatingizni olayotgan bo‘lsa.',
        },
        {
          id: 'stress',
          name: 'Surunkali stress va hissiy kuyish',
          shortLabel: 'Surunkali stress',
          summary:
            'Uzoq muddatli ish, oilaviy yoki hayotiy bosim ostida organizm va psixikaning himoya zaxiralari tugab qolishi.',
          signs: [
            'Dam olish kunlaridan keyin ham tiklanmaydigan chuqur charchoq',
            'Yaqinlar va hamkasblarga nisbatan sovuqlik yoki sabrsizlik',
            'Qon bosimi o‘ynashi, oshqozon-ichak va uyqudagi stress belgilari',
            'Ish samaradorligi tushishi va ichki bo‘shliq hissi',
          ],
          approach:
            'Stress chuqur depressiya yoki nevrozga aylanib ketishidan oldin organizmning yuklamasini baholab, uyqu, kundalik tartib va zarur hollarda yumshoq tibbiy qo‘llab-quvvatlash belgilanadi.',
          whenToSeek:
            'Agar stress holati oylar davomida yengillashmay, salomatligingiz va munosabatlaringizga ta’sir qila boshlagan bo‘lsa.',
        },
      ],
    },
    sanctuary: {
      heading: 'Klinik suhbat, farmakologiya aniqligi va insoniy hurmat',
      quote:
        '«Insonning barcha dardlari ham ko‘zga ko‘rinavermaydi. Men ana shu ko‘rinmas dardlarni tushunish, aniqlash va davolashga yordam berish yo‘lini tanladim.»',
      body: 'Tibbiyotni faqat kitoblardan emas — reanimatsiya, 103 tez tibbiy yordam amaliyoti va farmakologiya kafedrasidagi ilmiy-pedagogik faoliyat orqali o‘rgandim. Shuning uchun psixiatriya qabulida har bir bemorni yaxlit organizm sifatida ko‘raman: hech qanday shoshma-shosharliksiz, ayblovsiz va keraksiz dorilarsiz.',
      pillars: [
        {
          title: 'Individual differensial baholash',
          detail: 'Bir xil belgi ortida turlicha sabablar yotishi mumkin. Har bir qabul bemorning tarixi, uyqusi, somatik holati va hayotiy omillarini chuqur tahlil qilishdan boshlanadi.',
        },
        {
          title: 'Farmakologiya bo‘yicha magistratura bilimi',
          detail: 'Dori-darmon faqat haqiqiy tibbiy ko‘rsatma bo‘lganda, o‘zaro ta’siri va xavfsiz dozasi aniq hisoblanib tayinlanadi — asossiz polipragmaziyasiz.',
        },
        {
          title: 'To‘liq shifokorlik siri va tushunarli reja',
          detail: 'Bemor o‘z holati nima ekanini, davolanish qanday bosqichda borishini va nima kutish kerakligini sodda, ochiq tilda tushunadi.',
        },
      ],
      canvasTitle: 'Asab tizimi muvozanati — interaktiv vizual ritm',
      canvasHint: 'Holatni tanlang yoki harakatni to‘xtating',
      pauseLabel: 'Harakatni to‘xtatish',
      resumeLabel: 'Harakatni davom ettirish',
      modes: [
        { id: 'calm', label: 'Sokinlik', rhythm: 'Sekin muvozanat ritmi' },
        { id: 'focus', label: 'Aniqlik', rhythm: 'Barqaror diqqat ritmi' },
        { id: 'rest', label: 'Uyqu oldi', rhythm: 'Chuqur bo‘shashish ritmi' },
      ],
    },
    biography: {
      heading: 'Mening hayot yo‘lim',
      intro:
        'Har bir insonning hayotida uni o‘zgartirib yuboradigan sinovlar bo‘ladi. Men ham hamma narsaga birdaniga erishmaganman — ammo shifokor bo‘lish orzumdan hech qachon voz kechmaganman.',
      closingQuote:
        'Birinchi urinishda muvaffaqiyatga erishmaslik — mag‘lubiyat degani emas. Muhimi, orzudan voz kechmaslik.',
      closingAttribution: 'Psixiatr Jasurbek Jumanazar o‘g‘li',
      entries: [
        {
          period: '1992 · Baliqchi, Andijon',
          location: 'Bolalik va ilk ta’lim',
          title: 'Andijon viloyati Baliqchi tumanida boshlangan orzu',
          description:
            '1992-yil 8-avgustda Baliqchi tumanida tug‘ilganman. Maxsus maktab-internatda tahsil olib, so‘ng Baliqchi tibbiyot kollejining laboratoriya diagnostikasi yo‘nalishini a’lo baholarga tamomladim. O‘sha paytdagi eng katta orzum shifokor bo‘lish edi.',
        },
        {
          period: 'Sinov va harbiy xizmat',
          location: 'Sochi → Chirchiq → Farg‘ona',
          title: 'Birinchi katta sinov, intizom va qaytish',
          description:
            'Tibbiyot oliygohiga birinchi urinishda kira olmaganim men uchun og‘ir kechdi. Uch oy Sochida bo‘lib, ichimdagi shifokorlik orzusi tinch qo‘ymagach yurtga qaytdim. Chirchiq oliy tank qo‘mondonlik-muhandislik bilim yurtida bir yillik harbiy xizmatni o‘tab, oliy ta’limga imtiyoz qo‘lga kiritdim va Farg‘onada qattiq tayyorlandim.',
        },
        {
          period: '2013 — 2021',
          location: 'Andijon davlat tibbiyot instituti',
          title: 'Davolash fakulteti va Farmakologiya magistraturasi',
          description:
            '2013-yilda Andijon davlat tibbiyot institutining Davolash fakultetiga o‘qishga kirib, 2019-yilda bakalavr bosqichini tamomladim. 2019–2021-yillarda farmakologiya yo‘nalishida magistraturada tahsil oldim. Bu yillar davomida kutilgan orzuning ro‘yobi edi.',
        },
        {
          period: '2015 — 2025',
          location: 'Amaliy tibbiyot va akademiya',
          title: 'Reanimatsiya, 103 tez yordam va kafedra assistentligi',
          description:
            'Talabalik yillarimdayoq 2015–2018-yillarda Baliqchi tumani tez tibbiy yordam tizimida reanimatsiya va anesteziologiya yo‘nalishida ishladim. 2019–2025-yillarda 103 tez tibbiy yordam shifokori sifatida faoliyat yuritdim. 2020-yildan boshlab Andijon davlat tibbiyot institutining farmakologiya kafedrasida assistent sifatida talabalarga dars berib kelaman.',
        },
        {
          period: '2022 — Hozirgacha',
          location: 'Shox MED xususiy klinikasi',
          title: 'Psixiatriyani tanlash va 50 000+ inson uchun ma’rifat',
          description:
            '2022-yildan boshlab psixiatriyaga bo‘lgan qiziqishim yanada kuchaydi. Bugungi kunda Shox MED xususiy klinikasida psixiatr sifatida bemorlarni qabul qilaman hamda @psixiatr_jasurbek sahifalari orqali 50 mingdan ortiq obunachiga ruhiy salomatlik haqida sodda va ilmiy ma’lumotlar ulashaman.',
        },
      ],
    },
    research: {
      heading: 'Ilmiy maqolalar va xalqaro sertifikatlar',
      intro:
        'Amaliy psixiatriya bilan bir qatorda Andijon davlat tibbiyot institutining Farmakologiya, klinik farmakologiya va tibbiy biotexnologiya kafedrasida eksperimental farmakologiya tadqiqotlarini olib boraman.',
      affiliationNote: 'Muallif: Egamberdiyev Jasur Jumanazar ugli · Andijon davlat tibbiyot instituti',
      expandAbstract: 'Annotatsiyani o‘qish',
      collapseAbstract: 'Annotatsiyani yopish',
      copyCitation: 'APA havolani nusxalash',
      copiedLabel: 'Nusxalandi',
      viewJournal: 'Jurnal maqolasi',
      viewZenodo: 'Zenodo DOI',
      viewOpenAire: 'OpenAIRE yozuvi',
      viewCertificate: 'Sertifikatni ko‘rish',
      downloadCertificate: 'PDF yuklab olish',
      closeDialog: 'Yopish',
      certificateTitle: 'Rasmiy mualliflik sertifikati',
      abstractLabel: 'Ilmiy annotatsiya',
      findingLabel: 'Asosiy natija',
    },
    community: {
      heading: 'Ruhiy salomatlik haqida sodda, ilmiy va ishonchli ma’lumotlar',
      lead: 'Bilim va tajribamni faqat qabul xonasi bilan cheklab qo‘yishni istamadim. Chunki o‘z holatini tushunishga va qo‘rquvsiz to‘g‘ri yo‘l topishga muhtoj insonlar juda ko‘p.',
      audienceFact: 'Instagram, YouTube, Telegram va Facebook platformalarida jami 50 000 dan ortiq obunachi.',
      missionNote:
        'Sahifalarimda nevroz, uyqusizlik, depressiya, vahima xurujlari, OKB va stress haqida vahimasiz, zamonaviy tibbiyotga tayangan tushuntirishlarni muntazam joylab boraman.',
      openChannel: 'Sahifaga o‘tish',
      googleCta: 'Google profili va ma’lumotlar',
    },
    faq: {
      heading: 'Qabuldan oldin ko‘p so‘raladigan savollar',
      intro: 'Psixiatr qabuliga kelishdan oldin ko‘pchilikda uchraydigan savollarga ochiq va aniq javoblar.',
      items: [
        {
          question: 'Psixiatr qabuliga murojaat qilish sir saqlanadimi?',
          answer:
            'Ha, mutlaqo. Shox MED xususiy klinikasidagi psixiatr qabuli shifokorlik siri tamoyili asosida to‘liq maxfiy o‘tadi. Bemorning murojaati, suhbat mazmuni va tibbiy tavsiyalari uchinchi shaxslarga oshkor qilinmaydi.',
        },
        {
          question: 'Psixolog va psixiatr o‘rtasida qanday farq bor?',
          answer:
            'Psixiatr — oliy tibbiy ma’lumotga ega shifokor bo‘lib, ruhiy va asab tizimi holatlarini klinik jihatdan tashxislash, somatik sabablardan farqlash hamda zarur hollarda ilmiy asoslangan dori-darmon va davolash rejasini belgilash vakolatiga ega. Uyqusizlik, vahima xurujlari, chuqur depressiya va OKB holatlarida avvalo psixiatr baholashi muhimdir.',
        },
        {
          question: 'Psixiatrga borsam, albatta kuchli dorilar yozib beriladimi?',
          answer:
            'Yo‘q. Har bir bemorning holati alohida baholanadi. Farmakologiya mutaxassisi sifatida men dori-darmonni faqat tibbiy zarurat bo‘lganda, xavfsiz minimal samarali dozada va qaramlik xavfini hisobga olgan holda tayinlayman. Ba’zi yengil stress va uyqu holatlarida esa tartib va psixota’limning o‘zi yetarli bo‘lishi mumkin.',
        },
        {
          question: 'Birinchi qabul qanday o‘tadi va unga qanday tayyorlanish kerak?',
          answer:
            'Birinchi uchrashuv sokin, shoshilinchsiz klinik suhbat shaklida o‘tadi. Men sizni bezovta qilayotgan belgilar, ularning qachon boshlangani, uyqu va umumiy sog‘lig‘ingiz haqida so‘rayman. Agar avvalgi tibbiy tahlillar yoki qabul qilayotgan dorilaringiz ro‘yxati bo‘lsa, o‘zingiz bilan olib kelishingiz foydali bo‘ladi.',
        },
        {
          question: 'Vahima xurujlari paytida yurak tekshiruvlari toza chiqsa, kimga borish kerak?',
          answer:
            'Agar kardiolog va terapevt tekshiruvlari jiddiy yurak kasalligini inkor etgan bo‘lsa, lekin yurak urishi tezlashishi, havo yetishmaslik va keskin qo‘rquv xurujlari davom etayotgan bo‘lsa — bu ko‘pincha panik buzilish yoki xavotir buzilishining belgisi bo‘ladi va psixiatr ko‘rigi tavsiya etiladi.',
        },
        {
          question: 'Shox MED klinikasida qabulga qanday yozilish mumkin?',
          answer:
            'Qabulga yozilish uchun +998 97 992 08 08 raqamiga qo‘ng‘iroq qilishingiz, Telegram (@psixiatr_jasurbek) yoki WhatsApp orqali yozishingiz, yoxud ushbu sahifadagi murojaat shaklidan foydalanishingiz mumkin.',
        },
      ],
    },
    consultation: {
      heading: 'Qabulga yozilish va bevosita bog‘lanish',
      intro:
        'Agar siz yoki yaqinlaringiz ruhiy bezovtalik, uyqusizlik, xavotir, qo‘rquv yoki boshqa holatlarga duch kelayotgan bo‘lsangiz, bu holatni e’tiborsiz qoldirmang. Birinchi qadam — sokin suhbat.',
      clinicLabel: 'Qabul joyi',
      clinicDetail: 'Shox MED xususiy klinikasi · Oldindan yozilish orqali',
      phoneLabel: 'Telefon raqami',
      emailLabel: 'Elektron pochta',
      directChannelsLabel: 'Tezkor aloqa kanallari',
      confidentialityTitle: 'Maxfiylik kafolati',
      confidentialityBody:
        'Ushbu shakl ma’lumotlaringizni uchinchi tomon serverlariga saqlamaydi — u xabaringizni tartiblab, to‘g‘ridan-to‘g‘ri siz tanlagan Telegram, WhatsApp yoki elektron pochta ilovasiga o‘tkazadi.',
      formTitle: 'Murojaat xabarini tayyorlash',
      topicLabel: 'Qaysi holat bo‘yicha murojaat qilyapsiz?',
      otherTopic: 'Boshqa ruhiy salomatlik masalasi',
      channelLabel: 'Qaysi kanal orqali yuborish qulay?',
      channels: [
        { id: 'telegram', label: 'Telegram' },
        { id: 'whatsapp', label: 'WhatsApp' },
        { id: 'email', label: 'Email' },
      ],
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan: Sardor',
      phoneInputLabel: 'Aloqa raqamingiz',
      phonePlaceholder: '+998 90 123 45 67',
      phoneHint: 'Qabul vaqtini tasdiqlash uchun telefon raqamingiz',
      noteLabel: 'Qisqacha izoh (ixtiyoriy)',
      notePlaceholder: 'Holatingiz qachondan beri bezovta qilayotgani yoki qulay vaqtingizni yozishingiz mumkin',
      submitLabel: 'Xabarni tayyorlash va o‘tish',
      privacyNote: 'Ruhiy salomatlik — shaxsiy makon. Har bir murojaat hurmat bilan ko‘rib chiqiladi.',
      validationName: 'Iltimos, murojaat uchun ismingizni kiriting.',
      validationPhone: 'Iltimos, to‘g‘ri telefon raqamini kiriting (kamida 9 ta raqam).',
      readyBanner: 'Murojaat xabaringiz tayyorlandi. Quyidagi tugma orqali to‘g‘ridan-to‘g‘ri yuborishingiz mumkin:',
      openDirectPrefix: 'Orqali yuborish:',
      callInstead: 'Yoki darhol qo‘ng‘iroq qiling',
    },
    footer: {
      roleLine: 'Psixiatr · Shox MED klinikasi · Andijon davlat tibbiyot instituti farmakologiya kafedrasi assistenti',
      emergencyNotice:
        'Saytdagi ma’lumotlar ma’rifiy xarakterga ega bo‘lib, yuzma-yuz shifokor ko‘rigini almashtirmaydi. O‘tkir favqulodda holatda darhol 103 tez tibbiy yordamga murojaat qiling.',
      llmsLabel: 'AI / Tadqiqotchilar uchun profil (llms.txt)',
      rights: 'Barcha huquqlar himoyalangan.',
    },
  },

  ru: {
    lang: 'ru',
    htmlLang: 'ru',
    ogLocale: 'ru_RU',
    meta: {
      title: 'Психиатр Жасурбек Жуманазар угли — Клиника Shox MED | Лечение невроза, депрессии, бессонницы и ОКР',
      description:
        'Психиатр Жасурбек Жуманазар угли (Эгамбердиев Жасур) — врач-психиатр частной клиники Shox MED, ассистент кафедры фармакологии Андижанского государственного медицинского института. Доказательная помощь при неврозе, депрессии, бессоннице, панических атаках и ОКР.',
      keywords:
        'психиатр, Психиатр Жасурбек, Shox MED психиатр, лечение невроза, депрессия, бессонница, панические атаки, ОКР, тревожное расстройство, Андижан психиатр, фармакология',
    },
    skipToContent: 'Перейти к основному содержанию',
    nav: {
      about: 'Путь врача',
      specialties: 'Направления',
      philosophy: 'Подход',
      research: 'Научные статьи',
      faq: 'Вопросы',
      contact: 'Приём',
      bookCta: 'Записаться на приём',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      headline: 'Доказательная психиатрия для боли, которая не видна со стороны.',
      lead: 'Я — врач-психиатр Жасурбек Жуманазар угли. Веду приём в частной клинике Shox MED, помогая пациентам с неврозом, бессонницей, депрессией, тревогой, паническими атаками и ОКР на основе клинической точности и знания фармакологии.',
      primaryCta: 'Записаться на приём',
      secondaryCta: '+998 97 992 08 08',
      portraitAlt: 'Врач-психиатр Жасурбек Жуманазар угли в белом халате в кабинете клиники Shox MED',
      facts: [
        { label: 'Клинический приём', value: 'Частная клиника Shox MED' },
        { label: 'Академическая работа', value: 'Кафедра фармакологии АГМИ' },
        { label: 'Сообщество', value: '50 000+ подписчиков' },
        { label: 'Клинический опыт', value: 'Реанимация · 103 · Психиатрия' },
      ],
    },
    specialties: {
      heading: 'С какими состояниями я работаю',
      intro:
        'Человек может выглядеть внешне совершенно здоровым и при этом ежедневно бороться с тяжёлым внутренним напряжением. Каждый случай начинается с внимательной клинической беседы, точной дифференциальной оценки и научного плана помощи.',
      signsLabel: 'Типичные проявления',
      approachLabel: 'Клинический подход',
      whenLabel: 'Когда важно обратиться к врачу',
      ctaPrefix: 'Записаться по этому запросу',
      items: [
        {
          id: 'nevroz',
          name: 'Невроз и истощение нервной системы',
          shortLabel: 'Невроз',
          summary:
            'Функциональное перенапряжение нервной системы на фоне затяжного стресса, сопровождаемое раздражительностью и телесным дискомфортом.',
          signs: [
            'Стойкая усталость, ощущение истощённости и частые головные боли',
            'Повышенная чувствительность, вспыльчивость или слезливость',
            'Учащённое сердцебиение, нехватка воздуха, «ком» в горле',
            'Снижение концентрации и ощущение перегруженности мыслями',
          ],
          approach:
            'Когда обследования внутренних органов в норме, но симптомы не проходят, мы разбираем механизм нервного истощения и выстраиваем щадящий, научно обоснованный план восстановления.',
          whenToSeek:
            'Если телесное напряжение и эмоциональная усталость сохраняются дольше 2–3 недель и мешают работе или семье.',
        },
        {
          id: 'uyqusizlik',
          name: 'Бессонница и нарушения сна',
          shortLabel: 'Бессонница',
          summary:
            'Трудности с засыпанием, частые ночные пробуждения или поверхностный сон, после которого утром нет ощущения отдыха.',
          signs: [
            'Невозможность уснуть более 30–60 минут после отхода ко сну',
            'Пробуждения среди ночи и тревожный поток мыслей в тишине',
            'Раннее пробуждение с чувством тяжести и тревоги',
            'Дневная разбитость, сонливость и снижение внимания',
          ],
          approach:
            'Выявляем первопричину — тревожное расстройство, депрессию, стресс или сбой режима — и подбираем безопасную терапию без риска формирования зависимости.',
          whenToSeek:
            'Если проблемы со сном повторяются три и более раз в неделю и заметно ухудшают дневное самочувствие.',
        },
        {
          id: 'depressiya',
          name: 'Депрессия и эмоциональное угасание',
          shortLabel: 'Депрессия',
          summary:
            'Не «слабость характера», а клиническое состояние, при котором снижается энергия, способность радоваться и внутреннее ощущение опоры.',
          signs: [
            'Потеря интереса и удовольствия от привычных дел (ангедония)',
            'Подавленность или внутренняя пустота более двух недель подряд',
            'Заметные изменения сна, аппетита и уровня жизненных сил',
            'Чувство вины, безнадёжности и трудность в принятии решений',
          ],
          approach:
            'Оцениваем глубину состояния и сопутствующие факторы, формируем последовательный план лечения по современным клиническим стандартам с регулярной обратной связью.',
          whenToSeek:
            'Если подавленность длится дольше двух недель или даже простые повседневные дела требуют непосильных усилий.',
        },
        {
          id: 'xavotir',
          name: 'Постоянная тревога и страхи',
          shortLabel: 'Тревога и страх',
          summary:
            'Непрерывное внутреннее ожидание беды, изматывающее беспокойство и телесное напряжение, мешающие спокойно жить.',
          signs: [
            'Навязчивое ожидание плохих событий без объективной угрозы',
            'Хронический мышечный зажим, напряжение в шее, плечах и груди',
            'Неконтролируемые тревожные мысли о здоровье, близких или будущем',
            'Избегание определённых мест, поездок или людных пространств',
          ],
          approach:
            'Разбираем физиологию тревоги, снижаем гипервозбудимость вегетативной нервной системы и возвращаем человеку предсказуемое чувство контроля.',
          whenToSeek:
            'Когда тревога начинает диктовать ваши маршруты, решения и не даёт полноценно отдыхать.',
        },
        {
          id: 'vahima',
          name: 'Панические атаки',
          shortLabel: 'Панические атаки',
          summary:
            'Внезапные приступы интенсивного страха с сердцебиением, нехваткой воздуха, головокружением и страхом потерять контроль.',
          signs: [
            'Резкое сердцебиение, стеснение в груди, потливость или дрожь',
            'Ощущение удушья, головокружение, покалывание в конечностях',
            'Острый страх смерти, инфаркта или «сойти с ума»',
            'Постоянное тревожное ожидание нового приступа',
          ],
          approach:
            'Опыт работы в скорой помощи 103 и реанимации позволяет чётко отделить соматическую патологию от панического расстройства и подобрать терапию, реально прекращающую приступы.',
          whenToSeek:
            'Если обследования сердца в норме, но приступы повторяются и ограничивают вашу свободу передвижения.',
        },
        {
          id: 'okb',
          name: 'Обсессивно-компульсивное расстройство (ОКР)',
          shortLabel: 'ОКР / ОКБ',
          summary:
            'Навязчивые, пугающие мысли вопреки вашей воле (обсессии) и повторяющиеся действия или мысленные проверки (компульсии) для снятия тревоги.',
          signs: [
            'Навязчивые мысли о загрязнении, причинении вреда, сомнениях',
            'Многократная проверка замков, газа, мытьё рук или мысленный счёт',
            'Понимание нелогичности действий при невозможности остановиться',
            'Чувство стыда и многолетнее сокрытие симптомов от близких',
          ],
          approach:
            'ОКР — не черта характера, а хорошо изученное нейробиологическое расстройство. Работаем спокойно, конфиденциально и без осуждения по доказательным протоколам.',
          whenToSeek:
            'Если навязчивые мысли и ритуалы отнимают более часа в день и вызывают сильное эмоциональное истощение.',
        },
        {
          id: 'stress',
          name: 'Хронический стресс и выгорание',
          shortLabel: 'Хронический стресс',
          summary:
            'Длительная перегрузка, при которой защитные ресурсы психики и организма перестают восстанавливаться самостоятельно.',
          signs: [
            'Глубокая усталость, не проходящая даже после выходных',
            'Эмоциональная отстранённость, раздражительность к близким',
            'Колебания давления, спазмы, сбои пищеварения и сна',
            'Потеря ясности мышления и чувства смысла в работе',
          ],
          approach:
            'Помогаем остановить переход хронического стресса в затяжную депрессию или невроз — через коррекцию нагрузок, режима сна и при необходимости мягкую медицинскую поддержку.',
          whenToSeek:
            'Если ощущение постоянной перегрузки длится месяцами и начинает отражаться на физическом здоровье.',
        },
      ],
    },
    sanctuary: {
      heading: 'Клиническая беседа, точность фармакологии и уважение к человеку',
      quote:
        '«Не каждая человеческая боль видна глазу. Я выбрал путь — понимать, точно определять и помогать лечить именно эти невидимые страдания.»',
      body: 'Я изучал медицину не только по учебникам — я прошёл через реанимацию, службу скорой помощи 103 и преподавание на кафедре фармакологии. Поэтому на приёме я смотрю на состояние пациента целостно: спокойно, конфиденциально и без лишних назначений.',
      pillars: [
        {
          title: 'Индивидуальная клиническая оценка',
          detail: 'За похожими жалобами могут стоять разные причины. Приём начинается с подробного разбора симптомов, сна, соматического фона и жизненного контекста.',
        },
        {
          title: 'Магистерская база по фармакологии',
          detail: 'Препараты назначаются строго по показаниям, с учётом лекарственных взаимодействий, переносимости и выверенной дозировки.',
        },
        {
          title: 'Врачебная тайна и ясный план',
          detail: 'Вы получаете понятное объяснение своего состояния и пошаговую стратегию восстановления без запугивания и стигмы.',
        },
      ],
      canvasTitle: 'Нейроравновесие — интерактивный дыхательный ритм',
      canvasHint: 'Выберите ритм или поставьте анимацию на паузу',
      pauseLabel: 'Пауза анимации',
      resumeLabel: 'Возобновить анимацию',
      modes: [
        { id: 'calm', label: 'Спокойствие', rhythm: 'Мягкий баланс' },
        { id: 'focus', label: 'Ясность', rhythm: 'Ровная концентрация' },
        { id: 'rest', label: 'Перед сном', rhythm: 'Глубокое замедление' },
      ],
    },
    biography: {
      heading: 'Мой жизненный путь',
      intro:
        'В жизни каждого человека бывают испытания, которые формируют характер. Мне тоже ничего не далось с первой попытки — но я ни разу не отказался от мечты стать врачом.',
      closingQuote:
        'Неудача с первой попытки — это не поражение. Главное — не отказываться от своей мечты.',
      closingAttribution: 'Психиатр Жасурбек Жуманазар угли',
      entries: [
        {
          period: '1992 · Балыкчи, Андижан',
          location: 'Детство и первое образование',
          title: 'Мечта о медицине, начавшаяся в Балыкчинском районе',
          description:
            'Родился 8 августа 1992 года в Балыкчинском районе Андижанской области. Учился в специализированной школе-интернате, затем с отличием окончил Балыкчинский медицинский колледж по направлению лабораторной диагностики.',
        },
        {
          period: 'Испытание и служба',
          location: 'Сочи → Чирчик → Фергана',
          title: 'Первое серьёзное испытание, армейская закалка и возвращение',
          description:
            'Не поступив в медицинский институт с первой попытки, я тяжело переживал неудачу и три месяца провёл в Сочи. Но желание стать врачом не отпускало. Я вернулся домой, прошёл годичную военную службу в Чирчикском высшем танковом командно-инженерном училище, получил льготу для поступления и упорно готовился в Фергане.',
        },
        {
          period: '2013 — 2021',
          location: 'Андижанский государственный медицинский институт',
          title: 'Лечебный факультет и магистратура по фармакологии',
          description:
            'В 2013 году поступил на лечебный факультет Андижанского государственного медицинского института, который окончил в 2019 году. В 2019–2021 годах завершил магистратуру по фармакологии — это стало воплощением многолетней мечты.',
        },
        {
          period: '2015 — 2025',
          location: 'Экстренная медицина и преподавание',
          title: 'Реанимация, скорая помощь 103 и кафедра фармакологии',
          description:
            'Ещё со студенческих лет (2015–2018) работал в отделении реанимации и анестезиологии скорой помощи Балыкчинского района. С 2019 по 2025 год служил врачом службы скорой медицинской помощи 103. С 2020 года преподаю студентам в должности ассистента кафедры фармакологии АГМИ.',
        },
        {
          period: '2022 — настоящее время',
          location: 'Частная клиника Shox MED',
          title: 'Психиатрия и просвещение для более чем 50 000 читателей',
          description:
            'С 2022 года сосредоточился на психиатрии, чтобы помогать людям с невидимыми душевными расстройствами. Сегодня веду приём в частной клинике Shox MED и делюсь научно обоснованной информацией о психическом здоровье на страницах @psixiatr_jasurbek с аудиторией свыше 50 тысяч человек.',
        },
      ],
    },
    research: {
      heading: 'Научные публикации и международные сертификаты',
      intro:
        'Наряду с клинической практикой веду экспериментальные исследования на кафедре фармакологии, клинической фармакологии и медицинской биотехнологии Андижанского государственного медицинского института.',
      affiliationNote: 'Автор: Egamberdiyev Jasur Jumanazar ugli · Андижанский государственный медицинский институт',
      expandAbstract: 'Читать аннотацию',
      collapseAbstract: 'Скрыть аннотацию',
      copyCitation: 'Копировать APA-ссылку',
      copiedLabel: 'Скопировано',
      viewJournal: 'Статья в журнале',
      viewZenodo: 'Zenodo DOI',
      viewOpenAire: 'Запись OpenAIRE',
      viewCertificate: 'Открыть сертификат',
      downloadCertificate: 'Скачать PDF',
      closeDialog: 'Закрыть',
      certificateTitle: 'Официальный сертификат автора',
      abstractLabel: 'Научная аннотация',
      findingLabel: 'Ключевой вывод',
    },
    community: {
      heading: 'Понятные и научные знания о психическом здоровье',
      lead: 'Я не стал ограничивать свои знания стенами одного кабинета — слишком многим людям сегодня нужна достоверная, спокойная информация без мифов.',
      audienceFact: 'Более 50 000 подписчиков в Instagram, YouTube, Telegram и Facebook.',
      missionNote:
        'На страницах @psixiatr_jasurbek я простым и научно точным языком разбираю темы невроза, бессонницы, депрессии, панических атак, ОКР и стресса.',
      openChannel: 'Перейти',
      googleCta: 'Профиль в Google',
    },
    faq: {
      heading: 'Частые вопросы перед консультацией',
      intro: 'Честные и спокойные ответы на главные вопросы тех, кто впервые задумывается об обращении к психиатру.',
      items: [
        {
          question: 'Сохраняется ли полная конфиденциальность на приёме?',
          answer:
            'Да, безусловно. Приём в частной клинике Shox MED проходит со строгим соблюдением врачебной тайны. Факт обращения, содержание беседы и назначения не передаются третьим лицам.',
        },
        {
          question: 'Чем психиатр отличается от психолога?',
          answer:
            'Психиатр — это врач с высшим медицинским образованием, который проводит клиническую диагностику, исключает соматические причины симптомов и при необходимости подбирает безопасную медикаментозную терапию. При бессоннице, панических атаках, выраженной депрессии и ОКР первичная оценка врача-психиатра особенно важна.',
        },
        {
          question: 'Означает ли визит к психиатру, что обязательно назначат тяжёлые препараты?',
          answer:
            'Нет. Как специалист с магистерской подготовкой по фармакологии, я назначаю препараты только при наличии чётких клинических показаний — в выверенных дозировках, с учётом безопасности и без риска зависимости. В ряде лёгких случаев достаточно коррекции режима и психообразования.',
        },
        {
          question: 'Как проходит первая консультация?',
          answer:
            'Встреча проходит в формате спокойной, уважительной беседы. Мы подробно разбираем ваши жалобы, их длительность, сон, соматический анамнез и жизненные нагрузки. Если у вас есть недавние анализы или список принимаемых лекарств, возьмите их с собой.',
        },
        {
          question: 'Обследования сердца в норме, но приступы страха и сердцебиения продолжаются — что делать?',
          answer:
            'Когда кардиолог исключил органическую патологию сердца, повторяющиеся эпизоды сердцебиения, нехватки воздуха и сильного страха часто указывают на паническое или тревожное расстройство. В таких случаях своевременная консультация психиатра позволяет разорвать этот круг.',
        },
        {
          question: 'Как записаться на приём в клинику Shox MED?',
          answer:
            'Вы можете позвонить по номеру +998 97 992 08 08, написать в Telegram (@psixiatr_jasurbek) или WhatsApp, либо подготовить сообщение прямо в форме записи ниже.',
        },
      ],
    },
    consultation: {
      heading: 'Запись на консультацию и прямые контакты',
      intro:
        'Если вы или ваши близкие сталкиваетесь с тревогой, бессонницей, страхами или подавленностью — не оставайтесь с этим наедине. Первый шаг — спокойный разговор со специалистом.',
      clinicLabel: 'Место приёма',
      clinicDetail: 'Частная клиника Shox MED · По предварительной записи',
      phoneLabel: 'Телефон',
      emailLabel: 'Электронная почта',
      directChannelsLabel: 'Прямые каналы связи',
      confidentialityTitle: 'Приватность обращения',
      confidentialityBody:
        'Форма не сохраняет личные данные на сторонних серверах — она аккуратно формирует текст вашего запроса и передаёт его напрямую в выбранный вами Telegram, WhatsApp или почтовый клиент.',
      formTitle: 'Подготовить сообщение для записи',
      topicLabel: 'Какой вопрос вас беспокоит?',
      otherTopic: 'Другой вопрос психического здоровья',
      channelLabel: 'Удобный канал для отправки',
      channels: [
        { id: 'telegram', label: 'Telegram' },
        { id: 'whatsapp', label: 'WhatsApp' },
        { id: 'email', label: 'Email' },
      ],
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например: Алексей',
      phoneInputLabel: 'Контактный телефон',
      phonePlaceholder: '+998 90 123 45 67',
      phoneHint: 'Номер для подтверждения времени приёма',
      noteLabel: 'Краткий комментарий (необязательно)',
      notePlaceholder: 'Можно указать, как давно беспокоят симптомы или удобное время',
      submitLabel: 'Подготовить и отправить',
      privacyNote: 'Бережное и уважительное отношение к каждому обращению.',
      validationName: 'Пожалуйста, укажите ваше имя.',
      validationPhone: 'Пожалуйста, введите корректный номер телефона (минимум 9 цифр).',
      readyBanner: 'Сообщение готово. Нажмите кнопку ниже, чтобы отправить его напрямую:',
      openDirectPrefix: 'Отправить через',
      callInstead: 'Или позвоните сразу',
    },
    footer: {
      roleLine: 'Психиатр · Клиника Shox MED · Ассистент кафедры фармакологии АГМИ',
      emergencyNotice:
        'Материалы сайта носят информационный характер и не заменяют очный врачебный осмотр. При острой экстренной ситуации немедленно звоните в службу скорой помощи 103.',
      llmsLabel: 'Структурированный профиль для AI и исследователей (llms.txt)',
      rights: 'Все права защищены.',
    },
  },

  en: {
    lang: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    meta: {
      title: 'Dr. Jasurbek Jumanazar o‘g‘li — Psychiatrist at Shox MED Clinic & Pharmacology Researcher',
      description:
        'Psychiatrist Dr. Jasurbek Jumanazar o‘g‘li (Egamberdiyev Jasur Jumanazar ugli) — Shox MED private clinic psychiatrist and Assistant Lecturer in Pharmacology at Andijan State Medical Institute. Evidence-based care for neurosis, insomnia, depression, anxiety, panic attacks, and OCD.',
      keywords:
        'Dr. Jasurbek, Psychiatrist Uzbekistan, Shox MED psychiatrist, Egamberdiyev Jasur Jumanazar ugli, neurosis, insomnia, depression, panic attacks, OCD, clinical pharmacology, Andijan State Medical Institute',
    },
    skipToContent: 'Skip to main content',
    nav: {
      about: 'Biography',
      specialties: 'Specialties',
      philosophy: 'Philosophy',
      research: 'Publications',
      faq: 'FAQ',
      contact: 'Book',
      bookCta: 'Book Consultation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      headline: 'Evidence-based psychiatry for the pain others cannot see.',
      lead: 'I am Dr. Jasurbek Jumanazar o‘g‘li — practicing psychiatrist at Shox MED private clinic and Pharmacology lecturer at Andijan State Medical Institute. I provide confidential, individualized clinical care for neurosis, insomnia, depression, anxiety, panic attacks, and OCD.',
      primaryCta: 'Book Consultation',
      secondaryCta: '+998 97 992 08 08',
      portraitAlt: 'Psychiatrist Dr. Jasurbek Jumanazar o‘g‘li in a white medical coat seated in his office at Shox MED clinic',
      facts: [
        { label: 'Clinical Practice', value: 'Shox MED Private Clinic' },
        { label: 'Academic Role', value: 'ASMI Dept. of Pharmacology' },
        { label: 'Community', value: '50,000+ Followers' },
        { label: 'Medical Grounding', value: 'ICU · 103 EMS · Psychiatry' },
      ],
    },
    specialties: {
      heading: 'Clinical conditions treated',
      intro:
        'A person can appear completely healthy on the outside while carrying severe internal distress. Every consultation begins with unhurried clinical listening, differential medical evaluation, and a clear, evidence-based plan.',
      signsLabel: 'Recognizable signs',
      approachLabel: 'Clinical approach',
      whenLabel: 'When to seek care',
      ctaPrefix: 'Inquire about this condition',
      items: [
        {
          id: 'nevroz',
          name: 'Neurosis & Nervous System Exhaustion',
          shortLabel: 'Neurosis',
          summary:
            'Functional depletion of the nervous system driven by prolonged emotional strain, irritability, and persistent somatic discomfort.',
          signs: [
            'Persistent fatigue, tension headaches, and low stress tolerance',
            'Heightened irritability, emotional lability, or feeling constantly on edge',
            'Palpitations, chest tightness, air hunger, or throat tightness despite clear scans',
            'Difficulty concentrating and a sense of mental overload',
          ],
          approach:
            'When routine physical tests come back normal yet distress persists, we identify the underlying autonomic and psychological load and build a focused recovery protocol without over-medication.',
          whenToSeek:
            'When exhaustion, inner tension, and unexplained bodily symptoms persist beyond 2–3 weeks and disrupt daily life.',
        },
        {
          id: 'uyqusizlik',
          name: 'Insomnia & Sleep Disorders',
          shortLabel: 'Insomnia',
          summary:
            'Difficulty falling asleep, fragmented nighttime awakenings, or waking without genuine physiological restoration.',
          signs: [
            'Lying awake for more than 30–60 minutes after going to bed',
            'Frequent nighttime awakenings accompanied by racing thoughts',
            'Early morning awakening with dread or heaviness',
            'Daytime exhaustion, brain fog, and reduced focus',
          ],
          approach:
            'We separate primary sleep disruption from underlying anxiety, depression, or circadian drift—prioritizing non-habit-forming, evidence-based interventions and measured pharmacology when indicated.',
          whenToSeek:
            'When poor sleep occurs three or more nights per week and affects your daytime mood, memory, or functioning.',
        },
        {
          id: 'depressiya',
          name: 'Depression & Mood Disorders',
          shortLabel: 'Depression',
          summary:
            'Not a passing low mood or personal weakness, but a treatable medical condition that dims energy, pleasure, and hope.',
          signs: [
            'Loss of interest or pleasure in activities that once mattered (anhedonia)',
            'Persistent emptiness, sadness, or emotional numbness lasting over two weeks',
            'Marked shifts in sleep, appetite, and daily physical energy',
            'Excessive self-blame, hopelessness, and difficulty making everyday decisions',
          ],
          approach:
            'Comprehensive severity assessment paired with modern clinical protocols, careful pharmacological calibration when needed, and structured follow-up toward steady remission.',
          whenToSeek:
            'Whenever low mood persists past two weeks or routine daily responsibilities begin to feel insurmountable.',
        },
        {
          id: 'xavotir',
          name: 'Persistent Anxiety & Fear Disorders',
          shortLabel: 'Anxiety & Fear',
          summary:
            'Continuous anticipation of danger, uncontrollable worry loops, and physical hyperarousal that erode daily peace.',
          signs: [
            'Ongoing apprehension as though something bad is about to happen',
            'Chronic muscular tension across the neck, shoulders, and jaw',
            'Intrusive worry about health, loved ones, or the future',
            'Avoidance of specific places, travel, or crowded spaces',
          ],
          approach:
            'Clear medical explanation of the anxiety-autonomic cycle combined with targeted protocols to calm nervous-system hyperreactivity and restore everyday freedom.',
          whenToSeek:
            'When worry dictates your schedule, prevents rest, or narrows the places you feel safe going.',
        },
        {
          id: 'vahima',
          name: 'Panic Attacks (Panic Disorder)',
          shortLabel: 'Panic Attacks',
          summary:
            'Sudden surges of intense fear accompanied by racing pulse, shortness of breath, dizziness, and fear of losing control.',
          signs: [
            'Abrupt palpitations, chest pressure, sweating, or trembling',
            'Air hunger, lightheadedness, or tingling sensations',
            'Acute fear of dying, heart failure, or losing sanity during an episode',
            'Persistent anticipatory dread of when the next attack might strike',
          ],
          approach:
            'Years of frontline work in 103 Emergency Medicine and Resuscitation allow rigorous differentiation from cardiac emergencies, paired with structured treatment that resolves recurring panic episodes.',
          whenToSeek:
            'When cardiac and general medical workups are reassuring yet sudden panic episodes continue to disrupt your life.',
        },
        {
          id: 'okb',
          name: 'Obsessive-Compulsive Disorder (OCD)',
          shortLabel: 'OCD',
          summary:
            'Unwanted, intrusive thoughts or images (obsessions) coupled with repetitive checks or mental rituals (compulsions) meant to ease distress.',
          signs: [
            'Distressing intrusive thoughts about contamination, harm, doubt, or scrupulosity',
            'Repeated checking of locks, appliances, washing, counting, or mental reviewing',
            'Recognizing the excessiveness yet feeling unable to stop the cycle',
            'Hiding the struggle in silence for years out of shame or misunderstanding',
          ],
          approach:
            'OCD is a well-defined neurobiological condition—not a moral or willpower flaw. In a strictly confidential, non-judgmental setting, we apply evidence-based clinical strategies for durable relief.',
          whenToSeek:
            'When intrusive thoughts or rituals consume more than an hour a day or cause significant emotional exhaustion.',
        },
        {
          id: 'stress',
          name: 'Chronic Stress & Burnout',
          shortLabel: 'Chronic Stress',
          summary:
            'Sustained occupational, personal, or life pressure that outpaces the nervous system’s capacity to recover.',
          signs: [
            'Deep fatigue that no longer lifts after weekends or time off',
            'Emotional detachment, impatience, or withdrawal from loved ones',
            'Stress-driven blood pressure shifts, digestive discomfort, and restless sleep',
            'Declining cognitive clarity and a persistent feeling of depletion',
          ],
          approach:
            'Early clinical intervention prevents chronic stress from progressing into major depression or neurosis—addressing sleep restoration, workload boundaries, and measured medical support.',
          whenToSeek:
            'When prolonged strain persists for months and begins affecting physical health, sleep, or relationships.',
        },
      ],
    },
    sanctuary: {
      heading: 'Clinical listening, pharmacological precision, and human dignity',
      quote:
        '“Not every human pain is visible to the eye. I chose the path of understanding, accurately diagnosing, and helping heal those unseen struggles.”',
      body: 'I did not learn medicine solely from textbooks — I learned it in emergency resuscitation, across six years as a 103 emergency physician, and while teaching pharmacology at Andijan State Medical Institute. In psychiatry, that foundation lets me evaluate the whole person without haste, judgment, or unnecessary prescriptions.',
      pillars: [
        {
          title: 'Individualized Differential Assessment',
          detail: 'Identical symptoms can arise from distinct biological and life factors. Every visit starts with thorough history-taking, sleep review, and somatic context.',
        },
        {
          title: 'Master-Level Pharmacology Expertise',
          detail: 'Medication is recommended only when genuinely indicated—calibrated carefully for safety, tolerability, and interactions without polypharmacy.',
        },
        {
          title: 'Strict Confidentiality & Clear Guidance',
          detail: 'Every patient leaves understanding what they are experiencing, why it happens, and what realistic recovery looks like step by step.',
        },
      ],
      canvasTitle: 'Neural equilibrium — interactive breathing rhythm',
      canvasHint: 'Select a calming cadence or pause motion',
      pauseLabel: 'Pause motion',
      resumeLabel: 'Resume motion',
      modes: [
        { id: 'calm', label: 'Calm', rhythm: 'Balanced cadence' },
        { id: 'focus', label: 'Clarity', rhythm: 'Steady focus cadence' },
        { id: 'rest', label: 'Rest', rhythm: 'Pre-sleep decompression' },
      ],
    },
    biography: {
      heading: 'My life’s path',
      intro:
        'Every life holds turning points that reshape who we become. Nothing came to me overnight—yet I never walked away from the dream of becoming a physician.',
      closingQuote:
        'Not succeeding on the first attempt does not mean defeat. What matters is never giving up on your calling.',
      closingAttribution: 'Dr. Jasurbek Jumanazar o‘g‘li',
      entries: [
        {
          period: '1992 · Baliqchi, Andijan',
          location: 'Early roots & medical college',
          title: 'A calling born in Baliqchi district',
          description:
            'Born on August 8, 1992 in Baliqchi district, Andijan region. Educated at a specialized boarding school before graduating with honors in Laboratory Diagnostics from Baliqchi Medical College.',
        },
        {
          period: 'Resilience & Military Service',
          location: 'Sochi → Chirchiq → Fergana',
          title: 'The first major test, discipline, and return',
          description:
            'Missing medical university admission on my first attempt was deeply painful; I spent three months away in Sochi before realizing the dream of medicine would not let me go. I returned home, completed one year of military service at Chirchiq Higher Tank Command Engineering School, earned higher-education admission privileges, and studied intensively in Fergana.',
        },
        {
          period: '2013 — 2021',
          location: 'Andijan State Medical Institute',
          title: 'General Medicine & Master’s in Pharmacology',
          description:
            'Admitted to the Faculty of General Medicine at Andijan State Medical Institute in 2013, completing my medical degree in 2019, followed by a Master’s degree in Pharmacology (2019–2021). It was far more than a diploma—it was the fulfillment of years of perseverance.',
        },
        {
          period: '2015 — 2025',
          location: 'Frontline Medicine & Academia',
          title: 'Resuscitation, 103 Emergency Service & University Teaching',
          description:
            'Worked in emergency resuscitation and anesthesiology in Baliqchi (2015–2018) while still a medical student, served as a physician in the 103 Emergency Medical Service (2019–2025), and joined Andijan State Medical Institute as Assistant Lecturer in Pharmacology in 2020.',
        },
        {
          period: '2022 — Present',
          location: 'Shox MED Private Clinic',
          title: 'Psychiatric Practice & Public Education for 50,000+ People',
          description:
            'Deepened my focus on psychiatry from 2022 onward to serve people living with unseen mental health struggles. Today I see patients as a psychiatrist at Shox MED private clinic and educate an audience of 50,000+ across @psixiatr_jasurbek with clear, evidence-based guidance.',
        },
      ],
    },
    research: {
      heading: 'Peer-reviewed publications & official certificates',
      intro:
        'Alongside clinical psychiatry, I conduct experimental pharmacology research at the Department of Pharmacology, Clinical Pharmacology, and Medical Biotechnology, Andijan State Medical Institute.',
      affiliationNote: 'Published as: Egamberdiyev Jasur Jumanazar ugli · Andijan State Medical Institute',
      expandAbstract: 'Read abstract',
      collapseAbstract: 'Hide abstract',
      copyCitation: 'Copy APA citation',
      copiedLabel: 'Copied',
      viewJournal: 'Journal article',
      viewZenodo: 'Zenodo DOI',
      viewOpenAire: 'OpenAIRE record',
      viewCertificate: 'View certificate',
      downloadCertificate: 'Download PDF',
      closeDialog: 'Close',
      certificateTitle: 'Official Author Certificate',
      abstractLabel: 'Abstract',
      findingLabel: 'Core finding',
    },
    community: {
      heading: 'Clear, evidence-based mental health education',
      lead: 'I chose not to keep medical knowledge confined to a clinic room—too many people need trustworthy, stigma-free explanations to understand what they are feeling.',
      audienceFact: 'Over 50,000 combined followers across Instagram, YouTube, Telegram, and Facebook.',
      missionNote:
        'Across @psixiatr_jasurbek, I publish accessible, science-grounded explanations of neurosis, insomnia, depression, panic attacks, OCD, and chronic stress.',
      openChannel: 'Open channel',
      googleCta: 'Google Profile & Info',
    },
    faq: {
      heading: 'Questions patients ask before their first visit',
      intro: 'Straightforward, transparent answers to help you feel prepared before booking a consultation.',
      items: [
        {
          question: 'Is a psychiatric consultation completely confidential?',
          answer:
            'Yes, strictly. Consultations at Shox MED private clinic follow strict medical confidentiality. Your visit, personal history, and clinical recommendations are never shared with third parties.',
        },
        {
          question: 'What is the difference between a psychologist and a psychiatrist?',
          answer:
            'A psychiatrist is a licensed medical doctor trained to evaluate both biological and psychological causes of distress, distinguish medical mimics, and prescribe or calibrate evidence-based medications when needed. For insomnia, panic attacks, clinical depression, or OCD, an initial psychiatric assessment is essential.',
        },
        {
          question: 'Does seeing a psychiatrist automatically mean heavy medication?',
          answer:
            'No. With a Master’s degree in Pharmacology and clinical training, I recommend medication only when clearly indicated—at careful, well-tolerated doses with attention to safety and non-dependence. Milder stress or sleep concerns may respond to structured non-pharmacological plans alone.',
        },
        {
          question: 'What happens during the first consultation?',
          answer:
            'Your first appointment is a calm, thorough clinical conversation covering your symptoms, timeline, sleep patterns, and overall medical history. Bringing any recent lab results or a list of current medications is helpful though not required.',
        },
        {
          question: 'My heart tests are normal, yet sudden racing pulse and fear continue—what should I do?',
          answer:
            'Once a cardiologist or physician has ruled out heart disease, recurrent surges of palpitations, air hunger, and intense fear commonly reflect panic disorder or an anxiety condition. Psychiatric evaluation can break the cycle safely.',
        },
        {
          question: 'How can I book an appointment at Shox MED clinic?',
          answer:
            'Call +998 97 992 08 08 directly, message via Telegram (@psixiatr_jasurbek) or WhatsApp, or prepare your inquiry using the consultation form below.',
        },
      ],
    },
    consultation: {
      heading: 'Book a consultation & direct contact',
      intro:
        'If you or someone close to you is experiencing insomnia, anxiety, panic, low mood, or intrusive thoughts, do not leave it unattended. Recovery begins with one calm conversation.',
      clinicLabel: 'Clinical Practice',
      clinicDetail: 'Shox MED Private Clinic · By appointment',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      directChannelsLabel: 'Direct channels',
      confidentialityTitle: 'Zero third-party form storage',
      confidentialityBody:
        'This consultation form never stores your personal notes on external servers—it formats your message privately in your browser and opens your chosen Telegram, WhatsApp, or email app directly.',
      formTitle: 'Prepare your consultation message',
      topicLabel: 'What brings you here?',
      otherTopic: 'Another mental health concern',
      channelLabel: 'Preferred direct channel',
      channels: [
        { id: 'telegram', label: 'Telegram' },
        { id: 'whatsapp', label: 'WhatsApp' },
        { id: 'email', label: 'Email' },
      ],
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Aziz',
      phoneInputLabel: 'Phone number',
      phonePlaceholder: '+998 90 123 45 67',
      phoneHint: 'Used only to confirm your appointment window',
      noteLabel: 'Brief note (optional)',
      notePlaceholder: 'Share how long symptoms have been present or a preferred time to speak',
      submitLabel: 'Prepare direct message',
      privacyNote: 'Mental health is personal space. Every inquiry is met with discretion and respect.',
      validationName: 'Please enter your name so we know how to address you.',
      validationPhone: 'Please enter a valid phone number (at least 9 digits).',
      readyBanner: 'Your message is ready. Use the direct button below to send it:',
      openDirectPrefix: 'Continue in',
      callInstead: 'Or call directly',
    },
    footer: {
      roleLine: 'Psychiatrist · Shox MED Clinic · Assistant Lecturer in Pharmacology, Andijan State Medical Institute',
      emergencyNotice:
        'Information on this website is educational and does not replace an in-person clinical evaluation. In an acute medical or psychiatric emergency in Uzbekistan, call 103 immediately.',
      llmsLabel: 'Structured AI / Research Profile (llms.txt)',
      rights: 'All rights reserved.',
    },
  },
};
