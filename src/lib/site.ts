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
  },
} as const;

export { site };
