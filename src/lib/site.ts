import site from '../data/site.json';

export type Lang = 'ar' | 'en';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link that respects the deploy base path. Pass paths like "/projects/". */
export function u(path: string): string {
  return `${BASE}${path}`;
}

/** Path for a page in a given language. */
export function lp(lang: Lang, path: string): string {
  return u(lang === 'en' ? `/en${path}` : path);
}

/** WhatsApp link with a prefilled Arabic message (the studio replies in Arabic either way). */
export function wa(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general: 'السلام عليكم، حاب أستفسر عن تصميم بيت.',
  project: (num: string) => `السلام عليكم، شفت مشروع رقم ${num} بموقعكم وحاب أستفسر عن تصميم بيتي.`,
  dream: (num: string) => `السلام عليكم، شفت مشروع ${num} وحاب أصمم بيتي معاكم.`,
  service: (title: string) => `السلام عليكم، حاب أستفسر عن خدمة ${title}.`,
};

export const typeLabels = {
  villa: { ar: 'فلل', en: 'Villas' },
  interior: { ar: 'تصميم داخلي', en: 'Interior' },
  renovation: { ar: 'ترميم وتعديل', en: 'Renovation' },
  inspect: { ar: 'فحص', en: 'Inspection' },
} as const;

export const statusLabels = {
  design: { ar: 'تصميم', en: 'Design' },
  'under-construction': { ar: 'قيد التنفيذ', en: 'Under construction' },
  built: { ar: 'منفذ', en: 'Built' },
} as const;

export const t = {
  ar: {
    nav: { home: 'الرئيسية', projects: 'مشاريعنا', services: 'خدماتنا', about: 'من نحن', contact: 'تواصل معنا' },
    switchLang: 'English',
    whatsappCta: 'كلمنا واتساب',
    heroTitle: 'نصمم بيتك على قد أرضك واحتياجك',
    heroLead: 'استوديو تصميم معماري كويتي متخصص بالقسائم السكنية. نوازن بين الجمال والوظيفة وراحة الاستخدام.',
    seeProjects: 'شوف مشاريعنا',
    featured: 'مختارات من مشاريعنا',
    allProjects: 'كل المشاريع',
    all: 'الكل',
    servicesTitle: 'خدماتنا',
    soon: 'قريباً',
    deliverables: 'شنو تستلم',
    howTitle: 'شلون نشتغل',
    how: [
      { t: 'تواصل', d: 'ترسل لنا مساحة الأرض والمنطقة واحتياجك بالواتساب.' },
      { t: 'استبيان واتفاق', d: 'تعبي استبيان العائلة، ونرسل لك عرض السعر ونتفق.' },
      { t: 'تصميم ونقاش', d: 'نطلع لك أكثر من بديل ونناقشها معك لين نوصل للأفضل.' },
      { t: 'تسليم', d: 'تستلم اللوحات جاهزة، ونكمل معك لين الموافقات وبداية التنفيذ.' },
    ],
    remote: 'كل اجتماعاتنا عن بعد بالواتساب والاتصال، وين ما كنت.',
    plot: 'مساحة الأرض',
    floors: 'الأدوار',
    area: 'المنطقة',
    status: 'الحالة',
    year: 'السنة',
    sqm: 'م²',
    noProjects: 'المشاريع بتنزل هني قريب.',
    askAbout: 'تبي تصميم مثل هذا؟',
    contactTitle: 'تواصل معنا',
    contactLead: 'أسرع طريقة توصل لنا هي الواتساب. ارسل لنا مساحة أرضك والمنطقة ونرد عليك.',
    aboutTitle: 'من نحن',
    founders: 'المؤسسين',
    countries: 'اشتغلنا في',
    rights: 'جميع الحقوق محفوظة',
    video: 'شاهد الفيديو',
    filterHint: 'اختر مساحة أرضك وشوف بيوت على نفس المقاس',
    filterLabel: 'تصفية المشاريع حسب المساحة',
    filters: { all: 'الكل', p400: '400 م²', p500: '\u2066500–600\u2069 م²', p800: '800 م² وأكثر', gulf: 'الخليج' },
    withPlan: 'مع المخطط',
    faqTitle: 'أسئلة تتكرر',
    faq: [
      { q: 'كم ياخذ التصميم؟', a: 'الباقة المتكاملة تاخذ تقريباً من شهرين إلى ثلاثة أشهر، حسب سرعة النقاش والاعتمادات.' },
      { q: 'شنو أرسل لكم عشان نبدأ؟', a: 'مساحة الأرض والمنطقة، وإذا عندك مخطط قديم أو أفكار ارسلها بعد. بعدها نرسل لك استبيان العائلة.' },
      { q: 'تتابعون معاي الموافقات؟', a: 'إي، نتعاون مع مكتب هندسي لباقي المخططات ونكمل معك لين الموافقات وبداية التنفيذ.' },
      { q: 'أقدر أشتغل معاكم وأنا برا الكويت؟', a: 'كل اجتماعاتنا عن بعد بالواتساب والاتصال، واشتغلنا لعملاء في الكويت والخليج.' },
      { q: 'كم التكلفة؟', a: 'تعتمد على الخدمة ومساحة الأرض. نرسل لك عرض سعر واضح بعد ما نعرف احتياجك.' },
    ],
    ctaHome: 'تبي تصميم على مقاس أرضك؟',
    sliderHint: 'اسحب وشوف البيت بالنهار والليل',
    day: 'نهار',
    night: 'ليل',
    storyTitle: 'القصة',
    storyNeed: 'شنو طلبت العائلة:',
    storySolution: 'شلون حلّيناها:',
    planTitle: 'الدور الأرضي من فوق',
    planNote: 'توزيع الدور الأرضي بالأثاث، بدون مقاسات',
    planTitleFirst: 'الدور الأول من فوق',
    planNoteFirst: 'توزيع الدور الأول بالأثاث، بدون مقاسات',
    dreamCta: 'صمّم بيت أحلامك معنا',
    galleryTitle: 'الصور',
    galleryHint: 'اسحب يمين ويسار، واضغط على أي صورة تكبر',
    close: 'إغلاق',
    similarTitle: (m2: string) => `بيوت ثانية على ${m2}`,
    similarGulf: 'بيوت ثانية في الخليج',
    ctaPlot: (m2: string) => `عندك أرض ${m2}؟`,
    ctaPlotLead: 'ارسل لنا المنطقة ونرسل لك شلون نبدأ',
    aboutProject: (num: string) => `كلمنا واتساب عن مشروع ${num}`,
  },
  en: {
    nav: { home: 'Home', projects: 'Projects', services: 'Services', about: 'About', contact: 'Contact' },
    switchLang: 'العربية',
    whatsappCta: 'WhatsApp us',
    heroTitle: 'Homes designed around your plot and your family',
    heroLead: 'A Kuwaiti architecture studio focused on private residential plots, balancing beauty, function and everyday comfort.',
    seeProjects: 'See our projects',
    featured: 'Selected projects',
    allProjects: 'All projects',
    all: 'All',
    servicesTitle: 'Services',
    soon: 'Coming soon',
    deliverables: 'What you receive',
    howTitle: 'How we work',
    how: [
      { t: 'Reach out', d: 'Send us your plot size, area and needs on WhatsApp.' },
      { t: 'Brief and agreement', d: 'You fill in our family questionnaire, we send a quote and agree.' },
      { t: 'Design and discussion', d: 'We develop several options and refine them with you.' },
      { t: 'Delivery', d: 'You receive the drawings, and we support you through approvals and the start of construction.' },
    ],
    remote: 'All our meetings are remote, by WhatsApp and phone, wherever you are.',
    plot: 'Plot size',
    floors: 'Floors',
    area: 'Area',
    status: 'Status',
    year: 'Year',
    sqm: 'm²',
    noProjects: 'Projects are coming here soon.',
    askAbout: 'Want a design like this?',
    contactTitle: 'Contact',
    contactLead: 'WhatsApp is the fastest way to reach us. Send your plot size and area and we will get back to you.',
    aboutTitle: 'About',
    founders: 'Founders',
    countries: 'We have worked in',
    rights: 'All rights reserved',
    video: 'Watch the video',
    filterHint: 'Pick your plot size and see homes on the same size',
    filterLabel: 'Filter projects by plot size',
    filters: { all: 'All', p400: '400 m²', p500: '500–600 m²', p800: '800+ m²', gulf: 'Gulf' },
    withPlan: 'with plan',
    faqTitle: 'Common questions',
    faq: [
      { q: 'How long does the design take?', a: 'The full package takes about two to three months, depending on discussions and approvals.' },
      { q: 'What do I send you to start?', a: 'Your plot size and area, plus any old plan or ideas you have. Then we send you our family questionnaire.' },
      { q: 'Do you follow up on approvals?', a: 'Yes. We work with an engineering office on the remaining drawings and stay with you through approvals and the start of construction.' },
      { q: 'Can I work with you from outside Kuwait?', a: 'All our meetings are remote, by WhatsApp and phone, and we have clients across Kuwait and the Gulf.' },
      { q: 'How much does it cost?', a: 'It depends on the service and plot size. We send a clear quote once we know what you need.' },
    ],
    ctaHome: 'Want a design that fits your plot?',
    sliderHint: 'Drag to see the house by day and by night',
    day: 'Day',
    night: 'Night',
    storyTitle: 'The story',
    storyNeed: 'What the family asked for:',
    storySolution: 'How we solved it:',
    planTitle: 'Ground floor from above',
    planNote: 'Furnished ground-floor layout, without dimensions',
    planTitleFirst: 'First floor from above',
    planNoteFirst: 'Furnished first-floor layout, without dimensions',
    dreamCta: 'Design your dream home with us',
    galleryTitle: 'Gallery',
    galleryHint: 'Swipe, and tap any image to enlarge it',
    close: 'Close',
    similarTitle: (m2: string) => `More homes on ${m2}`,
    similarGulf: 'More homes in the Gulf',
    ctaPlot: (m2: string) => `Have a ${m2} plot?`,
    ctaPlotLead: 'Send us the area and we will tell you how we start',
    aboutProject: (num: string) => `WhatsApp us about project ${num}`,
  },
} as const;

export { site };
