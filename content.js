// Everything you'd want to edit is in this file.
const CONTACT_URL = 'https://github.com/Mohammadsalehraftari';

const TEXT = {
  en: { logo:'Idea jar', title:'Small ideas, growing slowly.', intro:"I'm a college student who wants to build things. These are the ideas I'm thinking about.",
        cta:'See the ideas', heading:'In the jar', search:'Search ideas', all:'All', thought:'Just a thought', exploring:'Exploring', building:'Building',
        empty:'No ideas match yet.', aboutTitle:'Say hello', about:'Have a thought about one of these? I would love to hear it.', contact:'Find me on GitHub', close:'Close' },
  fa: { logo:'شیشهٔ ایده', title:'ایده‌های کوچک، آرام بزرگ می‌شوند.', intro:'دانشجو هستم و دوست دارم چیز بسازم. این‌ها ایده‌هایی است که به آن‌ها فکر می‌کنم.',
        cta:'دیدن ایده‌ها', heading:'داخل شیشه', search:'جستجوی ایده', all:'همه', thought:'فقط یک فکر', exploring:'در حال بررسی', building:'در حال ساخت',
        empty:'ایده‌ای پیدا نشد.', aboutTitle:'سلام کن', about:'نظری دربارهٔ یکی از این‌ها داری؟ خوشحال می‌شوم بشنوم.', contact:'من در گیت‌هاب', close:'بستن' }
};

// These are EXAMPLES. Replace them with your own ideas.
// stage: 'thought', 'exploring' or 'building'
const IDEAS = [
  { stage:'thought',
    en:{ name:'Example: Study buddy', short:'Find someone to study with tonight.', more:'Who has this problem? How do they solve it today? What is the smallest version you could test?' },
    fa:{ name:'نمونه: همدرس', short:'امشب یک نفر برای درس خواندن پیدا کن.', more:'چه کسی این مشکل را دارد؟ الان چطور حلش می‌کند؟ کوچک‌ترین نسخه‌ای که می‌شود امتحان کرد چیست؟' } },
  { stage:'exploring',
    en:{ name:'Example: Leftover share', short:'Pass on extra food before it goes to waste.', more:'A simple board where students post spare meals nearby.' },
    fa:{ name:'نمونه: غذای اضافه', short:'غذای اضافه را پیش از دور ریختن به دیگری بده.', more:'یک تابلوی ساده که دانشجوها غذای اضافهٔ خود را در آن اعلام کنند.' } },
  { stage:'building',
    en:{ name:'Example: Letter maker', short:'Turn a few memories into a little web page.', more:'For someone you love, on a night that matters.' },
    fa:{ name:'نمونه: نامه‌ساز', short:'چند خاطره را به یک صفحهٔ کوچک تبدیل کن.', more:'برای کسی که دوستش داری، در شبی که مهم است.' } }
];
