/* ============================================================
   Sou mart — store config, icons, categories
   Prices are placeholders in EGP until the owner sends final ones.
   ============================================================ */

const STORE = {
  name: 'Sou mart',
  whatsapp: '201008438810',
  vodafoneCash: '',
  email: '',
  instagram: '#',
  tiktok: '#',
  telegram: '#',
  couponCodes: { SOU10: 0.10, WELCOME15: 0.15 },
  freeSetup: 0
};

/* أسعار الصرف المعلنة — تُحدَّث من هنا. المصدر: open.er-api.com بتاريخ 22 ديسمبر 2026 */
const FX = {
  base: 'EGP',
  updated: '2026-12-22',
  source: 'open.er-api.com',
  perUSD: { EGP: 53.93, SAR: 3.75, AED: 3.6725, USD: 1 }
};

const ICONS = {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
  video: '<rect x="2" y="5" width="15" height="14" rx="4"/><polygon points="17 10 22 7 22 17 17 14"/>',
  comment: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-4-1L3 21l1.9-4.4a8.4 8.4 0 0 1-1-4A8.4 8.4 0 0 1 12.5 3h.5a8.4 8.4 0 0 1 8 8z"/>',
  broadcast: '<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8"/><path d="M18.4 18.4a9 9 0 0 0 0-12.8"/><path d="M2.8 2.8a13 13 0 0 0 0 18.4"/><path d="M21.2 21.2a13 13 0 0 0 0-18.4"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/>',
  crown: '<path d="M2 18h20l-2-11-5 4-3-6-3 6-5-4-2 11z"/>',
  share: '<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="m8.4 10.7 7.2-3.4M8.4 13.3l7.2 3.4"/>',
  rocket: '<path d="M5 15c-1 3-1 5-1 5s2 0 5-1"/><path d="M9 14 5 10a10 10 0 0 1 9-7c1 0 2 1 2 2a10 10 0 0 1-7 9z"/><circle cx="14" cy="9" r="1.4"/>',
  palette: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  code: '<path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9"/><path d="M12 8v13"/><path d="M12 8S9.5 3.2 7.2 5.1C5.2 6.8 7.6 8 12 8zM12 8s2.5-4.8 4.8-2.9C18.8 6.8 16.4 8 12 8z"/>',
  at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  briefcase: '<rect x="2" y="7" width="20" height="13" rx="2.5"/><path d="M9 7V5.5A2.5 2.5 0 0 1 11.5 3h1A2.5 2.5 0 0 1 15 5.5V7"/><path d="M2 12h20"/>',
  puzzle: '<path d="M9 3h6v2.5a2.5 2.5 0 1 0 5 0H21v6h-2.5a2.5 2.5 0 1 0 0 5H21v6h-6v-2.5a2.5 2.5 0 1 0-5 0V22H4v-6h2.5a2.5 2.5 0 1 0 0-5H4V5h5z"/>',
  bolt: '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  wallet: '<rect x="2" y="6" width="20" height="14" rx="3"/><path d="M2 10h20"/><circle cx="17" cy="15" r="1.4"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="4" height="7" rx="2"/><rect x="18" y="14" width="4" height="7" rx="2"/><path d="M20 21v.5a2.5 2.5 0 0 1-2.5 2.5H13"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  star: '<path d="m12 3 2.8 5.9 6.2.9-4.5 4.4 1.1 6.3L12 17.6 6.4 20.5l1.1-6.3L3 9.8l6.2-.9L12 3z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cart: '<circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  whatsapp: '<path d="M20 12a8 8 0 0 1-11.9 7L4 20l1-4.1A8 8 0 1 1 20 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1.2-.6 1.2-1.2l-1.6-.9-1 1a5.6 5.6 0 0 1-2.4-2.4l1-1-.9-1.6c-.6 0-1.8.6-1.8 1.6z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
  key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5.4"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.1" cy="6.9" r=".9"/>',
  x: '<path d="M3.5 3h4.2l5 6.4L17.4 3H21l-6.9 8.4L21 21h-4.2l-5.3-6.8L5.6 21H2l7.3-8.9z"/>',
  tiktok: '<circle cx="8.4" cy="17.4" r="2.9"/><path d="M11.3 17.4V4.6c2.1 2.3 4.1 3.1 6.5 3.2"/>',
  youtube: '<rect x="2.4" y="5.6" width="19.2" height="12.8" rx="4.2"/><path d="m10.6 9.4 5.2 2.6-5.2 2.6z"/>',
  telegram: '<path d="M21 3.6 2.9 10.4l6 2.1 2.1 6 3.2-4 4.6 2.9z"/><path d="m8.9 12.5 8.4-5.6-6.3 8.4"/>',
  facebook: '<rect x="3" y="3" width="18" height="18" rx="5.4"/><path d="M14.8 8.4h-1.6a1.6 1.6 0 0 0-1.6 1.6v2H10v2.4h1.6V21h2.5v-6.6h1.8l.4-2.4h-2.2V10c0-.4.3-.6.6-.6h1.5z"/>',
  badge: '<path d="M12 3l2.2 2.2 3.1-.4.4 3.1L20 10l-1.3 2.8L20 15.6l-2.3 2.1-.4 3.1-3.1-.4L12 22l-2.2-1.6-3.1.4-.4-3.1L4 15.6 5.3 12.8 4 10l2.3-2.1.4-3.1 3.1.4z"/><path d="m9.2 12.2 2 2 3.6-3.6"/>'
};

/* الكتالوج مقسّم زي تقسيمة مرجعية للمتاجر: سوشيال، نمو، تصميم، برمجة،
   باقات، يوزرات، خدمات مُدارة، ميزات مكمّلة، واشتراكات. */
const CATS = [
  { id: 'social', icon: 'share', grad: ['#3EC6FF', '#2A7FFF'],
    name: { ar: 'خدمات السوشيال ميديا', en: 'Social media services' },
    tag: { ar: 'مشاهدات وتفاعل', en: 'Views & engagement' },
    desc: { ar: 'مشاهدات ولايكات وتعليقات وبث مباشر ومشتركين لكل المنصات', en: 'Views, likes, comments, live viewers and subscribers for every platform' } },
  { id: 'grow', icon: 'rocket', grad: ['#F7EC06', '#FFBD0C'],
    name: { ar: 'زوّد متابعينك', en: 'Grow your followers' },
    tag: { ar: 'الأكثر طلبًا', en: 'Most ordered' },
    desc: { ar: 'باقات متابعين لكل المنصات، بضمان تعويض وبدون باسورد', en: 'Follower packs for every platform, refill guaranteed, no password' } },
  { id: 'design', icon: 'palette', grad: ['#9B6BFF', '#6C3DF4'],
    name: { ar: 'التصميم الجرافيكي', en: 'Graphic design' },
    tag: { ar: 'هوية بصرية', en: 'Branding' },
    desc: { ar: 'لوجو وهوية وقوالب سوشيال وتغليف، أسعار تبدأ من', en: 'Logos, brand identity, social templates and packaging' } },
  { id: 'web', icon: 'code', grad: ['#22D3EE', '#0E7490'],
    name: { ar: 'برمجة الويب', en: 'Web development' },
    tag: { ar: 'مواقع ومتاجر', en: 'Sites & stores' },
    desc: { ar: 'لاندنج ومتاجر ومواقع حجز وسيو، تسليم بمراحل واضحة', en: 'Landing pages, stores, booking sites and SEO, delivered in clear stages' } },
  { id: 'bundles', icon: 'gift', grad: ['#FF8A3D', '#F25C05'],
    name: { ar: 'باقات مميزة', en: 'Featured bundles' },
    tag: { ar: 'توفير', en: 'Save more' },
    desc: { ar: 'باقات مجمّعة بأقل من سعر الخدمات لحالها', en: 'Bundles priced below the services bought separately' } },
  { id: 'usernames', icon: 'at', grad: ['#FF5C8A', '#C2185B'],
    name: { ar: 'يوزرات حصرية', en: 'Premium usernames' },
    tag: { ar: 'حصري', en: 'Exclusive' },
    desc: { ar: 'يوزرات قصيرة ومميزة لمنصاتك مع نقل ملكية واضح', en: 'Short, memorable usernames with a clear transfer' } },
  { id: 'accounts', icon: 'key', grad: ['#60A5FA', '#1D4ED8'],
    name: { ar: 'الحسابات', en: 'Accounts' },
    tag: { ar: 'حسابات جاهزة', en: 'Ready accounts' },
    desc: { ar: 'حسابات إنستقرام وإكس وتيك توك جاهزة بمواصفات مكتوبة، وخدمة توثيق الحسابات', en: 'Ready Instagram, X and TikTok accounts with written specs, plus account verification' } },
  { id: 'services', icon: 'briefcase', grad: ['#818CF8', '#4338CA'],
    name: { ar: 'خدماتنا', en: 'Our services' },
    tag: { ar: 'إدارة شهرية', en: 'Monthly management' },
    desc: { ar: 'إدارة حسابات وحملات ومحتوى وتقارير بشكل شهري', en: 'Monthly account, campaign, content and reporting management' } },
  { id: 'features', icon: 'puzzle', grad: ['#34D399', '#059669'],
    name: { ar: 'ميزات تكمل مشروعك', en: 'Add-ons for your project' },
    tag: { ar: 'إضافات', en: 'Add-ons' },
    desc: { ar: 'دومين واستضافة وسيو وبوابة دفع وتحليلات ونسخ احتياطي', en: 'Domain, hosting, SEO, payment gateway, analytics and backups' } },
  { id: 'subs', icon: 'crown', grad: ['#FFD166', '#F59E0B'],
    name: { ar: 'اشتراكات', en: 'Subscriptions' },
    tag: { ar: 'بريميوم', en: 'Premium' },
    desc: { ar: 'اشتراكات شهرية جاهزة على حسابك أو إيميلك', en: 'Monthly premium subscriptions for your account' } }
];

const STATS = [
  { value: 12500, suffix: '+', label: { ar: 'طلب وصل', en: 'orders delivered' } },
  { value: 4800, suffix: '+', label: { ar: 'عميل يرجع لنا', en: 'repeat clients' } },
  { value: 4.9, suffix: '/5', decimals: 1, label: { ar: 'تقييم العملاء', en: 'client rating' } },
  { value: 24, suffix: '/7', label: { ar: 'دعم على واتساب', en: 'WhatsApp support' } }
];

const STEPS = [
  { icon: 'search', title: { ar: 'اختر الخدمة', en: 'Pick a service' }, text: { ar: 'تصفّح التصنيفات واختر الباقة اللي تناسب حسابك.', en: 'Browse the categories and pick the pack that fits your account.' } },
  { icon: 'user', title: { ar: 'اكتب الرابط', en: 'Add your link' }, text: { ar: 'حط رابط حسابك أو البوست في الحقل المخصص.', en: 'Drop the account or post link in the custom field.' } },
  { icon: 'wallet', title: { ar: 'ادفع محلياً', en: 'Pay locally' }, text: { ar: 'فودافون كاش أو إنستاباي، وبعدها نأكد لك الطلب.', en: 'Vodafone Cash or InstaPay, then we confirm the order.' } },
  { icon: 'bolt', title: { ar: 'استلم طلبك', en: 'Get it delivered' }, text: { ar: 'الطلب يبدأ في المدة المكتوبة، ونتابع معك لين يخلص.', en: 'Delivery starts at the stated time and we follow up until it is done.' } }
];

const FEATURES = [
  { icon: 'bolt', title: { ar: 'تسليم سريع', en: 'Fast delivery' }, text: { ar: 'أغلب الخدمات تبدأ خلال 30 دقيقة من تأكيد الدفع.', en: 'Most services start within 30 minutes of payment.' } },
  { icon: 'shield', title: { ar: 'ضمان تعويض', en: 'Refill guarantee' }, text: { ar: 'إذا قلّ العدد في فترة الضمان نعوّضه لك مجاناً.', en: 'If the count drops within the window, we refill free.' } },
  { icon: 'lock', title: { ar: 'بدون باسورد', en: 'No password' }, text: { ar: 'نطلب رابط الحساب بس. ما نطلب باسورد أبداً.', en: 'We only need the account link. Never your password.' } },
  { icon: 'wallet', title: { ar: 'دفع محلي', en: 'Local payment' }, text: { ar: 'فودافون كاش وإنستاباي، والأسعار بالجنيه المصري.', en: 'Vodafone Cash and InstaPay, priced in EGP.' } },
  { icon: 'headset', title: { ar: 'دعم عربي', en: 'Arabic support' }, text: { ar: 'دعم بالعربي والإنجليزي طول أيام الأسبوع.', en: 'Support in Arabic and English, all week.' } },
  { icon: 'refresh', title: { ar: 'استبدال الاشتراكات', en: 'Subscription replacement' }, text: { ar: 'إذا انقفل حساب الاشتراك في أول 7 أيام نستبدله أو نرجّع المبلغ.', en: 'If a subscription account closes in the first 7 days we replace or refund.' } }
];


const TESTIMONIALS = [
  { name: { ar: 'منة ع.', en: 'Mena A.' }, city: { ar: 'القاهرة', en: 'Cairo' }, stars: 5,
    text: { ar: 'طلبت 5000 متابع لتيك توك ووصلوا أقل من يوم. الفرق في الوصول كان واضح جدًا.', en: 'Ordered 5k TikTok followers, delivered in under a day. The reach difference was obvious.' } },
  { name: { ar: 'أحمد س.', en: 'Ahmed S.' }, city: { ar: 'الإسكندرية', en: 'Alexandria' }, stars: 5,
    text: { ar: 'أهم شي إنهم ما بيطلبوا باسورد. طلبت مرتين وكل مرة بيفتحوا معايا على واتساب.', en: 'Biggest thing is they never ask for a password. Ordered twice, WhatsApp support each time.' } },
  { name: { ar: 'نور خ.', en: 'Nour K.' }, city: { ar: 'الرياض', en: 'Riyadh' }, stars: 5,
    text: { ar: 'جربت اشتراك كانفا برو واشتغل على إيميلي على طول. السعر أرخص من الاشتراك المباشر.', en: 'Tried Canva Pro and it worked on my email straight away. Cheaper than subscribing directly.' } },
  { name: { ar: 'كريم م.', en: 'Karim M.' }, city: { ar: 'دبي', en: 'Dubai' }, stars: 4,
    text: { ar: 'الخدمة زينة والتسليم في الوقت. حبيت إني أقدر أتابع حالة الطلب بالرسايل.', en: 'Good service and on-time delivery. Liked being able to track the order over messages.' } },
  { name: { ar: 'سارة ح.', en: 'Sara H.' }, city: { ar: 'المنصورة', en: 'Mansoura' }, stars: 5,
    text: { ar: 'التعليقات المخصصة طلعت طبيعية جدًا ومحدش حسّ إنها مدفوعة.', en: 'The custom comments looked completely natural, nobody could tell.' } },
  { name: { ar: 'يوسف ط.', en: 'Youssef T.' }, city: { ar: 'جدة', en: 'Jeddah' }, stars: 5,
    text: { ar: 'اتأخر الطلب مرة واحدة بس وعوّضوني بزيادة مجانية. تعامل محترم.', en: 'One order ran late and they compensated with a free top-up. Fair people.' } }
];

const FAQ = [
  { q: { ar: 'هل تحتاجون باسورد حسابي؟', en: 'Do I need to give you my password?' },
    a: { ar: 'لا. نحتاج رابط الحساب أو البوست بس، وهذا اللي تكتبه في الحقل المخصص عند الطلب.', en: 'No. We only need the account or post link, which you add in the custom field when ordering.' } },
  { q: { ar: 'الدفع كيف حالياً؟', en: 'How do I pay right now?' },
    a: { ar: 'فودافون كاش أو إنستاباي. بعد الطلب نأكد لك تفاصيل الدفع، والطلب يبدأ بعد تأكيد التحويل. الدفع بالكارت يكون متاح بعد إضافة بوابة الدفع.', en: 'Vodafone Cash or InstaPay. After ordering we confirm the payment details and start once the transfer is confirmed. Card payment comes after the payment gateway is added.' } },
  { q: { ar: 'إذا الخدمة قلّت أو انقفل الحساب؟', en: 'What if the count drops or an account closes?' },
    a: { ar: 'كل خدمة لها فترة ضمان مكتوبة في صفحتها. اشتراكات المواقع لها استبدال أو استرجاع إذا انقفل الحساب خلال 7 أيام من التفعيل.', en: 'Every service lists its guarantee window on its page. Subscription accounts are replaced or refunded if they close within 7 days of activation.' } },
  { q: { ar: 'تخدمون أي دول؟', en: 'Which countries do you serve?' },
    a: { ar: 'مصر والخليج وكل الدول العربية وكذلك عملاء أجانب. الأسعار بالجنيه المصري والدفع المحلي متاح لمصر.', en: 'Egypt, the Gulf, all Arab countries and international clients. Prices are in EGP and local payment is available for Egypt.' } },
  { q: { ar: 'الطلب ياخذ كم؟', en: 'How long does an order take?' },
    a: { ar: 'مدة البدء مكتوبة على كل خدمة (من 10 دقائق لـ24 ساعة)، ومدة التنفيذ تختلف حسب الكمية.', en: 'Start time is listed on each service (10 minutes to 24 hours); full delivery depends on the quantity.' } }
];


/* Sou mart — service catalog (social, growth, subscriptions) */

const LINK_FIELD = {
  label: { ar: 'رابط الحساب أو اليوزر', en: 'Account link or username' },
  placeholder: { ar: 'مثال: https://instagram.com/username أو @username', en: 'e.g. https://instagram.com/username or @username' },
  type: 'text'
};
const POST_FIELD = {
  label: { ar: 'رابط الفيديو أو البوست', en: 'Post or video link' },
  placeholder: { ar: 'الصق رابط الفيديو أو البوست المطلوب', en: 'Paste the link to the post or video' },
  type: 'text'
};
const CHANNEL_FIELD = {
  label: { ar: 'رابط القناة', en: 'Channel link' },
  placeholder: { ar: 'مثال: https://youtube.com/@channel', en: 'e.g. https://youtube.com/@channel' },
  type: 'text'
};
const TG_FIELD = {
  label: { ar: 'يوزر القناة أو رابطها', en: 'Channel username or link' },
  placeholder: { ar: 'مثال: @channelname', en: 'e.g. @channelname' },
  type: 'text'
};
const ACCOUNT_FIELD = {
  label: { ar: 'الإيميل أو اسم المستخدم للاشتراك', en: 'Email or username for the subscription' },
  placeholder: { ar: 'الإيميل اللي هيتم تفعيل الاشتراك عليه', en: 'The email the subscription will be activated on' },
  type: 'email'
};

const SERVICES = [
  /* ---------------- followers ---------------- */
  { id: 'ig-followers-1k', cat: 'grow', icon: 'instagram',
    title: { ar: '1000 متابع انستجرام — جودة عالية', en: '1,000 Instagram followers — high quality' },
    price: 120, old: 150, sold: 1240, rating: 4.9, speed: { ar: 'يبدأ خلال 0–30 دقيقة', en: 'Starts in 0–30 min' },
    refill: { ar: 'ضمان تعويض 30 يوم', en: '30-day refill guarantee' },
    desc: { ar: ['متابعين بصور شخصية وبوستات حقيقية', 'بدون باسورد — رابط الحساب فقط', 'تسليم متدرج آمن على الحساب', 'ضمان تعويض إذا قلّ العدد'],
            en: ['Profiles with photos and real posts', 'No password needed — link only', 'Safe drip-feed delivery', 'Free refill if the count drops'] },
    field: LINK_FIELD },

  { id: 'ig-followers-5k', cat: 'grow', icon: 'instagram', featured: true,
    title: { ar: '5000 متابع انستجرام — باقة النمو', en: '5,000 Instagram followers — growth pack' },
    price: 600, old: 750, sold: 860, rating: 4.9, speed: { ar: 'يبدأ خلال 0–30 دقيقة', en: 'Starts in 0–30 min' },
    refill: { ar: 'ضمان تعويض 30 يوم', en: '30-day refill guarantee' },
    desc: { ar: ['أفضل سعر للمتابع في المتجر', 'متابعين عرب وأجانب حسب طلبك', 'تسليم متدرج على 24–48 ساعة', 'ضمان تعويض إذا قلّ العدد'],
            en: ['Best price per follower in the store', 'Arab or international audience, your choice', 'Drip delivery over 24–48h', 'Free refill if the count drops'] },
    field: LINK_FIELD },

  { id: 'tt-followers-1k', cat: 'grow', icon: 'tiktok',
    title: { ar: '1000 متابع تيك توك', en: '1,000 TikTok followers' },
    price: 120, old: 150, sold: 2110, rating: 4.8, speed: { ar: 'يبدأ خلال 0–15 دقيقة', en: 'Starts in 0–15 min' },
    refill: { ar: 'ضمان تعويض 14 يوم', en: '14-day refill guarantee' },
    desc: { ar: ['متابعين نشطين يرفعوا وصول الفيديوهات', 'مناسب لحسابات جديدة', 'بدون باسورد', 'دعم عربي على واتساب'],
            en: ['Active followers that lift video reach', 'Works on new accounts', 'No password', 'Arabic support on WhatsApp'] },
    field: LINK_FIELD },

  { id: 'fb-followers-1k', cat: 'grow', icon: 'facebook',
    title: { ar: '1000 متابع فيسبوك', en: '1,000 Facebook followers' },
    price: 140, old: 175, sold: 430, rating: 4.7, speed: { ar: 'يبدأ خلال 1–3 ساعات', en: 'Starts in 1–3 hours' },
    refill: { ar: 'ضمان تعويض 14 يوم', en: '14-day refill guarantee' },
    desc: { ar: ['متابعين لصفحتك الشخصية أو بيزنس', 'ينفع مع صفحات جديدة', 'بدون صلاحيات على الصفحة', 'تسليم متدرج'],
            en: ['Followers for a personal or business page', 'Works on new pages', 'No admin access required', 'Drip delivery'] },
    field: LINK_FIELD },

  { id: 'x-followers-1k', cat: 'grow', icon: 'x',
    title: { ar: '1000 متابع على X (تويتر)', en: '1,000 X (Twitter) followers' },
    price: 200, old: 250, sold: 190, rating: 4.6, speed: { ar: 'يبدأ خلال 1–6 ساعات', en: 'Starts in 1–6 hours' },
    refill: { ar: 'ضمان تعويض 14 يوم', en: '14-day refill guarantee' },
    desc: { ar: ['متابعين للحساب الشخصي أو البراند', 'مناسب للسوق الخليجي والعالمي', 'بدون باسورد', 'تقارير حالة على واتساب'],
            en: ['Followers for a personal or brand account', 'Good for Gulf and global audiences', 'No password', 'Status updates on WhatsApp'] },
    field: LINK_FIELD },

  /* ---------------- views ---------------- */
  { id: 'tt-views-10k', cat: 'social', icon: 'tiktok',
    title: { ar: '10,000 مشاهدة تيك توك', en: '10,000 TikTok views' },
    price: 60, old: 75, sold: 3120, rating: 4.9, speed: { ar: 'يبدأ خلال 0–10 دقايق', en: 'Starts in 0–10 min' },
    refill: { ar: 'تعويض إذا المشاهدات قلّت', en: 'Refill if views drop' },
    desc: { ar: ['مشاهدات سريعة ترفع الفيديو للـFYP', 'ينفع مع أي طول فيديو', 'بدون باسورد', 'تقدر تطلب أكتر من مرة على نفس الفيديو'],
            en: ['Fast views that push the video to FYP', 'Works with any video length', 'No password', 'Can be repeated on the same video'] },
    field: POST_FIELD },

  { id: 'yt-views-1k', cat: 'social', icon: 'youtube',
    title: { ar: '1000 مشاهدة يوتيوب', en: '1,000 YouTube views' },
    price: 90, old: 115, sold: 970, rating: 4.8, speed: { ar: 'يبدأ خلال 1–6 ساعات', en: 'Starts in 1–6 hours' },
    refill: { ar: 'تعويض 30 يوم', en: '30-day refill' },
    desc: { ar: ['مشاهدات محسوبة في يوتيوب ستوديو', 'مناسبة لبناء قناة جديدة', 'بدون باسورد', 'تسليم متدرج طبيعي'],
            en: ['Views counted in YouTube Studio', 'Great for building a new channel', 'No password', 'Natural drip delivery'] },
    field: POST_FIELD },

  { id: 'reels-views-5k', cat: 'social', icon: 'instagram',
    title: { ar: '5000 مشاهدة ريلز انستجرام', en: '5,000 Instagram Reels views' },
    price: 30, old: 40, sold: 1480, rating: 4.8, speed: { ar: 'يبدأ خلال 0–30 دقيقة', en: 'Starts in 0–30 min' },
    refill: { ar: 'تعويض 14 يوم', en: '14-day refill' },
    desc: { ar: ['مشاهدات ترفع ترتيب الريل في الاستكشاف', 'ينفع على الريلز والبوستات', 'بدون باسورد', 'دعم على واتساب طول الطلب'],
            en: ['Views that lift the Reel in Explore', 'Works on Reels and posts', 'No password', 'WhatsApp support during the order'] },
    field: POST_FIELD },

  { id: 'story-views-2k', cat: 'social', icon: 'instagram',
    title: { ar: '2000 مشاهدة ستوري', en: '2,000 story views' },
    price: 15, old: 20, sold: 640, rating: 4.7, speed: { ar: 'يبدأ خلال 0–30 دقيقة', en: 'Starts in 0–30 min' },
    refill: { ar: 'تعويض 7 أيام', en: '7-day refill' },
    desc: { ar: ['مشاهدات لكل ستوري في الحساب', 'ترفع شكل الحساب قدام المتابعين', 'بدون باسورد', 'مناسب للمتاجر والبراندات'],
            en: ['Views on every story in the account', 'Makes the profile look active', 'No password', 'Good for shops and brands'] },
    field: LINK_FIELD },

  /* ---------------- engagement ---------------- */
  { id: 'ig-likes-1k', cat: 'social', icon: 'instagram',
    title: { ar: '1000 لايك انستجرام', en: '1,000 Instagram likes' },
    price: 35, old: 45, sold: 2860, rating: 4.9, speed: { ar: 'يبدأ خلال 0–15 دقيقة', en: 'Starts in 0–15 min' },
    refill: { ar: 'تعويض 14 يوم', en: '14-day refill' },
    desc: { ar: ['لايكات من حسابات حقيقية الشكل', 'توزيع تدريجي طبيعي', 'بدون باسورد', 'تقدر تختار البوست اللي تحبه'],
            en: ['Likes from natural-looking accounts', 'Gradual, natural spread', 'No password', 'Pick any post you like'] },
    field: POST_FIELD },

  { id: 'ig-saves-500', cat: 'social', icon: 'instagram',
    title: { ar: '500 حفظ ومشاركة', en: '500 saves & shares' },
    price: 35, old: 45, sold: 380, rating: 4.8, speed: { ar: 'يبدأ خلال 0–30 دقيقة', en: 'Starts in 0–30 min' },
    refill: { ar: 'تعويض 14 يوم', en: '14-day refill' },
    desc: { ar: ['حفظ ومشاركة بيزودوا وصول البوست', 'مفيد للريلز والكاروسيل', 'بدون باسورد', 'مناسب لحملات البراند'],
            en: ['Saves and shares that lift post reach', 'Great for Reels and carousels', 'No password', 'Fits brand campaigns'] },
    field: POST_FIELD },

  { id: 'tt-likes-1k', cat: 'social', icon: 'tiktok',
    title: { ar: '1000 لايك تيك توك', en: '1,000 TikTok likes' },
    price: 35, old: 45, sold: 1120, rating: 4.8, speed: { ar: 'يبدأ خلال 0–15 دقيقة', en: 'Starts in 0–15 min' },
    refill: { ar: 'تعويض 14 يوم', en: '14-day refill' },
    desc: { ar: ['لايكات ترفع ترتيب الفيديو', 'ينفع مع أي فيديو', 'بدون باسورد', 'تسليم سريع'],
            en: ['Likes that improve video ranking', 'Works on any video', 'No password', 'Fast delivery'] },
    field: POST_FIELD },

  /* ---------------- subscribers ---------------- */
  { id: 'yt-subs-500', cat: 'social', icon: 'youtube',
    title: { ar: '500 مشترك يوتيوب', en: '500 YouTube subscribers' },
    price: 290, old: 365, sold: 220, rating: 4.7, speed: { ar: 'يبدأ خلال 1–12 ساعة', en: 'Starts in 1–12 hours' },
    refill: { ar: 'ضمان تعويض 30 يوم', en: '30-day refill guarantee' },
    desc: { ar: ['مشتركين دائمين على القناة', 'يساعدك توصل لشروط تحقيق الدخل', 'بدون باسورد', 'تسليم متدرج على 3–5 أيام'],
            en: ['Permanent channel subscribers', 'Helps you reach monetisation thresholds', 'No password', 'Drip delivery over 3–5 days'] },
    field: CHANNEL_FIELD },

  { id: 'yt-watchtime-1000', cat: 'social', icon: 'youtube',
    title: { ar: '1000 ساعة مشاهدة يوتيوب', en: '1,000 YouTube watch hours' },
    price: 250, old: 315, sold: 85, rating: 4.6, speed: { ar: 'يبدأ خلال 6–24 ساعة', en: 'Starts in 6–24 hours' },
    refill: { ar: 'ضمان تعويض 30 يوم', en: '30-day refill guarantee' },
    desc: { ar: ['ساعات مشاهدة حقيقية موزعة على فيديوهاتك', 'مطلوبة لشروط تحقيق الدخل', 'بدون باسورد', 'متابعة أسبوعية على واتساب'],
            en: ['Real watch hours spread across your videos', 'Meets monetisation requirements', 'No password', 'Weekly follow-up on WhatsApp'] },
    field: CHANNEL_FIELD },

  /* ---------------- comments ---------------- */
  { id: 'ig-comments-100', cat: 'social', icon: 'instagram',
    title: { ar: '100 تعليق مخصص', en: '100 custom comments' },
    price: 375, old: 470, sold: 310, rating: 4.8, speed: { ar: 'يبدأ خلال 1–6 ساعات', en: 'Starts in 1–6 hours' },
    refill: { ar: 'لا ينطبق', en: 'Not applicable' },
    desc: { ar: ['تعليقات عربية أو إنجليزية بلهجة تختارها', 'تكتبها إحنا إذا ما عندك قايمة', 'بدون باسورد', 'مناسبة للريلز والبوستات'],
            en: ['Arabic or English comments in your tone', 'We write them if you have no list', 'No password', 'Great for Reels and posts'] },
    field: POST_FIELD },

  { id: 'tt-comments-50', cat: 'social', icon: 'tiktok',
    title: { ar: '50 تعليق تيك توك', en: '50 TikTok comments' },
    price: 190, old: 240, sold: 270, rating: 4.7, speed: { ar: 'يبدأ خلال 1–6 ساعات', en: 'Starts in 1–6 hours' },
    refill: { ar: 'لا ينطبق', en: 'Not applicable' },
    desc: { ar: ['تعليقات قصيرة طبيعية على الفيديو', 'ترفع التفاعل ووقت المشاهدة', 'بدون باسورد', 'تقدر تبعت التعليقات بنفسك'],
            en: ['Short natural comments on the video', 'Lifts engagement and watch time', 'No password', 'You can send your own comment list'] },
    field: POST_FIELD },

  /* ---------------- live ---------------- */
  { id: 'live-viewers-500', cat: 'social', icon: 'broadcast',
    title: { ar: '500 مشاهد بث مباشر — ساعة', en: '500 live viewers — 1 hour' },
    price: 160, old: 200, sold: 145, rating: 4.6, speed: { ar: 'يبدأ مع بداية البث', en: 'Starts when you go live' },
    refill: { ar: 'تعويض إذا البث انقطع', en: 'Refill if the stream drops' },
    desc: { ar: ['مشاهدين متزامنين طول البث', 'ينفع على انستجرام وتيك توك ويوتيوب', 'بدون باسورد', 'تحجز الموعد قبل البث بـ24 ساعة'],
            en: ['Concurrent viewers for the whole stream', 'Works on Instagram, TikTok and YouTube', 'No password', 'Book the slot 24h before going live'] },
    field: POST_FIELD },

  { id: 'live-viewers-1000', cat: 'social', icon: 'broadcast',
    title: { ar: '1000 مشاهد بث مباشر — ساعة', en: '1,000 live viewers — 1 hour' },
    price: 325, old: 410, sold: 60, rating: 4.5, speed: { ar: 'يبدأ مع بداية البث', en: 'Starts when you go live' },
    refill: { ar: 'تعويض إذا البث انقطع', en: 'Refill if the stream drops' },
    soldOut: true,
    desc: { ar: ['مشاهدين متزامنين طول البث', 'مناسب للإطلاقات والعروض المباشرة', 'بدون باسورد', 'الحجز قبل الموعد بـ24 ساعة'],
            en: ['Concurrent viewers for the whole stream', 'Good for launches and live sales', 'No password', 'Book 24h ahead'] },
    field: POST_FIELD },

  /* ---------------- telegram ---------------- */
  { id: 'tg-members-1k', cat: 'social', icon: 'telegram',
    title: { ar: '1000 عضو تلجرام', en: '1,000 Telegram members' },
    price: 450, old: 565, sold: 520, rating: 4.7, speed: { ar: 'يبدأ خلال 0–6 ساعات', en: 'Starts in 0–6 hours' },
    refill: { ar: 'ضمان تعويض 30 يوم', en: '30-day refill guarantee' },
    desc: { ar: ['أعضاء للقناة أو الجروب', 'مناسب لقنوات العروض والأخبار', 'بدون صلاحيات على القناة', 'تسليم متدرج'],
            en: ['Members for a channel or group', 'Good for offers and news channels', 'No admin rights needed', 'Drip delivery'] },
    field: TG_FIELD },

  { id: 'tg-views-5k', cat: 'social', icon: 'telegram',
    title: { ar: '5000 مشاهدة بوست تلجرام', en: '5,000 Telegram post views' },
    price: 30, old: 40, sold: 390, rating: 4.7, speed: { ar: 'يبدأ خلال 0–30 دقيقة', en: 'Starts in 0–30 min' },
    refill: { ar: 'تعويض 14 يوم', en: '14-day refill' },
    desc: { ar: ['مشاهدات على بوستات القناة', 'ترفع ترتيب القناة في البحث', 'بدون صلاحيات', 'تقدر تختار البوست'],
            en: ['Views on channel posts', 'Improves channel search ranking', 'No admin rights', 'Pick the post'] },
    field: TG_FIELD },

  /* ---------------- subscriptions ---------------- */
  { id: 'sub-netflix-1m', cat: 'subs', icon: 'crown',
    title: { ar: 'اشتراك نتفليكس — شهر', en: 'Netflix subscription — 1 month' },
    price: 130, old: 190, sold: 410, rating: 4.5, speed: { ar: 'تفعيل خلال 1–6 ساعات', en: 'Activated in 1–6 hours' },
    refill: { ar: 'استبدال مجاني إذا الحساب انقفل خلال 7 أيام', en: 'Free replacement if the account closes within 7 days' },
    desc: { ar: ['اشتراك شهر كامل على إيميلك', 'بيتفعل على حسابك أو حساب جاهز حسب اختيارك', 'استبدال أو استرجاع إذا الحساب انقفل خلال 7 أيام', 'دعم على واتساب طول مدة الاشتراك'],
            en: ['A full month on your email', 'Activated on your account or a ready one, your pick', 'Replacement or refund if it closes within 7 days', 'WhatsApp support for the whole period'] },
    field: ACCOUNT_FIELD },

  { id: 'sub-spotify-3m', cat: 'subs', icon: 'crown',
    title: { ar: 'سبوتيفاي بريميوم — 3 شهور', en: 'Spotify Premium — 3 months' },
    price: 190, old: 280, sold: 330, rating: 4.6, speed: { ar: 'تفعيل خلال 1–6 ساعات', en: 'Activated in 1–6 hours' },
    refill: { ar: 'استبدال مجاني إذا الحساب انقفل خلال 7 أيام', en: 'Free replacement if the account closes within 7 days' },
    desc: { ar: ['بريميوم فردي بدون إعلانات', 'بيتفعل على إيميلك الشخصي', 'استبدال أو استرجاع إذا الحساب انقفل خلال 7 أيام', 'تقدر تجدد من المتجر بنفس السعر'],
            en: ['Individual premium, no ads', 'Activated on your own email', 'Replacement or refund if it closes within 7 days', 'Renew from the store at the same price'] },
    field: ACCOUNT_FIELD },

  { id: 'sub-shahid-1m', cat: 'subs', icon: 'crown',
    title: { ar: 'شاهد VIP — شهر', en: 'Shahid VIP — 1 month' },
    price: 110, old: 160, sold: 205, rating: 4.6, speed: { ar: 'تفعيل خلال 1–6 ساعات', en: 'Activated in 1–6 hours' },
    refill: { ar: 'استبدال مجاني إذا الحساب انقفل خلال 7 أيام', en: 'Free replacement if the account closes within 7 days' },
    desc: { ar: ['مشاهدة بدون إعلانات مع المحتوى الحصري', 'بيتفعل على إيميلك', 'استبدال أو استرجاع إذا الحساب انقفل خلال 7 أيام', 'دعم عربي على واتساب'],
            en: ['Ad-free viewing with exclusives', 'Activated on your email', 'Replacement or refund if it closes within 7 days', 'Arabic support on WhatsApp'] },
    field: ACCOUNT_FIELD },

  { id: 'sub-ytpremium-1m', cat: 'subs', icon: 'crown',
    title: { ar: 'يوتيوب بريميوم — شهر', en: 'YouTube Premium — 1 month' },
    price: 95, old: 140, sold: 260, rating: 4.5, speed: { ar: 'تفعيل خلال 1–6 ساعات', en: 'Activated in 1–6 hours' },
    refill: { ar: 'استبدال مجاني إذا الحساب انقفل خلال 7 أيام', en: 'Free replacement if the account closes within 7 days' },
    desc: { ar: ['بدون إعلانات مع تشغيل في الخلفية', 'بيتفعل على إيميلك أو حساب جوجل', 'استبدال أو استرجاع إذا الحساب انقفل خلال 7 أيام', 'تقدر تجدد شهريًا'],
            en: ['Ad-free with background play', 'Activated on your email or Google account', 'Replacement or refund if it closes within 7 days', 'Renew monthly'] },
    field: ACCOUNT_FIELD },

  { id: 'sub-canva-1m', cat: 'subs', icon: 'crown',
    title: { ar: 'كانفا برو — شهر', en: 'Canva Pro — 1 month' },
    price: 70, old: 110, sold: 480, rating: 4.7, speed: { ar: 'تفعيل خلال 1–3 ساعات', en: 'Activated in 1–3 hours' },
    refill: { ar: 'استبدال مجاني إذا الحساب انقفل خلال 7 أيام', en: 'Free replacement if the account closes within 7 days' },
    desc: { ar: ['كل قوالب برو والخطوط والمؤثرات', 'بيتفعل على إيميلك', 'استبدال أو استرجاع إذا الحساب انقفل خلال 7 أيام', 'مناسب لأصحاب المتاجر والمحتوى'],
            en: ['All Pro templates, fonts and effects', 'Activated on your email', 'Replacement or refund if it closes within 7 days', 'Great for shop owners and creators'] },
    field: ACCOUNT_FIELD }
];




/* Sou mart — catalog part 2: design, web, bundles, usernames, managed services, add-ons
   كل النصوص والأسعار من عندنا. الأسعار تقديرية وتُحدّث من هنا. */

/* رابط الحساب المشترك للباقات وخدمات الإدارة */
var LINK_FIELD_X = {
  label: { ar: 'رابط الحساب أو اليوزر', en: 'Account link or username' },
  placeholder: { ar: 'مثال: https://instagram.com/username أو @username', en: 'e.g. https://instagram.com/username or @username' },
  type: 'text'
};


const BRIEF_FIELD = {
  label: { ar: 'وصف المشروع', en: 'Project brief' },
  placeholder: { ar: 'اكتب المطلوب بالتفصيل: نوع المشروع، الهوية، المحتوى، أي مرجع يعجبك', en: 'Describe what you need: project type, identity, content, any reference you like' },
  type: 'textarea'
};
const EMAIL_FIELD = {
  label: { ar: 'إيميل التواصل', en: 'Contact email' },
  placeholder: { ar: 'الإيميل اللي نبعت عليه العرض والملفات', en: 'The email for the quote and files' },
  type: 'email'
};
const USER_FIELD = {
  label: { ar: 'اليوزر المطلوب', en: 'Username you want' },
  placeholder: { ar: 'اليوزر اللي تبيه، واكتب بديل إذا ما متاح', en: 'The username you want, plus a backup' },
  type: 'text'
};
const SITE_FIELD = {
  label: { ar: 'رابط الموقع أو الدومين', en: 'Site link or domain' },
  placeholder: { ar: 'مثال: myshop.com أو https://myshop.com', en: 'e.g. myshop.com or https://myshop.com' },
  type: 'text'
};

const CATALOG = [
  /* ---------------- design ---------------- */
  { id: 'ds-logo', cat: 'design', icon: 'palette', from: true,
    title: { ar: 'تصميم لوجو احترافي', en: 'Professional logo design' },
    price: 1200, old: 1600, sold: 210, rating: 4.9,
    speed: { ar: 'أول مسودة خلال 3 أيام عمل', en: 'First draft in 3 business days' },
    refill: { ar: '3 تعديلات مجانية', en: '3 free revisions' },
    desc: { ar: ['3 مقترحات مختلفة تختار منهم', 'ملفات مفتوحة PNG و SVG و PDF', 'ملكية كاملة للتصميم باسمك'],
            en: ['Three different concepts to choose from', 'Open files: PNG, SVG and PDF', 'Full ownership of the final design'] },
    delivery: { ar: 'التسليم 3–5 أيام عمل من استلام الوصف وتأكيد الدفع. كل مسودة ليها جولة تعديل، وبعد الاختيار النهائي نسلّم كل الملفات.', en: 'Delivered in 3–5 business days from the brief and payment. Each draft includes a revision round; final files are handed over after you pick.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'ds-brand', cat: 'design', icon: 'layers', from: true,
    title: { ar: 'هوية بصرية كاملة', en: 'Full brand identity' },
    price: 4500, old: 5800, sold: 64, rating: 4.8,
    speed: { ar: 'أول عرض خلال 5 أيام عمل', en: 'First presentation in 5 business days' },
    refill: { ar: 'جولتين تعديل', en: 'Two revision rounds' },
    desc: { ar: ['لوجو + ألوان + خطوط + استخدامات', 'دليل هوية PDF جاهز للمطبوعات', 'قوالب سوشيال بنفس الهوية'],
            en: ['Logo, colours, type and usage rules', 'A print-ready brand guide PDF', 'Social templates in the same identity'] },
    delivery: { ar: 'التسليم 10–14 يوم عمل على مراحل: بحث، اتجاه بصري، تصميم، دليل الهوية. نشتغل بتعديلات مجمّعة كل مرحلة عشان الوقت.', en: 'Delivered in 10–14 business days in stages: research, direction, design, brand guide. Revisions are collected per stage.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'ds-social', cat: 'design', icon: 'share', from: true,
    title: { ar: '10 قوالب سوشيال ميديا', en: '10 social media templates' },
    price: 900, old: 1200, sold: 148, rating: 4.7,
    speed: { ar: 'التسليم خلال 3 أيام عمل', en: 'Delivered in 3 business days' },
    refill: { ar: 'تعديلين مجانيين', en: 'Two free revisions' },
    desc: { ar: ['10 قوالب مربعة جاهزة للنشر', 'ملفات قابلة للتعديل على كانفا', 'مقاسات ستوري وريلز بعد'],
            en: ['Ten square templates ready to post', 'Editable Canva files', 'Story and Reels sizes included'] },
    delivery: { ar: 'التسليم 3 أيام عمل من استلام الوصف. القوالب بتتسلّم كملفات قابلة للتعديل وتقدر تستخدمها لعدد غير محدود من البوستات.', en: 'Delivered 3 business days after the brief, as editable files you can reuse for unlimited posts.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'ds-pack', cat: 'design', icon: 'gift', from: true,
    title: { ar: 'تصميم تغليف منتج', en: 'Product packaging design' },
    price: 1500, old: 2000, sold: 52, rating: 4.7,
    speed: { ar: 'أول مسودة خلال 4 أيام عمل', en: 'First draft in 4 business days' },
    refill: { ar: 'تعديلين مجانيين', en: 'Two free revisions' },
    desc: { ar: ['تصميم العلبة أو الكيس أو الملصق', 'ملف جاهز للمطبعة بحدود القص', 'نسخة موك-أب للعرض على العملاء'],
            en: ['Box, pouch or label design', 'Print-ready file with bleed and cut lines', 'A mock-up to show your customers'] },
    delivery: { ar: 'التسليم 5–7 أيام عمل. نحتاج مقاسات المنتج والمادة المطبوعة قبل البدء، والملف النهائي بيتسلّم بصيغة مطبعة.', en: 'Delivered in 5–7 business days. We need product dimensions and print material first; the final file is print-ready.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'ds-thumb', cat: 'design', icon: 'video', from: false,
    title: { ar: 'ثمبنيل يوتيوب (3 تصاميم)', en: 'YouTube thumbnail (3 designs)' },
    price: 450, old: 600, sold: 190, rating: 4.8,
    speed: { ar: 'التسليم خلال 48 ساعة', en: 'Delivered in 48 hours' },
    refill: { ar: 'تعديل مجاني', en: 'One free revision' },
    desc: { ar: ['3 تصاميم تختار منهم واحد', 'مقاس 1280×720 بجودة عالية', 'نص واضح يقرأ على الموبايل'],
            en: ['Three designs, pick one', '1280×720 at high quality', 'Text that stays readable on mobile'] },
    delivery: { ar: 'التسليم خلال 48 ساعة من استلام الوصف. تحتاج صورة أو لقطة من الفيديو وفكرة العنوان.', en: 'Delivered within 48 hours of the brief. We need an image or still from the video and the title idea.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  /* ---------------- web ---------------- */
  { id: 'wb-landing', cat: 'web', icon: 'code', from: true,
    title: { ar: 'لاندنج بيدج احترافية', en: 'Professional landing page' },
    price: 3500, old: 4500, sold: 96, rating: 4.9,
    speed: { ar: 'التسليم 7–10 أيام عمل', en: 'Delivered in 7–10 business days' },
    refill: { ar: 'جولتين تعديل + شهر دعم', en: 'Two revisions + one month of support' },
    desc: { ar: ['صفحة عربية RTL سريعة ومتوافقة مع الموبايل', 'فورم تواصل وواتساب وزر طلب', 'تحسين أساسي للسرعة والسيو'],
            en: ['Fast Arabic RTL page that works on mobile', 'Contact form, WhatsApp and an order button', 'Basic speed and SEO setup'] },
    delivery: { ar: 'التسليم 7–10 أيام عمل: تصميم للموافقة، بعدين بناء، بعدين نشر. نحتاج النصوص والصور منك قبل بدء البناء.', en: 'Delivered in 7–10 business days: design for approval, then build, then publish. We need your copy and images before the build starts.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'wb-store', cat: 'web', icon: 'cart', from: true,
    title: { ar: 'متجر إلكتروني كامل', en: 'Full online store' },
    price: 9000, old: 12000, sold: 41, rating: 4.8,
    speed: { ar: 'التسليم 3–4 أسابيع', en: 'Delivered in 3–4 weeks' },
    refill: { ar: 'شهرين دعم بعد التسليم', en: 'Two months of support after delivery' },
    desc: { ar: ['صفحات منتجات وسلة وطلب', 'لوحة إدارة للمخزون والأوردرات', 'ربط واتساب ودفع يدوي من الأول'],
            en: ['Product pages, cart and checkout', 'Admin panel for stock and orders', 'WhatsApp and manual payment from day one'] },
    delivery: { ar: 'التسليم 3–4 أسابيع على مراحل: تحليل، تصميم، بناء، تجربة، نشر. الدفع على 3 دفعات، وبوابة الدفع بتتضاف لما يكون عندك سجل تجاري.', en: 'Delivered in 3–4 weeks in stages: analysis, design, build, testing, launch. Paid in three instalments; the payment gateway is added once you have a commercial registration.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'wb-booking', cat: 'web', icon: 'clock', from: true,
    title: { ar: 'موقع حجز مواعيد', en: 'Appointment booking site' },
    price: 6500, old: 8000, sold: 28, rating: 4.7,
    speed: { ar: 'التسليم 2–3 أسابيع', en: 'Delivered in 2–3 weeks' },
    refill: { ar: 'شهر دعم بعد التسليم', en: 'One month of support after delivery' },
    desc: { ar: ['حجز بالمواعيد المتاحة تلقائيًا', 'تأكيد على واتساب أو إيميل', 'لوحة لعرض الحجوزات وإدارتها'],
            en: ['Automatic booking from open slots', 'WhatsApp or email confirmation', 'A dashboard to see and manage bookings'] },
    delivery: { ar: 'التسليم 2–3 أسابيع. نحتاج مواعيد العمل ومدة الخدمة وسياسة الإلغاء قبل البناء.', en: 'Delivered in 2–3 weeks. We need your working hours, service duration and cancellation policy before the build.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'wb-portfolio', cat: 'web', icon: 'user', from: false,
    title: { ar: 'موقع شخصي / بورتفوليو', en: 'Personal site / portfolio' },
    price: 2500, old: 3200, sold: 87, rating: 4.8,
    speed: { ar: 'التسليم 5–7 أيام عمل', en: 'Delivered in 5–7 business days' },
    refill: { ar: 'جولة تعديل + شهر دعم', en: 'One revision + one month of support' },
    desc: { ar: ['صفحة واحدة أنيقة لأعمالك', 'معرض صور وفيديو وسيرة', 'لينك جاهز للبيو'],
            en: ['One clean page for your work', 'Image, video and bio sections', 'A ready link for your bio'] },
    delivery: { ar: 'التسليم 5–7 أيام عمل. ابعت أعمالك ونبني عليها، والاستضافة المجانية كافية في الأول.', en: 'Delivered in 5–7 business days. Send your work and we build on it; free hosting is enough at the start.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'wb-speed', cat: 'web', icon: 'bolt', from: true,
    title: { ar: 'تحسين سرعة وصيانة موقع', en: 'Site speed & maintenance' },
    price: 800, old: 1100, sold: 133, rating: 4.7,
    speed: { ar: 'التسليم 3–5 أيام عمل', en: 'Delivered in 3–5 business days' },
    refill: { ar: 'شهر متابعة', en: 'One month of follow-up' },
    desc: { ar: ['تسريع التحميل وضغط الصور', 'إصلاح أخطاء وروابط مكسورة', 'نسخة احتياطية قبل أي تعديل'],
            en: ['Faster loading and compressed images', 'Broken links and errors fixed', 'A backup before any change'] },
    delivery: { ar: 'التسليم 3–5 أيام عمل. نشتغل على نسخة تجريبية وبناخد نسخة احتياطية قبل النشر.', en: 'Delivered in 3–5 business days, on a staging copy with a backup taken before publishing.' },
    field: SITE_FIELD, field2: EMAIL_FIELD },

  /* ---------------- bundles ---------------- */
  { id: 'bd-launch', cat: 'bundles', icon: 'rocket', from: false,
    title: { ar: 'باقة الانطلاقة — حساب جديد', en: 'Launch bundle — new account' },
    price: 900, old: 1250, sold: 176, rating: 4.9,
    speed: { ar: 'البدء خلال ساعة من تأكيد الدفع', en: 'Starts within an hour of payment' },
    refill: { ar: 'ضمان تعويض 30 يوم', en: '30-day refill guarantee' },
    desc: { ar: ['2000 متابع + 5000 مشاهدة + 300 لايك', 'مناسبة لحساب جديد على انستجرام أو تيك توك', 'تسليم متدرج على 3 أيام'],
            en: ['2,000 followers + 5,000 views + 300 likes', 'Fits a new Instagram or TikTok account', 'Drip delivery over 3 days'] },
    field: LINK_FIELD_X, field2: null },

  { id: 'bd-store', cat: 'bundles', icon: 'cart', from: true,
    title: { ar: 'باقة متجر جديد', en: 'New store bundle' },
    price: 6500, old: 8200, sold: 37, rating: 4.8,
    speed: { ar: 'التسليم 2–3 أسابيع', en: 'Delivered in 2–3 weeks' },
    refill: { ar: 'شهر دعم', en: 'One month of support' },
    desc: { ar: ['لاندنج بيدج + دومين واستضافة سنة', 'هوية مبسطة وقوالب سوشيال', 'ربط واتساب وتحليلات'],
            en: ['Landing page + a year of domain and hosting', 'A simple identity and social templates', 'WhatsApp and analytics hooked up'] },
    delivery: { ar: 'التسليم 2–3 أسابيع على مراحل. مناسبة لأول متجر بيبدأ يبيع أونلاين من غير بوابة دفع في الأول.', en: 'Delivered in 2–3 weeks in stages. Built for a first online shop that starts without a payment gateway.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'bd-content', cat: 'bundles', icon: 'palette', from: false,
    title: { ar: 'باقة محتوى شهر كامل', en: 'Full month of content' },
    price: 1800, old: 2400, sold: 92, rating: 4.7,
    speed: { ar: 'البدء خلال 48 ساعة', en: 'Starts within 48 hours' },
    refill: { ar: 'جولة تعديل على الباقة', en: 'One revision round on the pack' },
    desc: { ar: ['12 بوست بتصميم ونص جاهز للنشر', 'تقويم نشر شهري', 'كتابة الكابشن والهاشتاج'],
            en: ['Twelve designed posts with copy, ready to publish', 'A monthly posting calendar', 'Captions and hashtags written for you'] },
    delivery: { ar: 'التسليم على دفعتين خلال الشهر: النص الأول في أول أسبوع، والباقي بعد موافقتك على الاتجاه.', en: 'Delivered in two drops during the month: the first week, then the rest once you approve the direction.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'bd-growth30', cat: 'bundles', icon: 'rocket', from: false,
    title: { ar: 'باقة نمو 30 يوم', en: '30-day growth bundle' },
    price: 1400, old: 1900, sold: 118, rating: 4.8,
    speed: { ar: 'البدء خلال ساعة', en: 'Starts within an hour' },
    refill: { ar: 'ضمان تعويض 30 يوم', en: '30-day refill guarantee' },
    desc: { ar: ['توزيع مشاهدات ولايكات على 8 بوستات', 'متابعين موزعين على الشهر', 'متابعة أسبوعية على واتساب'],
            en: ['Views and likes spread over eight posts', 'Followers dripped across the month', 'Weekly follow-up on WhatsApp'] },
    field: LINK_FIELD_X, field2: null },

  { id: 'bd-brand-site', cat: 'bundles', icon: 'layers', from: true,
    title: { ar: 'باقة هوية + موقع', en: 'Identity + website bundle' },
    price: 5000, old: 6500, sold: 24, rating: 4.8,
    speed: { ar: 'التسليم 2–3 أسابيع', en: 'Delivered in 2–3 weeks' },
    refill: { ar: 'جولتي تعديل + شهر دعم', en: 'Two revisions + one month of support' },
    desc: { ar: ['لوجو وهوية بصرية كاملة', 'لاندنج بيدج بنفس الهوية', 'دليل استخدام الهوية على السوشيال'],
            en: ['Logo and full brand identity', 'A landing page in the same identity', 'A guide for using the identity on social'] },
    delivery: { ar: 'التسليم 2–3 أسابيع: الهوية الأول، بعدين الموقع عليها. نشتغل بمراجعة واحدة لكل مرحلة.', en: 'Delivered in 2–3 weeks: identity first, then the site built on it, with one review per stage.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  /* ---------------- usernames ---------------- */
  { id: 'un-ig', cat: 'usernames', icon: 'instagram', from: true,
    title: { ar: 'يوزر انستجرام قصير', en: 'Short Instagram username' },
    price: 8090, old: 10110, sold: 66, rating: 4.6,
    speed: { ar: 'النقل خلال 24–72 ساعة', en: 'Transferred in 24–72 hours' },
    refill: { ar: 'بديل إذا اليوزر اتحجز', en: 'A backup if it gets taken' },
    desc: { ar: ['يوزر من 5 لـ8 حروف بدون أرقام', 'نقل ملكية على الحساب مباشرة', 'تأكيد كتابي قبل النقل'],
            en: ['Five to eight letters, no numbers', 'Ownership moved straight to your account', 'Written confirmation before the transfer'] },
    delivery: { ar: 'بنأكد إتاحة اليوزر أول، وبعد الدفع بيتم النقل خلال 24–72 ساعة مع تأكيد على واتساب.', en: 'We confirm availability first; after payment the transfer happens within 24–72 hours with WhatsApp confirmation.' },
    field: USER_FIELD, field2: EMAIL_FIELD },

  { id: 'un-tt', cat: 'usernames', icon: 'tiktok', from: true,
    title: { ar: 'يوزر تيك توك مميز', en: 'Premium TikTok username' },
    price: 2880, old: 3600, sold: 44, rating: 4.5,
    speed: { ar: 'النقل خلال 24–72 ساعة', en: 'Transferred in 24–72 hours' },
    refill: { ar: 'بديل إذا اليوزر اتحجز', en: 'A backup if it gets taken' },
    desc: { ar: ['يوزر قصير وسهل الحفظ', 'مناسب للبراند أو الاسم الشخصي', 'تأكيد الإتاحة قبل الدفع'],
            en: ['Short and easy to remember', 'Good for a brand or personal name', 'Availability confirmed before payment'] },
    delivery: { ar: 'التأكيد قبل الدفع، والنقل خلال 24–72 ساعة بعد التحويل.', en: 'Confirmed before payment; transferred within 24–72 hours after it.' },
    field: USER_FIELD, field2: EMAIL_FIELD },

  { id: 'un-x', cat: 'usernames', icon: 'x', from: true,
    title: { ar: 'يوزر X (تويتر) نادر', en: 'Rare X (Twitter) handle' },
    price: 17230, old: 21540, sold: 21, rating: 4.6,
    speed: { ar: 'النقل خلال 48–96 ساعة', en: 'Transferred in 48–96 hours' },
    refill: { ar: 'بديل إذا اليوزر اتحجز', en: 'A backup if it gets taken' },
    desc: { ar: ['يوزر كلمة واحدة أو حروف قليلة', 'ينفع لبراند أو مشروع جديد', 'إثبات ملكية قبل وبعد النقل'],
            en: ['A single word or a few letters', 'Fits a brand or a new project', 'Ownership proof before and after transfer'] },
    delivery: { ar: 'التأكيد والنقل 48–96 ساعة. نرسل إثبات الملكية قبل البدء وبعد اكتمال النقل.', en: 'Confirmed and transferred in 48–96 hours, with ownership proof before and after.' },
    field: USER_FIELD, field2: EMAIL_FIELD },

  { id: 'un-tg', cat: 'usernames', icon: 'telegram', from: true,
    title: { ar: 'يوزر تلجرام قصير', en: 'Short Telegram username' },
    price: 2880, old: 3600, sold: 38, rating: 4.5,
    speed: { ar: 'النقل خلال 24–48 ساعة', en: 'Transferred in 24–48 hours' },
    refill: { ar: 'بديل إذا اليوزر اتحجز', en: 'A backup if it gets taken' },
    desc: { ar: ['يوزر قصير للقناة أو الحساب', 'مناسب لقناة عروض أو محتوى', 'تأكيد الإتاحة قبل الدفع'],
            en: ['A short username for a channel or account', 'Good for an offers or content channel', 'Availability confirmed before payment'] },
    delivery: { ar: 'التأكيد قبل الدفع، والنقل خلال 24–48 ساعة.', en: 'Confirmed before payment; transferred in 24–48 hours.' },
    field: USER_FIELD, field2: EMAIL_FIELD },

  { id: 'un-two', cat: 'usernames', icon: 'star', from: true,
    title: { ar: 'يوزر حرفين — أعلى فئة', en: 'Two-letter username — top tier' },
    price: 34460, old: 43080, sold: 9, rating: 4.7,
    speed: { ar: 'النقل خلال 72–120 ساعة', en: 'Transferred in 72–120 hours' },
    refill: { ar: 'بديل معتمد إذا ما متاح', en: 'An approved backup if unavailable' },
    desc: { ar: ['يوزر حرفين أو رقم واحد مميز', 'أعلى فئة في السوق وأقلها توفرًا', 'عقد بسيط يوضح النقل والملكية'],
            en: ['Two letters or a single premium digit', 'The scarcest tier in the market', 'A short agreement covering transfer and ownership'] },
    delivery: { ar: 'التأكيد والنقل 72–120 ساعة، مع عقد بسيط بيوضح خطوات النقل والملكية النهائية.', en: 'Confirmed and transferred in 72–120 hours with a short agreement covering the steps and final ownership.' },
    field: USER_FIELD, field2: EMAIL_FIELD },

  /* ---------------- managed services ---------------- */
  { id: 'sv-ig-manage', cat: 'services', icon: 'instagram', from: true,
    title: { ar: 'إدارة حساب انستجرام — شهر', en: 'Instagram account management — month' },
    price: 2500, old: 3200, sold: 58, rating: 4.8,
    speed: { ar: 'البدء خلال 3 أيام عمل', en: 'Starts within 3 business days' },
    refill: { ar: 'تقرير شهري + اجتماع', en: 'Monthly report + a call' },
    desc: { ar: ['12 بوست و8 ستوري بتصميم ونص', 'رد على الرسائل والتعليقات', 'تقرير شهري بأرقام الوصول والتفاعل'],
            en: ['Twelve posts and eight stories, designed and written', 'Replies to DMs and comments', 'A monthly report on reach and engagement'] },
    delivery: { ar: 'الاشتراك شهري، والبدء خلال 3 أيام عمل من استلام صلاحية الوصول. ما فيه باسورد: نشتغل بصلاحية منشئ محتوى أو بترسل الملفات جاهزة.', en: 'Monthly, starting within 3 business days of getting access. No password: we work with a content-creator role or you receive finished files.' },
    field: LINK_FIELD_X, field2: EMAIL_FIELD },

  { id: 'sv-tt-manage', cat: 'services', icon: 'tiktok', from: true,
    title: { ar: 'إدارة حساب تيك توك — شهر', en: 'TikTok account management — month' },
    price: 2200, old: 2800, sold: 47, rating: 4.7,
    speed: { ar: 'البدء خلال 3 أيام عمل', en: 'Starts within 3 business days' },
    refill: { ar: 'تقرير شهري', en: 'Monthly report' },
    desc: { ar: ['12 فيديو قصير بمونتاج وكتابة أفكار', 'نشر وتحسين الهاشتاجات', 'تحليل أداء الفيديوهات أسبوعيًا'],
            en: ['Twelve short videos, edited with hooks written', 'Publishing and hashtag tuning', 'Weekly performance analysis'] },
    delivery: { ar: 'شهري، والبدء خلال 3 أيام عمل. نحتاج تسجيل صوتي أو فيديو خام منك أسبوعيًا.', en: 'Monthly, starting in 3 business days. We need a weekly raw video or voice recording from you.' },
    field: LINK_FIELD_X, field2: EMAIL_FIELD },

  { id: 'sv-copy', cat: 'services', icon: 'comment', from: true,
    title: { ar: 'كتابة محتوى — 12 بوست', en: 'Content writing — 12 posts' },
    price: 1500, old: 1900, sold: 81, rating: 4.8,
    speed: { ar: 'التسليم خلال 5 أيام عمل', en: 'Delivered in 5 business days' },
    refill: { ar: 'جولة تعديل مجانية', en: 'One free revision round' },
    desc: { ar: ['نصوص عربية بلهجة تختارها', 'كابشن وهاشتاج لكل بوست', 'تقويم نشر مقترح'],
            en: ['Arabic copy in the tone you pick', 'Caption and hashtags per post', 'A suggested posting calendar'] },
    delivery: { ar: 'التسليم 5 أيام عمل من استلام وصف المنتج أو الخدمة. التعديل بيتم في نفس الأسبوع.', en: 'Delivered in 5 business days from receiving your product or service details; revisions within the same week.' },
    field: BRIEF_FIELD, field2: EMAIL_FIELD },

  { id: 'sv-ads', cat: 'services', icon: 'bolt', from: true,
    title: { ar: 'إدارة حملة إعلانية', en: 'Ad campaign management' },
    price: 1800, old: 2400, sold: 63, rating: 4.6,
    speed: { ar: 'البدء خلال 48 ساعة', en: 'Starts within 48 hours' },
    refill: { ar: 'تحسين أسبوعي', en: 'Weekly optimisation' },
    desc: { ar: ['إعداد الحملة والاستهداف', '3 تصاميم إعلانية', 'تحسين أسبوعي وتقرير'],
            en: ['Campaign and targeting setup', 'Three ad creatives', 'Weekly optimisation and a report'] },
    delivery: { ar: 'الإدارة شهرية والبدء خلال 48 ساعة. ميزانية الإعلان بتدفعها لفيسبوك أو تيك توك مباشرة، ما داخلة في السعر.', en: 'Managed monthly, starting in 48 hours. The ad budget is paid to Facebook or TikTok directly and is not part of the price.' },
    field: LINK_FIELD_X, field2: EMAIL_FIELD },

  { id: 'sv-report', cat: 'services', icon: 'layers', from: false,
    title: { ar: 'تقرير وتحليل أداء شهري', en: 'Monthly performance report' },
    price: 900, old: 1200, sold: 74, rating: 4.7,
    speed: { ar: 'التسليم خلال 3 أيام عمل', en: 'Delivered in 3 business days' },
    refill: { ar: 'مكالمة شرح 30 دقيقة', en: 'A 30-minute walkthrough call' },
    desc: { ar: ['تقرير PDF بأرقام كل منصة', 'مقارنة بالشهر السابق', 'توصيات للشهر الجاي'],
            en: ['A PDF with every platform\'s numbers', 'Compared with the previous month', 'Recommendations for next month'] },
    delivery: { ar: 'التسليم 3 أيام عمل من استلام صلاحية قراءة التحليلات. التقرير شامل مكالمة شرح.', en: 'Delivered in 3 business days after read-only analytics access. Includes a walkthrough call.' },
    field: LINK_FIELD_X, field2: EMAIL_FIELD },

  /* ---------------- add-ons ---------------- */
  { id: 'ft-domain', cat: 'features', icon: 'lock', from: false,
    title: { ar: 'دومين واستضافة سنة', en: 'Domain & hosting for a year' },
    price: 1200, old: 1500, sold: 132, rating: 4.8,
    speed: { ar: 'التفعيل خلال 24–48 ساعة', en: 'Live in 24–48 hours' },
    refill: { ar: 'دعم سنة على الاستضافة', en: 'A year of hosting support' },
    desc: { ar: ['دومين .com أو .store باسمك', 'استضافة سنة كاملة مع شهادة SSL', 'ربط الدومين بالموقع'],
            en: ['A .com or .store domain in your name', 'A full year of hosting with SSL', 'The domain connected to your site'] },
    delivery: { ar: 'التفعيل خلال 24–48 ساعة من تأكيد الدفع. الدومين بيتسجل باسمك وإنت المالك.', en: 'Live within 24–48 hours of payment. The domain is registered in your name and stays yours.' },
    field: SITE_FIELD, field2: EMAIL_FIELD },

  { id: 'ft-email', cat: 'features', icon: 'at', from: false,
    title: { ar: 'بريد احترافي باسم دومينك', en: 'Professional email on your domain' },
    price: 600, old: 800, sold: 96, rating: 4.7,
    speed: { ar: 'التفعيل خلال 24 ساعة', en: 'Live in 24 hours' },
    refill: { ar: 'إعداد 3 حسابات', en: 'Three mailboxes set up' },
    desc: { ar: ['إيميل باسم المتجر ما جيميل', 'إعداد SPF و DKIM ضد السبام', '3 حسابات جاهزة'],
            en: ['An address on your store domain, not Gmail', 'SPF and DKIM set up to avoid spam', 'Three ready mailboxes'] },
    delivery: { ar: 'التفعيل خلال 24 ساعة. تحتاج دومين شغال أو نعمله معاك في نفس الطلب.', en: 'Live within 24 hours. Needs a working domain, or we set it up in the same order.' },
    field: SITE_FIELD, field2: EMAIL_FIELD },

  { id: 'ft-seo', cat: 'features', icon: 'search', from: true,
    title: { ar: 'تهيئة سيو أساسية', en: 'Essential SEO setup' },
    price: 1500, old: 2000, sold: 71, rating: 4.7,
    speed: { ar: 'التسليم 5–7 أيام عمل', en: 'Delivered in 5–7 business days' },
    refill: { ar: 'متابعة شهر', en: 'One month of follow-up' },
    desc: { ar: ['عناوين ووصف لكل صفحة', 'خريطة موقع وتسجيل في جوجل', 'تحسين السرعة والبنية'],
            en: ['Titles and descriptions for every page', 'A sitemap submitted to Google', 'Speed and structure fixes'] },
    delivery: { ar: 'التسليم 5–7 أيام عمل. الفهرسة في جوجل بتاخد من أيام لأسبوعين بعد كذا، وده ما في إيدنا.', en: 'Delivered in 5–7 business days. Google indexing then takes days to two weeks, which we cannot control.' },
    field: SITE_FIELD, field2: EMAIL_FIELD },

  { id: 'ft-pay', cat: 'features', icon: 'wallet', from: true,
    title: { ar: 'ربط بوابة دفع مصرية', en: 'Egyptian payment gateway setup' },
    price: 1800, old: 2400, sold: 33, rating: 4.6,
    speed: { ar: 'التفعيل 3–7 أيام عمل', en: 'Live in 3–7 business days' },
    refill: { ar: 'دعم أسبوعين بعد التفعيل', en: 'Two weeks of support after going live' },
    desc: { ar: ['ربط Paymob أو فوري بالمتجر', 'اختبار الدفع والاسترجاع', 'تدريب على لوحة المدفوعات'],
            en: ['Paymob or Fawry connected to the store', 'Payment and refund testing', 'A walkthrough of the payments dashboard'] },
    delivery: { ar: 'التفعيل 3–7 أيام عمل بعد ما يكون عندك سجل تجاري وحساب التاجر جاهز. السعر شامل الربط ما رسوم البوابة.', en: 'Live in 3–7 business days once your commercial registration and merchant account are ready. The price covers the integration, not the gateway fees.' },
    field: SITE_FIELD, field2: EMAIL_FIELD },

  { id: 'ft-analytics', cat: 'features', icon: 'layers', from: false,
    title: { ar: 'تحليلات وتتبع الزوار', en: 'Analytics & visitor tracking' },
    price: 700, old: 900, sold: 58, rating: 4.7,
    speed: { ar: 'التفعيل خلال 48 ساعة', en: 'Live in 48 hours' },
    refill: { ar: 'إعداد تقرير جاهز', en: 'A ready-made report set up' },
    desc: { ar: ['تثبيت Google Analytics 4', 'تتبع الطلبات والأزرار', 'لوحة أرقام بسيطة تتابع منها'],
            en: ['Google Analytics 4 installed', 'Order and button tracking', 'A simple dashboard you can follow'] },
    delivery: { ar: 'التفعيل خلال 48 ساعة من الوصول للموقع، مع اختبار إن الأرقام بتتسجل صح.', en: 'Live within 48 hours of site access, with a test that the numbers record correctly.' },
    field: SITE_FIELD, field2: EMAIL_FIELD }
];

CATALOG.forEach(function (s) { SERVICES.push(s); });

/* ---------------- accounts for sale + verification ----------------
   كل الحسابات مواصفاتها مكتوبة (المنصة، المتابعين، سنة الإنشاء، الإيميل)
   وسياسة استبدال 48 ساعة موضّحة في كل صفحة. */
const DELIVER_FIELD = {
  label: { ar: 'إيميل استلام بيانات الحساب', en: 'Email for the account details' },
  placeholder: { ar: 'الإيميل اللي هنبعت عليه بيانات الدخول', en: 'The email we send the login details to' },
  type: 'email'
};

const ACC_REPLACE = {
  ar: 'إذا الحساب انقفل خلال 48 ساعة من التسليم نستبدله بحساب تاني بنفس المواصفات أو نرجّع المبلغ كامل، بشرط إنك ما تغيّرتش بيانات الدخول ولا خالفت شروط المنصة.',
  en: 'If the account closes within 48 hours of delivery we replace it with one of the same specs or refund in full, provided you did not change the login details or break the platform rules.'
};

const ACCOUNTS = [
  { id: 'acc-ig-aged', cat: 'accounts', icon: 'instagram',
    title: { ar: 'حساب إنستقرام قديم بدون متابعين', en: 'Aged Instagram account, no followers' },
    price: 400, old: 500, srcUSD: 7.45, sold: 96, rating: 4.8,
    speed: { ar: 'التسليم خلال ساعة من تأكيد الدفع', en: 'Delivered within an hour of payment' },
    refill: { ar: 'استبدال 48 ساعة', en: '48-hour replacement' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'إنستقرام', en: 'Instagram' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'أقل من 50', en: 'Under 50' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'من 2014 لـ 2017', en: '2014 – 2017' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'إيميل مستقل توصلك بياناته مع الحساب', en: 'A dedicated email comes with it' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: '48 ساعة', en: '48 hours' } }
    ],
    desc: { ar: ['حساب قديم بسنة إنشاء حقيقية ما حديث', 'توصلك بياناته ببيانات الدخول كاملة على إيميلك', 'مناسب للبدء بهوية جديدة من غير تاريخ فاضي'],
            en: ['An old account with a real creation year', 'Login details delivered to your email', 'Good for starting a new identity with some history'] },
    replace: ACC_REPLACE,
    field: DELIVER_FIELD },

  { id: 'acc-ig-1k', cat: 'accounts', icon: 'instagram',
    title: { ar: 'حساب إنستقرام 1000 متابع', en: 'Instagram account, 1k followers' },
    price: 1000, old: 1250, srcUSD: 18.61, sold: 41, rating: 4.7,
    speed: { ar: 'التسليم خلال 3 ساعات من تأكيد الدفع', en: 'Delivered within 3 hours of payment' },
    refill: { ar: 'استبدال 48 ساعة', en: '48-hour replacement' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'إنستقرام', en: 'Instagram' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'حوالي 1000', en: 'About 1,000' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'من 2018 لـ 2021', en: '2018 – 2021' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'إيميل مستقل توصلك بياناته مع الحساب', en: 'A dedicated email comes with it' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: '48 ساعة', en: '48 hours' } }
    ],
    desc: { ar: ['متابعين حقيقيين من بناء طبيعي ما تعبئة', 'الحساب توصلك بياناته ببريده وباسورد بيغيّرها العميل', 'مناسب لحساب بيزنس أو صفحة شخصية'],
            en: ['Real followers from organic building, not a refill', 'Delivered with its email; you change the password', 'Good for a business or personal page'] },
    replace: ACC_REPLACE,
    field: DELIVER_FIELD },

  { id: 'acc-ig-5k', cat: 'accounts', icon: 'instagram',
    title: { ar: 'حساب إنستقرام 5000 متابع', en: 'Instagram account, 5k followers' },
    price: 3580, old: 4480, srcUSD: 66.47, sold: 12, rating: 4.6,
    speed: { ar: 'التسليم خلال 6 ساعات من تأكيد الدفع', en: 'Delivered within 6 hours of payment' },
    refill: { ar: 'استبدال 48 ساعة', en: '48-hour replacement' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'إنستقرام', en: 'Instagram' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'حوالي 5000', en: 'About 5,000' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'من 2017 لـ 2020', en: '2017 – 2020' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'إيميل مستقل توصلك بياناته مع الحساب', en: 'A dedicated email comes with it' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: '48 ساعة', en: '48 hours' } }
    ],
    desc: { ar: ['حساب بمتابعين وتفاعل طبيعي', 'توصلك بياناته ببريده وباسورده كامل', 'مناسب للبراندات اللي تبي تبدأ بجمهور موجود'],
            en: ['An account with followers and natural engagement', 'Handed over with its full email and password', 'Good for brands that want an existing audience'] },
    replace: ACC_REPLACE,
    field: DELIVER_FIELD },

  { id: 'acc-x-aged', cat: 'accounts', icon: 'x',
    title: { ar: 'حساب إكس (تويتر) قديم', en: 'Aged X (Twitter) account' },
    price: 2430, old: 3040, srcUSD: 45, sold: 54, rating: 4.7,
    speed: { ar: 'التسليم خلال ساعة من تأكيد الدفع', en: 'Delivered within an hour of payment' },
    refill: { ar: 'استبدال 48 ساعة', en: '48-hour replacement' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'إكس (تويتر)', en: 'X (Twitter)' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'أقل من 100', en: 'Under 100' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'من 2013 لـ 2018', en: '2013 – 2018' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'إيميل مستقل توصلك بياناته مع الحساب', en: 'A dedicated email comes with it' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: '48 ساعة', en: '48 hours' } }
    ],
    desc: { ar: ['حساب قديم بسجل نظيف ومن غير مخالفات', 'توصلك بياناته بإيميله وباسورده', 'مناسب للحسابات اللي بتتغذّى على المحتوى النصي'],
            en: ['An old account with a clean record', 'Delivered with its email and password', 'Good for text-first accounts'] },
    replace: ACC_REPLACE,
    field: DELIVER_FIELD },

  { id: 'acc-x-10k', cat: 'accounts', icon: 'x', from: true,
    title: { ar: 'حساب إكس بمتابعين (من 10 آلاف)', en: 'X account with followers (from 10k)' },
    price: 15100, old: 18880, srcUSD: 280, sold: 6, rating: 4.6,
    speed: { ar: 'التسليم 24 ساعة من تأكيد الدفع', en: 'Delivered 24 hours after payment' },
    refill: { ar: 'استبدال 48 ساعة', en: '48-hour replacement' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'إكس (تويتر)', en: 'X (Twitter)' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'من 10 آلاف وطالع حسب المتاح', en: 'From 10,000 up, depending on stock' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'من 2012 لـ 2019', en: '2012 – 2019' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'إيميل مستقل توصلك بياناته مع الحساب', en: 'A dedicated email comes with it' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: '48 ساعة', en: '48 hours' } }
    ],
    desc: { ar: ['السعر النهائي بيتحدد بعد ما نبعتلك المتاح بنفس الفئة', 'نسلّمك مواصفات الحساب قبل الدفع النهائي', 'الحساب توصلك بياناته ببريده كامل'],
            en: ['The final price is set once we send the available stock in your range', 'You get the full specs before paying the final amount', 'Delivered with its email'] },
    replace: ACC_REPLACE,
    field: DELIVER_FIELD, field2: EMAIL_FIELD },

  { id: 'acc-tiktok-1k', cat: 'accounts', icon: 'tiktok',
    title: { ar: 'حساب تيك توك 1000 متابع', en: 'TikTok account, 1k followers' },
    price: 645, old: 805, srcUSD: 11.95, sold: 18, rating: 4.6,
    speed: { ar: 'التسليم خلال 6 ساعات من تأكيد الدفع', en: 'Delivered within 6 hours of payment' },
    refill: { ar: 'استبدال 48 ساعة', en: '48-hour replacement' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'تيك توك', en: 'TikTok' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'حوالي 1000', en: 'About 1,000' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'من 2020 لـ 2022', en: '2020 – 2022' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'إيميل مستقل توصلك بياناته مع الحساب', en: 'A dedicated email comes with it' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: '48 ساعة', en: '48 hours' } }
    ],
    desc: { ar: ['حساب بمتابعين حقيقيين من محتوى طبيعي', 'توصلك بياناته بإيميله وباسورده', 'مناسب للبدء في نشر محتوى قصير على طول'],
            en: ['Real followers built from organic content', 'Delivered with its email and password', 'Good for starting short-form content right away'] },
    replace: ACC_REPLACE,
    field: DELIVER_FIELD },

  { id: 'acc-tiktok-10k', cat: 'accounts', icon: 'tiktok', from: true,
    title: { ar: 'حساب تيك توك بمتابعين (من 10 آلاف)', en: 'TikTok account with followers (from 10k)' },
    price: 1000, old: 1250, srcUSD: 18.58, sold: 4, rating: 4.5,
    speed: { ar: 'التسليم 24 ساعة من تأكيد الدفع', en: 'Delivered 24 hours after payment' },
    refill: { ar: 'استبدال 48 ساعة', en: '48-hour replacement' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'تيك توك', en: 'TikTok' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'من 10 آلاف وطالع حسب المتاح', en: 'From 10,000 up, depending on stock' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'من 2019 لـ 2022', en: '2019 – 2022' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'إيميل مستقل توصلك بياناته مع الحساب', en: 'A dedicated email comes with it' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: '48 ساعة', en: '48 hours' } }
    ],
    desc: { ar: ['نرسل لك المتاح بمواصفاته قبل ما تدفع', 'متابعين حقيقيين وتفاعل مرئي', 'الحساب توصلك بياناته ببريده كامل'],
            en: ['We send the available options with specs before you pay', 'Real followers and visible engagement', 'Delivered with its full email'] },
    replace: ACC_REPLACE,
    field: DELIVER_FIELD, field2: EMAIL_FIELD },

  { id: 'acc-verify', cat: 'accounts', icon: 'badge', from: true,
    title: { ar: 'توثيق حساب (العلامة الزرقاء)', en: 'Account verification (blue badge)' },
    price: 1620, old: 2025, srcUSD: 30,
    caveat: { ar: 'عز بيبيع توثيق تويتر بالعلامة الزرقاء لمدة شهر بـ30$. سعرنا مبني على الفئة هذي، ومدة الخدمة عندنا 30–60 يوم حسب المنصة.', en: 'Priced on the reference store listing for the closest tier; see the base price above.' }, sold: 9, rating: 4.5,
    speed: { ar: 'المدة 30 – 60 يوم حسب المنصة', en: '30 – 60 days depending on the platform' },
    refill: { ar: 'متابعة لحد القرار', en: 'Follow-up until a decision' },
    specs: [
      { k: { ar: 'المنصة', en: 'Platform' }, v: { ar: 'إكس، إنستقرام، تليجرام، لينكدإن', en: 'X, Instagram, Telegram, LinkedIn' } },
      { k: { ar: 'المتابعين', en: 'Followers' }, v: { ar: 'ما شرط أساسي، بنقيّم الحساب', en: 'Not required; we assess the account' } },
      { k: { ar: 'سنة الإنشاء', en: 'Created' }, v: { ar: 'يفضّل حساب قديم ومحتوى منتظم', en: 'An older account with regular content helps' } },
      { k: { ar: 'الإيميل', en: 'Email' }, v: { ar: 'نشتغل على إيميلك من غير ما نطلب باسورد', en: 'We work through your email, never your password' } },
      { k: { ar: 'الاستبدال', en: 'Replacement' }, v: { ar: 'استرجاع إذا ما اتقدمش الطلب', en: 'Refund if the request is never filed' } }
    ],
    desc: { ar: ['تجهيز الحساب والملف قبل التقديم', 'تقديم الطلب ومتابعته لحد القرار', 'ما فيه ضمان قبول من المنصة نفسها'],
            en: ['We prepare the account and its profile before filing', 'The request is filed and followed until a decision', 'No platform guarantees approval'] },
    delivery: { ar: 'المدة من 30 لـ60 يوم حسب المنصة وسرعة المراجعة. بنبدأ بعد تأكيد الدفع واستلام بيانات الحساب، ونرسل لك تحديث كل أسبوع.', en: 'It takes 30 to 60 days depending on the platform review. Work starts after payment and the account details, with a weekly update.' },
    replace: { ar: 'إذا الطلب ما اتقدمش من ناحيتنا بنرجّع المبلغ كامل. إذا المنصة رفضت، بنقدّم تاني مرة مجانًا مرة واحدة، وما فيه استرجاع بعد الرفض.', en: 'If the request is never filed by us we refund in full. If the platform rejects it, we retry once free; there is no refund after a rejection.' },
    field: LINK_FIELD_X, field2: EMAIL_FIELD }
];

ACCOUNTS.forEach(function (s) { SERVICES.push(s); });


/* ============================================================
   Sou mart — core: state, i18n, art, header, footer, home
   ============================================================ */

const LS = {
  lang: 'soumart.lang',
  theme: 'soumart.theme',
  cart: 'soumart.cart.v1',
  favs: 'soumart.favs.v1',
  coupon: 'soumart.coupon',
  currency: 'soumart.currency'
};

const state = {
  lang: localStorage.getItem(LS.lang) === 'en' ? 'en' : 'ar',
  theme: localStorage.getItem(LS.theme) || 'dark',
  cart: [],
  favs: [],
  coupon: localStorage.getItem(LS.coupon) || '',
  currency: localStorage.getItem(LS.currency) || 'EGP'
};

try { state.cart = JSON.parse(localStorage.getItem(LS.cart) || '[]') || []; } catch (e) { state.cart = []; }
state.cart.forEach(function (l) { if (!l.fields) l.fields = l.field ? [l.field] : []; });
try { state.favs = JSON.parse(localStorage.getItem(LS.favs) || '[]') || []; } catch (e) { state.favs = []; }

/* ---------------- i18n ---------------- */
const T = {
  search: { ar: 'دوّر على خدمة…', en: 'Search services…' },
  searchEmpty: { ar: 'ما فيه نتائج مطابقة. جرّب كلمة ثانية.', en: 'No matches. Try another word.' },
  account: { ar: 'حسابي', en: 'Account' },
  theme: { ar: 'تبديل الوضع', en: 'Toggle theme' },
  cart: { ar: 'السلة', en: 'Cart' },
  menu: { ar: 'القائمة', en: 'Menu' },
  home: { ar: 'الرئيسية', en: 'Home' },
  allServices: { ar: 'كل الخدمات', en: 'All services' },
  categories: { ar: 'التصنيفات', en: 'Categories' },
  viewAll: { ar: 'اعرض الكل', en: 'View all' },
  addToCart: { ar: 'أضفه للسلة', en: 'Add to cart' },
  addShort: { ar: 'أضفه للسلة', en: 'Add' },
  soldOut: { ar: 'نفدت الكمية', en: 'Sold out' },
  buyNow: { ar: 'اطلبه الحين', en: 'Buy now' },
  details: { ar: 'التفاصيل', en: 'Details' },
  from: { ar: 'يبدأ من', en: 'From' },
  off: { ar: 'خصم', en: 'off' },
  hot: { ar: 'الأكثر طلباً', en: 'Best seller' },
  order: { ar: 'اطلب الحين', en: 'Order now' },
  currency: { ar: 'ج.م', en: 'EGP' },
  added: { ar: 'تمت الإضافة للسلة', en: 'Added to cart' },
  removed: { ar: 'تم الحذف من السلة', en: 'Removed from cart' },
  favAdded: { ar: 'أضفناه للمفضلة', en: 'Saved to favourites' },
  favRemoved: { ar: 'شلناه من المفضلة', en: 'Removed from favourites' },
  required: { ar: 'هذا الحقل مطلوب عشان نقدر نوصّل لك الخدمة', en: 'This field is required so we can deliver' },
  fieldRequired: { ar: 'مطلوب', en: 'Required' },
  qty: { ar: 'الكمية', en: 'Quantity' },
  subtotal: { ar: 'الإجمالي قبل الخصم', en: 'Subtotal' },
  discount: { ar: 'الخصم', en: 'Discount' },
  total: { ar: 'الإجمالي', en: 'Total' },
  coupon: { ar: 'كود الخصم', en: 'Coupon code' },
  apply: { ar: 'تطبيق', en: 'Apply' },
  couponOk: { ar: 'تم تطبيق الكود', en: 'Coupon applied' },
  couponBad: { ar: 'الكود غير صحيح', en: 'Invalid code' },
  checkout: { ar: 'إتمام الطلب', en: 'Checkout' },
  cartEmpty: { ar: 'سلتك فاضية', en: 'Your cart is empty' },
  cartEmptyText: { ar: 'اختر خدمة من التصنيفات وابدأ طلبك الحين.', en: 'Pick a service from the categories to start.' },
  browse: { ar: 'تصفح الخدمات', en: 'Browse services' },
  continueShopping: { ar: 'كمّل التسوق', en: 'Continue shopping' },
  remove: { ar: 'حذف', en: 'Remove' },
  services: { ar: 'خدمة', en: 'services' },
  orderSummary: { ar: 'ملخص الطلب', en: 'Order summary' },
  payNote: { ar: 'الدفع حالياً فودافون كاش أو إنستاباي، ونأكد لك الطلب قبل البدء.', en: 'For now payment is Vodafone Cash or InstaPay, and we confirm the order before starting.' },
  payCard: { ar: 'الدفع بالكارت (قريباً)', en: 'Card payment (soon)' },
  sendOrder: { ar: 'أرسل الطلب على واتساب', en: 'Send order on WhatsApp' },
  copyOrder: { ar: 'انسخ الطلب بدل كذا', en: 'Copy the order instead' },
  copied: { ar: 'تم نسخ الطلب', en: 'Order copied' },
  orderSendNote: { ar: 'أرسله لنا ونأكد لك الطلب.', en: 'Send it to us and we will confirm your order.' },
  orderReady: { ar: 'طلبك جاهز', en: 'Your order is ready' },
  orderReadyText: { ar: 'هذا ملخص طلبك. انسخه وأرسله لنا ونأكد لك الطلب وتفاصيل الدفع.', en: 'This is your order summary. Copy it, send it to us and we will confirm the order and payment details.' },
  vodafone: { ar: 'فودافون كاش', en: 'Vodafone Cash' },
  instapay: { ar: 'إنستاباي', en: 'InstaPay' },
  storeNumber: { ar: 'رقم المتجر', en: 'Store number' },
  copy: { ar: 'نسخ', en: 'Copy' },
  missingFields: { ar: 'فيه خدمات تحتاج الحقل المطلوب قبل إتمام الطلب', en: 'Some services still need their required field' },
  related: { ar: 'خدمات مشابهة', en: 'Related services' },
  specs: { ar: 'تفاصيل الخدمة', en: 'Service details' },
  speed: { ar: 'مدة البدء', en: 'Start time' },
  guarantee: { ar: 'الضمان', en: 'Guarantee' },
  orders: { ar: 'طلبات مكتملة', en: 'orders done' },
  rating: { ar: 'التقييم', en: 'Rating' },
  noPassword: { ar: 'بدون باسورد', en: 'No password' },
  noPasswordText: { ar: 'نطلب رابط الحساب بس — ما نطلب باسورد أبداً.', en: 'We only ask for the account link — never a password.' },
  support: { ar: 'دعم', en: 'Support' },
  supportText: { ar: 'فريق عربي يرد عليك طول أيام الأسبوع.', en: 'An Arabic team replies all week.' },
  safePay: { ar: 'دفع محلي', en: 'Local payment' },
  safePayText: { ar: 'فودافون كاش وإنستاباي، والأسعار بالجنيه.', en: 'Vodafone Cash and InstaPay, priced in EGP.' },
  quantityNote: { ar: 'تقدر تزيد الكمية قبل الإضافة للسلة', en: 'Set the quantity before adding' },
  price: { ar: 'السعر', en: 'Price' },
  sortBy: { ar: 'ترتيب حسب', en: 'Sort by' },
  sortDefault: { ar: 'مقترحاتنا', en: 'Our picks' },
  sortBest: { ar: 'الأكثر مبيعاً', en: 'Best selling' },
  sortRate: { ar: 'الأعلى تقييماً', en: 'Top rated' },
  sortLow: { ar: 'السعر من الأقل للأعلى', en: 'Price: low to high' },
  sortHigh: { ar: 'السعر من الأعلى للأقل', en: 'Price: high to low' },
  catPageText: { ar: 'خدمة', en: 'services' },
  policies: { ar: 'السياسات', en: 'Policies' },
  followUs: { ar: 'تابعنا', en: 'Follow us' },
  quickLinks: { ar: 'روابط سريعة', en: 'Quick links' },
  contactUs: { ar: 'تواصل معنا', en: 'Contact us' },
  payment: { ar: 'طرق الدفع', en: 'Payment methods' },
  rights: { ar: 'كل الحقوق محفوظة', en: 'All rights reserved' },
  madeFor: { ar: 'خدمات السوشيال ميديا والاشتراكات', en: 'Social media services & subscriptions store' },
  accountTitle: { ar: 'حسابك في Sou mart', en: 'Your Sou mart account' },
  accountText: { ar: 'الحساب يفتح قريب. حالياً كل طلب يوصلنا ونأكد لك حالته على نفس المحادثة.', en: 'Accounts are coming soon. For now every order reaches us and we confirm its status in the same chat.' },
  track: { ar: 'السياسات', en: 'Policies' },
  close: { ar: 'إغلاق', en: 'Close' },
  policiesTitle: { ar: 'سياسات المتجر', en: 'Store policies' },
  policiesText: { ar: 'كل شي عن الاسترجاع والاستبدال والخصوصية وشروط الاستخدام.', en: 'Everything about refunds, replacement, privacy and terms.' },
  heroCta: { ar: 'ابدأ طلبك الحين', en: 'Start an order' }
};

const t = (key) => (T[key] ? T[key][state.lang] : key);
const L = (obj) => (obj && typeof obj === 'object' && ('ar' in obj || 'en' in obj)) ? (obj[state.lang] || obj.ar || obj.en) : obj;

/* ---------------- helpers ---------------- */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CUR_LABEL = { EGP: { ar: 'ج.م', en: 'EGP' }, SAR: { ar: 'ر.س', en: 'SAR' }, AED: { ar: 'د.إ', en: 'AED' }, USD: { ar: '$', en: '$' } };
function convert(n) {
  const cur = state.currency || 'EGP';
  return Number(n) / FX.perUSD.EGP * FX.perUSD[cur];
}
const money = (n) => {
  const cur = state.currency || 'EGP';
  const v = convert(n);
  const opts = cur === 'USD' ? { maximumFractionDigits: 2, minimumFractionDigits: 0 } : { maximumFractionDigits: 0 };
  return v.toLocaleString('en-US', opts) + ' ' + (CUR_LABEL[cur] ? CUR_LABEL[cur][state.lang] : t('currency'));
};
const moneyEGP = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' ' + (state.lang === 'ar' ? 'ج.م' : 'EGP');
const BOTCODE = {"ig-followers-1k":"000","ig-followers-5k":"001","tt-followers-1k":"002","fb-followers-1k":"003","x-followers-1k":"004","tt-views-10k":"005","yt-views-1k":"006","reels-views-5k":"007","story-views-2k":"008","ig-likes-1k":"009","ig-saves-500":"00a","tt-likes-1k":"00b","yt-subs-500":"00c","yt-watchtime-1000":"00d","ig-comments-100":"00e","tt-comments-50":"00f","live-viewers-500":"00g","live-viewers-1000":"00h","tg-members-1k":"00i","tg-views-5k":"00j","sub-netflix-1m":"00k","sub-spotify-3m":"00l","sub-shahid-1m":"00m","sub-ytpremium-1m":"00n","sub-canva-1m":"00o","ds-logo":"00p","ds-brand":"00q","ds-social":"00r","ds-pack":"00s","ds-thumb":"00t","wb-landing":"00u","wb-store":"00v","wb-booking":"00w","wb-portfolio":"00x","wb-speed":"00y","bd-launch":"00z","bd-store":"010","bd-content":"011","bd-growth30":"012","bd-brand-site":"013","un-ig":"014","un-tt":"015","un-x":"016","un-tg":"017","un-two":"018","sv-ig-manage":"019","sv-tt-manage":"01a","sv-copy":"01b","sv-ads":"01c","sv-report":"01d","ft-domain":"01e","ft-email":"01f","ft-seo":"01g","ft-pay":"01h","ft-analytics":"01i","acc-ig-aged":"01j","acc-ig-1k":"01k","acc-ig-5k":"01l","acc-x-aged":"01m","acc-x-10k":"01n","acc-tiktok-1k":"01o","acc-tiktok-10k":"01p","acc-verify":"01q"};
function botCartPayload() {
  const items = state.cart.slice(0, 8);
  if (!items.length) return null;
  const parts = [];
  for (const l of items) {
    const c = BOTCODE[l.id];
    if (!c) return null;
    const q = Math.max(1, Math.min(99, Number(l.qty) || 1));
    parts.push(c + 'x' + q);
  }
  const p = 'v1-' + parts.join('-');
  return p.length <= 51 ? p : null;
}
const icon = (name, cls) => '<span class="ico ' + (cls || '') + '"><svg viewBox="0 0 24 24">' + (ICONS[name] || '') + '</svg></span>';
const byId = (id) => SERVICES.find((s) => s.id === id);
const catById = (id) => CATS.find((c) => c.id === id);
const catServices = (id) => SERVICES.filter((s) => s.cat === id);
const discount = (s) => Math.round((1 - s.price / s.old) * 100);

function qtyLabel(s) {
  const m = (s.title.ar || '').match(/([\d][\d,]*)/);
  if (!m) return '';
  const n = parseInt(m[1].replace(/,/g, ''), 10);
  if (!n || n < 50) return '';
  if (n >= 1000) { const k = n / 1000; return (k % 1 === 0 ? k : k.toFixed(1)) + 'K'; }
  return String(n);
}

function platOf(s) {
  const t = s.title.ar || '';
  const map = [['انستجرام', 'Instagram'], ['تيك توك', 'TikTok'], ['فيسبوك', 'Facebook'], ['يوتيوب', 'YouTube'],
    ['X (تويتر)', 'X'], ['تلجرام', 'Telegram'], ['ريلز', 'Reels'], ['ستوري', 'Stories'], ['بث', 'Live'],
    ['نتفليكس', 'Netflix'], ['سبوتيفاي', 'Spotify'], ['شاهد', 'Shahid'], ['كانفا', 'Canva']];
  for (let i = 0; i < map.length; i++) if (t.indexOf(map[i][0]) > -1) return map[i][1];
  return '';
}

function hueOf(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  return (h % 44) - 22;
}

function art(s, v) {
  const cat = catById(s.cat) || CATS[0];
  v = v || 0;
  const c1 = v === 2 ? cat.grad[1] : cat.grad[0];
  const c2 = v === 1 ? cat.grad[0] : cat.grad[1];
  const cx = v === 1 ? 44 : (v === 2 ? 126 : 205);
  const cy = v === 1 ? 50 : (v === 2 ? 214 : 42);
  const qty = qtyLabel(s);
  const plat = platOf(s);
  const hue = hueOf(s.id);
  const iconY = qty ? 104 : 126;
  const iconScale = qty ? 2.1 : 2.9;
  const numY = 190, labY = 224;

  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 252 252">' +
    '<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
    '<radialGradient id="b" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + c1 + '" stop-opacity=".5"/><stop offset="1" stop-color="' + c1 + '" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="252" height="252" fill="#2A2A38"/>' +
    '<g filter="url(#h)"><circle cx="' + cx + '" cy="' + cy + '" r="112" fill="url(#b)"/>' +
    '<circle cx="' + (252 - cx) + '" cy="' + (264 - cy) + '" r="88" fill="url(#b)" opacity=".65"/></g>' +
    '<g opacity=".16" stroke="' + c1 + '" stroke-width="1.3" fill="none">' +
    '<circle cx="126" cy="118" r="66"/><circle cx="126" cy="118" r="90"/></g>' +
    '<g transform="translate(126 ' + iconY + ') scale(' + iconScale + ') translate(-12 -12)" fill="none" stroke="url(#a)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[s.icon] || ICONS.users) + '</g>' +
    (plat ? '<rect x="' + (126 - (plat.length * 4.2 + 14)) + '" y="16" width="' + (plat.length * 8.4 + 28) + '" height="24" rx="12" fill="#ffffff" fill-opacity=".07" stroke="' + c1 + '" stroke-opacity=".35"/>' +
      '<text x="126" y="32.5" text-anchor="middle" font-family="Cairo,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#ffffff" fill-opacity=".75">' + plat + '</text>' : '') +
    (qty ? '<text x="126" y="' + numY + '" text-anchor="middle" font-family="Cairo,Segoe UI,sans-serif" font-size="44" font-weight="900" fill="' + c1 + '">' + qty + '</text>' : '') +
    '<text x="126" y="' + labY + '" text-anchor="middle" font-family="Cairo,Segoe UI,sans-serif" font-size="12.5" font-weight="700" fill="#ffffff" fill-opacity=".5">' + esc(L(cat.name)) + '</text>' +
    '<filter id="h"><feColorMatrix type="hueRotate" values="' + hue + '"/></filter>' +
    '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function save() {
  localStorage.setItem(LS.cart, JSON.stringify(state.cart));
  localStorage.setItem(LS.favs, JSON.stringify(state.favs));
  localStorage.setItem(LS.coupon, state.coupon || '');
  localStorage.setItem(LS.lang, state.lang);
  localStorage.setItem(LS.theme, state.theme);
  localStorage.setItem(LS.currency, state.currency || 'EGP');
}

function cartCount() { return state.cart.reduce((n, l) => n + l.qty, 0); }
function cartSubtotal() { return state.cart.reduce((n, l) => { const s = byId(l.id); return n + (s ? s.price * l.qty : 0); }, 0); }
function couponRate() { return (STORE.couponCodes[state.coupon] || 0); }
function cartTotal() { return Math.max(0, Math.round(cartSubtotal() * (1 - couponRate()))); }

function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; el.innerHTML = '<div class="toast-inner"></div>'; document.body.appendChild(el); }
  el.querySelector('.toast-inner').innerHTML = icon('check') + '<span>' + esc(msg) + '</span>';
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------------- theme & lang ---------------- */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const b = document.querySelector('[data-theme-toggle]');
  if (b) b.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon');
}
function applyLang() {
  const rtl = state.lang === 'ar';
  document.documentElement.setAttribute('lang', state.lang);
  document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr');
  const b = document.querySelector('[data-lang-toggle]');
  if (b) b.textContent = rtl ? 'EN' : 'ع';
}

/* ---------------- header ---------------- */
function renderHeader() {
  const cart = cartCount();
  const nav = CATS.slice(0, 6).map((c) => {
    const subs = catServices(c.id).slice(0, 6);
    return '<div class="nav-item" data-nav="' + c.id + '">' +
      '<a class="nav-link" href="/collection/' + c.id + '">' + esc(L(c.name)) + icon('chevron') + '</a>' +
      '<div class="mega">' + subs.map((s) => '<a href="/product/' + s.id + '">' + icon(s.icon) + '<span>' + esc(L(s.title)) + '</span></a>').join('') +
      '<a href="/collection/' + c.id + '">' + icon('arrow') + '<span>' + t('viewAll') + '</span></a></div></div>';
  }).join('');

  return '<div class="topbar"><div class="container"><span>' + (state.lang === 'ar'
      ? 'خصم 10% على أول طلب بكود <b>SOU10</b> — الدفع فودافون كاش وإنستاباي'
      : '10% off your first order with code <b>SOU10</b> — pay with Vodafone Cash or InstaPay') + '</span></div></div>' +
    '<header class="site-header" id="siteHeader"><div class="header-bar">' +
      '<a class="logo" href="/">' +
        '<span class="logo-mark">S</span>' +
        '<span class="logo-text"><b>Sou mart</b><span>MART</span></span>' +
      '</a>' +
      '<nav class="main-nav">' + nav +
        '<div class="nav-item"><a class="nav-link" href="/all">' + t('allServices') + '</a></div>' +
        '<div class="nav-item"><a class="nav-link" href="/policies">' + t('policies') + '</a></div>' +
      '</nav>' +
      '<div class="header-actions">' +
        '<button class="icon-btn" data-search-open aria-label="' + t('search') + '">' + icon('search') + '</button>' +
        '<button class="icon-btn" data-account aria-label="' + t('account') + '">' + icon('user') + '</button>' +
        '<select class="cur-select" data-currency aria-label="' + (state.lang === 'ar' ? 'العملة' : 'Currency') + '">' +
          ['EGP', 'SAR', 'AED', 'USD'].map((c) => '<option value="' + c + '"' + ((state.currency || 'EGP') === c ? ' selected' : '') + '>' + (state.lang === 'ar' ? CUR_LABEL[c].ar : c) + '</option>').join('') +
        '</select>' +
        '<button class="icon-btn lang-btn" data-lang-toggle aria-label="Language">' + (state.lang === 'ar' ? 'EN' : 'ع') + '</button>' +
        '<button class="icon-btn" data-theme-toggle aria-label="' + t('theme') + '"></button>' +
        '<a class="cart-btn" href="/cart">' + icon('cart') +
          '<span class="cart-count">' + cart + '</span>' +
          '<span class="cart-label">' + t('cart') + '</span>' +
          '<span class="cart-total">' + money(cartTotal()) + '</span>' +
        '</a>' +
        '<button class="icon-btn burger" data-drawer-open aria-label="' + t('menu') + '">' + icon('menu') + '</button>' +
      '</div>' +
    '</div></header>' +
    '<div class="drawer" id="drawer"><div class="drawer-scrim" data-drawer-close></div><div class="drawer-panel">' +
      '<div class="drawer-head"><a class="logo" href="/"><span class="logo-mark">S</span><span class="logo-text"><b>Sou mart</b><span>MART</span></span></a>' +
      '<button class="icon-btn" data-drawer-close>' + icon('close') + '</button></div>' +
      '<nav class="drawer-nav">' + CATS.map((c) => '<a href="/collection/' + c.id + '" data-drawer-close>' + esc(L(c.name)) + icon('chevron') + '</a>').join('') +
      '<a href="/all" data-drawer-close>' + t('allServices') + icon('chevron') + '</a>' +
      '<a href="/cart" data-drawer-close>' + t('cart') + icon('chevron') + '</a>' +
      '<a href="/policies" data-drawer-close>' + t('policies') + icon('chevron') + '</a>' +
      '<a href="#" data-theme-toggle data-drawer-close>' + t('theme') + icon('moon') + '</a></nav>' +
      '<a class="btn btn-primary btn-block" style="margin-top:18px" href="/policies" data-drawer-close>' + icon('whatsapp') + t('support') + '</a>' +
    '</div></div>';
}

function renderFooter() {
  const catLinks = CATS.map((c) => '<li><a href="/collection/' + c.id + '">' + esc(L(c.name)) + '</a></li>').join('');
  return '<footer class="site-footer"><div class="container">' +
    '<div class="footer-grid">' +
      '<div class="footer-brand">' +
        '<a class="logo" href="/"><span class="logo-mark">S</span><span class="logo-text"><b>Sou mart</b><span>MART</span></span></a>' +
        '<p>' + (state.lang === 'ar'
          ? 'متجر خدمات السوشيال ميديا والاشتراكات لمصر والخليج وكل الدول العربية والعالم. أسعار بالجنيه المصري ودفع محلي، وبدون أي طلب لباسورد حسابك.'
          : 'Social media growth and subscription services for Egypt, the Gulf, the Arab world and beyond. Priced in EGP with local payment, and we never ask for your password.') + '</p>' +
        '<div class="socials">' +
          '<a href="' + STORE.instagram + '" aria-label="Instagram">' + icon('heart') + '</a>' +
          '<a href="' + STORE.telegram + '" aria-label="Telegram">' + icon('send') + '</a>' +

        '</div>' +
      '</div>' +
      '<div><h5>' + t('categories') + '</h5><ul>' + catLinks + '</ul></div>' +
      '<div><h5>' + t('quickLinks') + '</h5><ul>' +
        '<li><a href="/all">' + t('allServices') + '</a></li>' +
        '<li><a href="/cart">' + t('cart') + '</a></li>' +
        '<li><a href="/policies">' + t('policies') + '</a></li>' +
        '<li><a href="/policies#refund">' + (state.lang === 'ar' ? 'الاسترجاع والاستبدال' : 'Refunds & replacement') + '</a></li>' +
      '</ul></div>' +
      '<div><h5>' + t('contactUs') + '</h5><ul>' +
        '<li>' + t('support') + '</li>' +
        '<li>' + (state.lang === 'ar' ? 'القاهرة، مصر — نخدم كل الدول' : 'Cairo, Egypt — we serve every country') + '</li>' +
      '</ul>' +
      '<h5 style="margin-top:18px">' + t('payment') + '</h5>' +
      '<div class="pay-methods"><span>Vodafone Cash</span><span>InstaPay</span><span>PayPal</span><span>Visa (soon)</span></div></div>' +
    '</div>' +
    '<div class="footer-bottom"><p>© ' + new Date().getFullYear() + ' Sou mart — ' + t('rights') + '</p>' +
      '<p>' + (state.lang === 'ar' ? 'الأسعار المعروضة مؤقتة وقابلة للتحديث' : 'Prices shown are provisional and subject to update') + '</p></div>' +
  '</div></footer>';
}

/* ---------------- home ---------------- */
function heroSlides() {
  const ar = state.lang === 'ar';
  return [
    { eyebrow: ar ? 'خصم 10% على أول طلب' : '10% off your first order',
      h1: ar ? 'زوّد متابعينك <em>بجودة تفرق</em>' : 'Grow your audience <em>with quality that shows</em>',
      p: ar ? 'متابعين ومشاهدات وتفاعل لكل المنصات، بضمان تعويض، وبدون أي طلب لباسورد حسابك.' : 'Followers, views and engagement for every platform, with a refill guarantee and no password ever.',
      cta: ar ? 'ابدأ طلبك' : 'Start an order', link: '/c/grow' },
    { eyebrow: ar ? 'اشتراكات بريميوم' : 'Premium subscriptions',
      h1: ar ? 'اشتراكات <em>بأقل من سعرها</em>' : 'Subscriptions <em>below list price</em>',
      p: ar ? 'نتفليكس وسبوتيفاي وشاهد وكانفا — تفعيل على إيميلك مع استبدال إذا انقفل الحساب في أول 7 أيام.' : 'Netflix, Spotify, Shahid and Canva — activated on your email with replacement if it closes in the first 7 days.',
      cta: ar ? 'اعرض الاشتراكات' : 'See subscriptions', link: '/c/subs' },
    { eyebrow: ar ? 'خدمة كل الدول' : 'Worldwide service',
      h1: ar ? 'مصر والخليج <em>والعالم كله</em>' : 'Egypt, the Gulf <em>and the whole world</em>',
      p: ar ? 'نخدم عملاء عرب وأجانب، والأسعار بالجنيه المصري مع دفع محلي فودافون كاش وإنستاباي.' : 'We serve Arab and international clients, priced in EGP with local Vodafone Cash and InstaPay payment.',
      cta: ar ? 'كل الخدمات' : 'All services', link: '/all' }
  ];
}

function heroHTML() {
  const slides = heroSlides().map((s, i) => '<div class="hero-slide' + (i === 0 ? ' active' : '') + '">' +
    '<div class="hero-copy"><span class="hero-eyebrow">' + icon('bolt') + esc(s.eyebrow) + '</span>' +
    '<h1>' + s.h1 + '</h1><p>' + esc(s.p) + '</p>' +
    '<div class="hero-cta"><a class="btn btn-primary btn-lg" href="' + s.link + '">' + esc(s.cta) + '</a>' +
    '<a class="btn btn-outline btn-lg" href="/policies">' + t('details') + '</a></div>' +
    '<div class="hero-meta"><div>' + icon('shield') + (state.lang === 'ar' ? 'ضمان تعويض' : 'Refill guarantee') + '</div>' +
    '<div>' + icon('lock') + t('noPassword') + '</div>' +
    '<div>' + icon('headset') + t('support') + '</div></div></div>' +
    '<div class="hero-art"><div class="hero-phone"><div class="phone-screen">' +
      '<div class="phone-row"><div class="phone-avatar"></div><div class="phone-line"></div></div>' +
      '<div class="phone-stat"><b>+12.4K</b><span>' + (state.lang === 'ar' ? 'متابعين جداد' : 'new followers') + '</span></div>' +
      '<div class="phone-bars"><i style="height:34%"></i><i style="height:52%"></i><i style="height:44%"></i><i style="height:70%"></i><i style="height:88%"></i><i style="height:62%"></i><i style="height:96%"></i></div>' +
      '<div class="phone-stat"><b>+38%</b><span>' + (state.lang === 'ar' ? 'زيادة في الوصول' : 'more reach') + '</span></div>' +
      '<div class="phone-row"><div class="phone-avatar"></div><div class="phone-line"></div></div>' +
    '</div></div>' +
    '<div class="hero-float f1">' + icon('bolt') + (state.lang === 'ar' ? 'بدء خلال 30 دقيقة' : 'Starts in 30 min') + '</div>' +
    '<div class="hero-float f2">' + icon('star') + '4.9 / 5</div></div></div>').join('');
  return '<section class="hero"><div class="container"><div class="hero-slider">' + slides +
    '<div class="hero-dots">' + heroSlides().map((s, i) => '<button data-hero-dot="' + i + '" class="' + (i === 0 ? 'active' : '') + '" aria-label="' + (i + 1) + '"></button>').join('') + '</div>' +
    '<div class="hero-arrows"><button data-hero-prev aria-label="prev">' + icon('chevronLeft') + '</button><button data-hero-next aria-label="next">' + icon('chevron') + '</button></div>' +
    '</div></div></section>';
}

function svcCard(s) {
  const fav = state.favs.includes(s.id);
  return '<article class="svc-card reveal' + (s.soldOut ? ' out' : '') + '">' +
    '<div class="svc-thumb"><a href="/product/' + s.id + '"><img src="' + art(s) + '" alt="' + esc(L(s.title)) + '" loading="lazy"></a>' +
      '<div class="svc-flags">' + (s.soldOut ? '<span class="flag off">' + t('soldOut') + '</span>' : '') +
      (s.featured ? '<span class="flag hot">' + t('hot') + '</span>' : '') +
      '<span class="flag off" style="background:var(--red)">' + discount(s) + '% ' + t('off') + '</span></div>' +
      '<button class="fav' + (fav ? ' on' : '') + '" data-fav="' + s.id + '" aria-label="fav">' + icon('heart') + '</button>' +
    '</div>' +
    '<a class="svc-title" href="/product/' + s.id + '">' + esc(L(s.title)) + '</a>' +
    '<div class="svc-meta"><span class="star">' + icon('star', 'fill') + s.rating + '</span><span>' + s.sold.toLocaleString('en-US') + ' ' + (state.lang === 'ar' ? 'طلب' : 'sold') + '</span></div>' +
    '<div class="svc-price">' + (s.from ? '<span class="from-label">' + (state.lang === 'ar' ? 'يبدأ من' : 'From') + '</span>' : '') + '<b>' + money(s.price) + '</b><s>' + money(s.old) + '</s></div>' +
    '<button class="svc-add" data-quick-add="' + s.id + '"' + (s.soldOut ? ' disabled' : '') + '>' + icon('cart') + (s.soldOut ? t('soldOut') : t('addShort')) + '</button>' +
  '</article>';
}

function rail(id, items) {
  return '<div class="rail-wrap"><div class="rail" data-rail="' + id + '">' + items.map(svcCard).join('') + '</div></div>';
}
function railNav(id) {
  return '<div class="rail-nav"><button class="prev" data-rail-prev="' + id + '">' + icon('chevronLeft') + '</button>' +
    '<button class="next" data-rail-next="' + id + '">' + icon('chevron') + '</button></div>';
}

function renderHome() {
  const ar = state.lang === 'ar';
  const featured = SERVICES.find((s) => s.featured);
  const catCards = CATS.map((c) => '<a class="cat-card reveal" href="/collection/' + c.id + '" style="--g1:' + c.grad[0] + ';--g2:' + c.grad[1] + ';--glow:' + c.grad[0] + '22">' +
    '<span class="cat-tag">' + esc(L(c.tag)) + '</span>' +
    '<span class="cat-icon">' + icon(c.icon) + '</span>' +
    '<h3>' + esc(L(c.name)) + '</h3><p>' + esc(L(c.desc)) + '</p>' +
    '<span class="cat-foot"><span>' + catServices(c.id).length + ' ' + t('services') + '</span>' + icon('arrow') + '</span></a>').join('');

  const featuredBlock = '<div class="featured reveal"><div class="featured-art"><span class="featured-badge">' + t('hot') + '</span>' +
    '<img src="' + art(featured) + '" alt="' + esc(L(featured.title)) + '"></div>' +
    '<div class="featured-body"><h3>' + esc(L(featured.title)) + '</h3>' +
    '<p class="lead">' + (ar ? 'أفضل سعر للمتابع في المتجر — باقة مختارة لأصحاب المتاجر والبراندات اللي عايزين نمو ثابت.' : 'The best price per follower in the store — picked for shops and brands that want steady growth.') + '</p>' +
    '<ul class="featured-list">' + L(featured.desc).map((d) => '<li>' + icon('check') + esc(d) + '</li>').join('') + '</ul>' +
    '<div class="featured-price"><span class="price-now">' + money(featured.price) + '</span><s class="price-old">' + money(featured.old) + '</s>' +
    '<span class="save-badge">' + discount(featured) + '% ' + t('off') + '</span></div>' +
    '<div class="featured-actions"><a class="btn btn-primary" href="/product/' + featured.id + '">' + t('order') + '</a>' +
    '<button class="btn btn-ghost" data-quick-add="' + featured.id + '">' + icon('cart') + t('addToCart') + '</button></div></div></div>';

  const stats = '<div class="stats">' + STATS.map((s) => '<div class="stat reveal"><b data-count="' + s.value + '" data-dec="' + (s.decimals || 0) + '" data-suffix="' + esc(s.suffix) + '">0</b><span>' + esc(L(s.label)) + '</span></div>').join('') + '</div>';

  const promo = '<div class="promo reveal"><div><h3>' + (ar ? 'أول طلب؟ خد 10% على طول' : 'First order? Take 10% off') + '</h3>' +
    '<p>' + (ar ? 'استخدم الكود عند إتمام الطلب، والخصم بيتحسب على السلة كلها.' : 'Use the code at checkout and the discount applies to the whole cart.') + '</p>' +
    '<div class="promo-code">' + icon('bolt') + 'SOU10</div></div>' +
    '<a class="btn btn-primary btn-lg" href="/collection/grow">' + (ar ? 'اطلب الحين' : 'Order now') + '</a></div>';

  const features = '<div class="feature-grid">' + FEATURES.map((f) => '<div class="feature reveal"><span class="f-ico">' + icon(f.icon) + '</span><div><h4>' + esc(L(f.title)) + '</h4><p>' + esc(L(f.text)) + '</p></div></div>').join('') + '</div>';

  const grow = SERVICES.slice().sort((a, b) => b.sold - a.sold).slice(0, 6);

  const contactBanner = '<div class="contact-banner reveal"><div><h3>' + (ar ? 'محتاج مساعدة تختار الباقة المناسبة؟' : 'Not sure which pack fits you?') + '</h3>' +
    '<p>' + (ar ? 'اختار من الأقسام اللي تناسب هدفك، وكل خدمة فيها تفاصيلها وسعرها قبل الطلب.' : 'Pick the category that fits your goal; every service lists its details and price before you order.') + '</p></div>' +
    '<a class="btn btn-primary btn-lg" href="/all">' + icon('cart') + (ar ? 'اختار خدمتك' : 'Browse services') + '</a></div>';

  const steps = '<div class="steps">' + STEPS.map((s) => '<div class="step reveal"><span class="s-ico">' + icon(s.icon) + '</span><h4>' + esc(L(s.title)) + '</h4><p>' + esc(L(s.text)) + '</p></div>').join('') + '</div>';

  const reviews = '<div class="reviews">' + TESTIMONIALS.map((r) => '<div class="review reveal"><div class="stars">' + Array(r.stars).fill('<span class="ico fill"><svg viewBox="0 0 24 24">' + ICONS.star + '</svg></span>').join('') + '</div>' +
    '<p>' + esc(L(r.text)) + '</p><div class="who"><span class="avatar">' + esc(L(r.name).charAt(0)) + '</span><div><b>' + esc(L(r.name)) + '</b><span>' + esc(L(r.city)) + '</span></div></div></div>').join('') + '</div>';


  const catSections = ['grow', 'design', 'web', 'subs'].map((cid) => {
    const c = catById(cid);
    return '<section class="section tight"><div class="container"><div class="section-head"><div><h2>' + (state.lang === 'ar' ? 'خدمات ' : '') + esc(L(c.name)) + '</h2><p>' + esc(L(c.desc)) + '</p></div>' +
      '<div class="head-actions"><a class="link" href="/collection/' + c.id + '">' + t('viewAll') + icon('arrow') + '</a>' + railNav(cid) + '</div></div>' + rail(cid, catServices(cid)) + '</div></section>';
  }).join('');

  return heroHTML() +
    '<section class="section"><div class="container"><div class="section-head"><div><h2>' + t('categories') + '</h2><p>' + (ar ? 'اختر نوع الخدمة اللي تحتاجها وابدأ من هنا' : 'Pick the service type you need and start from there.') + '</p></div>' +
      '<a class="link" href="/all">' + t('allServices') + icon('arrow') + '</a></div><div class="cat-grid">' + catCards + '</div></div></section>' +
    '<section class="section tight"><div class="container"><div class="section-head"><div><h2>' + (ar ? 'الخدمة المميزة' : 'Featured service') + '</h2><p>' + (ar ? 'أكتر باقة بيطلبها أصحاب المتاجر هذا الشهر.' : 'The pack shop owners order most this month.') + '</p></div></div>' + featuredBlock + '</div></section>' +
    '<section class="section tight"><div class="container">' + stats + '</div></section>' +
    '<section class="section tight"><div class="container">' + promo + '</div></section>' +
    '<section class="section"><div class="container"><div class="section-head"><div><h2>' + (ar ? 'ليه Sou mart' : 'Why Sou mart') + '</h2><p>' + (ar ? 'حاجات بنلتزم بيها في كل طلب.' : 'What we hold to on every order.') + '</p></div></div>' + features + '</div></section>' +
    '<section class="section tight"><div class="container"><div class="section-head"><div><h2>' + (ar ? 'زوّد متابعينك' : 'Grow your followers') + '</h2><p>' + (ar ? 'باقات المتابعين والمشاهدات الأكتر طلبًا.' : 'The most ordered follower and view packs.') + '</p></div>' +
      '<div class="head-actions"><a class="link" href="/collection/grow">' + t('viewAll') + icon('arrow') + '</a>' + railNav('grow') + '</div></div>' + rail('grow', grow) + '</div></section>' +
    '<section class="section tight"><div class="container">' + contactBanner + '</div></section>' +
    catSections +
    '<section class="section"><div class="container"><div class="section-head"><div><h2>' + (ar ? 'كيف تطلب' : 'How to order') + '</h2><p>' + (ar ? 'أربع خطوات وطلبك يبدأ.' : 'Four steps and your order starts.') + '</p></div></div>' + steps + '</div></section>' +
    '<section class="section tight"><div class="container"><div class="section-head"><div><h2>' + (ar ? 'آراء العملاء' : 'Client reviews') + '</h2><p>' + (ar ? 'تقييمات من طلبات حقيقية.' : 'Reviews from real orders.') + '</p></div>' +
      '<span class="chip green">' + icon('star') + '4.9 / 5</span></div>' + reviews + '</div></section>';
}


/* ============================================================
   Sou mart — pages: category, service, cart, policies, routing
   ============================================================ */

let sortMode = 'default';
const STATIC = /[?&]static=1/.test(location.search);
const root = () => document.getElementById('root');

/* ---------------- category / all ---------------- */
function sortServices(list) {
  const l = list.slice();
  if (sortMode === 'best') l.sort((a, b) => b.sold - a.sold);
  else if (sortMode === 'rate') l.sort((a, b) => b.rating - a.rating);
  else if (sortMode === 'low') l.sort((a, b) => a.price - b.price);
  else if (sortMode === 'high') l.sort((a, b) => b.price - a.price);
  else l.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.sold - a.sold);
  return l;
}

function renderCategory(catId) {
  const ar = state.lang === 'ar';
  const isAll = catId === 'all';
  const cat = isAll ? null : catById(catId);
  if (!isAll && !cat) return renderHome();

  const sortSel = '<select class="sort-select" data-sort>' +
    ['default', 'best', 'rate', 'low', 'high'].map((k) => '<option value="' + k + '"' + (sortMode === k ? ' selected' : '') + '>' + t('sort' + k.charAt(0).toUpperCase() + k.slice(1)) + '</option>').join('') + '</select>';

  const crumbs = '<div class="crumbs"><a href="/">' + t('home') + '</a>' + icon('chevron') +
    (isAll ? '<span>' + t('allServices') + '</span>' : '<a href="/all">' + t('allServices') + '</a>' + icon('chevron') + '<span>' + esc(L(cat.name)) + '</span>') + '</div>';

  if (isAll) {
    const groups = CATS.map((c) => {
      const list = sortServices(catServices(c.id));
      if (!list.length) return '';
      return '<section class="section tight"><div class="container"><div class="section-head"><div><h2>' + esc(L(c.name)) + '</h2><p>' + esc(L(c.desc)) + '</p></div>' +
        '<a class="link" href="/collection/' + c.id + '">' + t('viewAll') + icon('arrow') + '</a></div>' +
        '<div class="svc-grid">' + list.map(svcCard).join('') + '</div></div></section>';
    }).join('');
    return '<div class="page"><div class="container">' + crumbs +
      '<div class="page-head"><div><h1>' + t('allServices') + '</h1><p>' + SERVICES.length + ' ' + t('services') + ' — ' + CATS.length + ' ' + t('categories') + '</p></div>' + sortSel + '</div>' +
      '</div></div>' + groups;
  }

  const list = sortServices(catServices(catId));
  return '<div class="page"><div class="container">' + crumbs +
    '<div class="page-head"><div><h1>' + esc(L(cat.name)) + '</h1><p>' + esc(L(cat.desc)) + ' — ' + list.length + ' ' + t('services') + '</p></div>' + sortSel + '</div>' +
    '<div class="svc-grid">' + list.map(svcCard).join('') + '</div>' +
    '</div></div>';
}

/* ---------------- service page ---------------- */
function renderService(id) {
  const s = byId(id);
  if (!s) return renderHome();
  const ar = state.lang === 'ar';
  const cat = catById(s.cat);
  const thumbs = [0, 1, 2].map((v) => '<button class="' + (v === 0 ? 'on' : '') + '" data-thumb="' + v + '"><img src="' + art(s, v) + '" alt=""></button>').join('');
  const isSub = s.cat === 'subs';
  const fields = [s.field, s.field2].filter(Boolean);

  const fieldBlocks = fields.map((f, i) => {
    const fid = 'customField' + i;
    const tag = f.type === 'textarea' ? 'textarea' : 'input';
    const attrs = f.type === 'textarea' ? 'rows="4"' : 'type="' + f.type + '"';
    return '<div class="field-block"><label for="' + fid + '">' + esc(L(f.label)) + '<span class="req">*</span></label>' +
      '<' + tag + ' class="input' + (f.type === 'textarea' ? ' textarea' : '') + '" id="' + fid + '" ' + attrs + ' placeholder="' + esc(L(f.placeholder)) + '" data-field-input="' + i + '"></' + tag + '>' +
      (i === 0 ? '<div class="err-msg" data-field-err>' + t('required') + '</div>' : '') +
      '</div>';
  }).join('');

  const policyBox = isSub ? '<div class="policy-box" style="margin-top:18px"><h3>' + icon('refresh') + (ar ? 'سياسة الاستبدال والاسترجاع' : 'Replacement & refund policy') + '</h3>' +
    '<p>' + (ar ? 'خدمات الاشتراكات ليها استبدال أو استرجاع إذا الحساب انقفل خلال 7 أيام من التفعيل.' : 'Subscription services are replaced or refunded if the account closes within 7 days of activation.') + '</p>' +
    '<ol>' + (ar ? [
      'إذا الحساب انقفل خلال أول 7 أيام من التفعيل: نستبدله بحساب جديد مجانًا، أو نرجّع المبلغ كامل حسب اختيارك.',
      'إذا المشكلة في بيانات الدخول، بنحلها في نفس اليوم قبل أي استبدال.',
      'بعد 7 أيام الاشتراك مسؤولية العميل، وما فيه استرجاع إلا إذا الخدمة ما اشتغلتش من الأساس.',
      'نحتاج إثبات المشكلة (سكرين شوت) قبل الاستبدال أو الاسترجاع.'
    ] : [
      'If the account closes within the first 7 days: free replacement, or a full refund - your choice.',
      'If the issue is the login details, we fix it the same day before any replacement.',
      'After 7 days the subscription is the client responsibility; refunds apply only if the service never worked.',
      'We need proof of the issue (a screenshot) before replacing or refunding.'
    ]).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
    '<p style="margin-top:12px;color:var(--muted);font-size:12.5px">' + (ar ? 'التفاصيل الكاملة في صفحة السياسات.' : 'Full details on the policies page.') + '</p></div>' : '';

  const deliveryBox = s.delivery ? '<div class="policy-box" style="margin-top:18px"><h3>' + icon('clock') + (ar ? 'مدة التسليم' : 'Delivery time') + '</h3>' +
    '<p>' + esc(L(s.delivery)) + '</p>' +
    '<p style="margin-top:10px;color:var(--muted);font-size:12.5px">' + (ar ? 'الخدمة هذي ما تسليم فوري، بنبدأ بعد تأكيد الدفع واستلام الوصف كامل.' : 'This is not an instant service; work starts after payment and a complete brief.') + '</p></div>' : '';

  const replaceBox = s.replace ? '<div class="policy-box" style="margin-top:18px"><h3>' + icon('shield') + (ar ? 'سياسة استبدال الحساب' : 'Account replacement policy') + '</h3>' +
    '<p>' + esc(L(s.replace)) + '</p>' +
    '<p style="margin-top:10px;color:var(--muted);font-size:12.5px">' + (ar ? 'نحتاج سكرين شوت للمشكلة ورقم الطلب قبل أي استبدال.' : 'We need a screenshot of the issue and the order number before any replacement.') + '</p></div>' : '';

  const caveatBox = s.caveat ? '<div class="policy-box warn" style="margin-top:18px"><h3>' + icon('shield') + (ar ? 'ملاحظة على السعر' : 'Price note') + '</h3><p>' + esc(L(s.caveat)) + '</p></div>' : '';

  const related = SERVICES.filter((x) => x.cat === s.cat && x.id !== s.id).slice(0, 4);

  const galleryCol = '<div class="gallery-col">' +
      '<div class="gallery"><div class="gallery-main"><img id="galleryImg" src="' + art(s) + '" alt="' + esc(L(s.title)) + '"></div>' +
      '<div class="gallery-thumbs">' + thumbs + '</div></div>' +
    '</div>';

  const buyCol = '<div class="buy-col"><div class="buy-box">' +
      '<h1>' + esc(L(s.title)) + '</h1>' +
      '<div class="buy-meta"><span class="chip">' + icon('star') + s.rating + '</span>' +
        '<span class="chip">' + icon('cart') + s.sold.toLocaleString('en-US') + ' ' + (ar ? 'طلب' : 'orders') + '</span>' +
        '<span class="chip green">' + icon('check') + (s.soldOut ? t('soldOut') : (ar ? 'متاح' : 'Available')) + '</span>' +
        '<span class="chip">' + icon('clock') + esc(L(s.speed)) + '</span></div>' +
      '<div class="buy-price">' + (s.from ? '<span class="from-label">' + (ar ? 'يبدأ من' : 'From') + '</span>' : '') +
        '<b>' + money(s.price) + '</b><s>' + money(s.old) + '</s>' +
        '<span class="save-badge">' + discount(s) + '% ' + t('off') + '</span></div>' +
      (s.cat === 'accounts' ? '<div class="price-note">' + icon('clock') + (ar ? 'السعر بيتأكد قبل الدفع النهائي' : 'The price is confirmed before final payment') + '</div>' : '') +
      (s.srcUSD ? '<div class="src-price">' + (ar ? 'السعر الأساسي ' + s.srcUSD + '$ — التحويل بسعر 1$ = ' + FX.perUSD.EGP + ' ج.م (المصدر ' + FX.source + '، ' + FX.updated + ')' : 'Base price $' + s.srcUSD + ' — converted at 1 USD = ' + FX.perUSD.EGP + ' EGP (' + FX.source + ', ' + FX.updated + ')') + '</div>' : '') +
      fieldBlocks +
      '<div class="field-block"><label>' + t('qty') + '</label>' +
        '<div class="qty"><button data-qty="-1">' + icon('minus') + '</button><input id="qtyInput" type="number" value="1" min="1" max="20" data-qty-input><button data-qty="1">' + icon('plus') + '</button></div>' +
        '<div class="hint">' + t('quantityNote') + '</div></div>' +
      '<div class="buy-actions"><button class="btn btn-primary btn-lg" data-add-to-cart="' + s.id + '"' + (s.soldOut ? ' disabled' : '') + '>' + icon('cart') + t('addToCart') + '</button>' +
        '<button class="btn btn-outline btn-lg" data-buy-now="' + s.id + '"' + (s.soldOut ? ' disabled' : '') + '>' + t('buyNow') + '</button></div>' +
      '<div class="trust-row"><div>' + icon('lock') + t('noPassword') + '</div><div>' + icon('wallet') + t('safePay') + '</div><div>' + icon('headset') + t('support') + '</div></div>' +
    '</div></div>';

  const panelCol = '<div class="panel-col">' +
      '<div class="panel"><h3>' + t('specs') + '</h3><ul class="bullets">' + L(s.desc).map((d) => '<li>' + icon('check') + esc(d) + '</li>').join('') + '</ul>' +
      '<div class="spec-table">' +
        '<div class="spec"><span>' + t('speed') + '</span><b>' + esc(L(s.speed)) + '</b></div>' +
        '<div class="spec"><span>' + t('guarantee') + '</span><b>' + esc(L(s.refill)) + '</b></div>' +
        '<div class="spec"><span>' + t('orders') + '</span><b>' + s.sold.toLocaleString('en-US') + '</b></div>' +
        '<div class="spec"><span>' + t('rating') + '</span><b>' + s.rating + ' / 5</b></div>' +
        (s.specs || []).map((x) => '<div class="spec"><span>' + esc(L(x.k)) + '</span><b>' + esc(L(x.v)) + '</b></div>').join('') +
      '</div></div>' + policyBox + deliveryBox + replaceBox + caveatBox +
    '</div>';

  return '<div class="page"><div class="container">' +
    '<div class="crumbs"><a href="/">' + t('home') + '</a>' + icon('chevron') +
      '<a href="/collection/' + cat.id + '">' + esc(L(cat.name)) + '</a>' + icon('chevron') + '<span>' + esc(L(s.title)) + '</span></div>' +
    '<div class="svc-page">' + galleryCol + buyCol + panelCol + '</div>' +

    (related.length ? '<section class="section tight"><div class="section-head"><div><h2>' + t('related') + '</h2></div>' +
      '<a class="link" href="/collection/' + cat.id + '">' + t('viewAll') + icon('arrow') + '</a></div>' +
      '<div class="svc-grid">' + related.map(svcCard).join('') + '</div></section>' : '') +
    '</div>' +
    '<div class="sticky-buy"><div><div class="p">' + (s.from ? (ar ? 'يبدأ من ' : 'From ') : '') + money(s.price) + '</div><span style="font-size:11.5px;color:var(--muted)">' + esc(L(s.speed)) + '</span></div>' +
      '<button class="btn btn-primary" data-add-to-cart="' + s.id + '"' + (s.soldOut ? ' disabled' : '') + '>' + icon('cart') + t('addShort') + '</button></div>';
}

/* ---------------- cart ---------------- */
function svcFields(s) { return [s.field, s.field2].filter(Boolean); }
function lineMissing(line, s) {
  const f = svcFields(s);
  return f.some((_, j) => !(line.fields && line.fields[j] && String(line.fields[j]).trim()));
}

function cartLineHTML(line, i) {
  const s = byId(line.id);
  if (!s) return '';
  const missing = lineMissing(line, s);
  const ar = state.lang === 'ar';
  const fieldsHTML = svcFields(s).map((f, j) => {
    const val = (line.fields && line.fields[j]) || '';
    const bad = !String(val).trim();
    const tag = f.type === 'textarea' ? 'textarea' : 'input';
    const attrs = f.type === 'textarea' ? 'rows="2"' : 'type="' + f.type + '"';
    return '<div class="field-row"><label>' + esc(L(f.label)) + ' <span style="color:var(--red)">*</span>' + (bad ? ' — <span style="color:var(--red)">' + t('fieldRequired') + '</span>' : '') + '</label>' +
      '<' + tag + ' class="input' + (bad ? ' err' : '') + '" ' + attrs + ' value="' + esc(val) + '" placeholder="' + esc(L(f.placeholder)) + '" data-cart-field="' + i + '" data-fi="' + j + '">' + (tag === 'textarea' ? esc(val) : '') + '</' + tag + '></div>';
  }).join('');
  return '<div class="cart-line' + (missing ? ' missing' : '') + '">' +
    '<div class="thumb"><a href="/product/' + s.id + '"><img src="' + art(s) + '" alt=""></a></div>' +
    '<div><h4><a href="/product/' + s.id + '">' + esc(L(s.title)) + '</a></h4>' +
      '<div class="line-price">' + money(s.price * line.qty) + (line.qty > 1 ? ' <span style="color:var(--muted);font-weight:700;font-size:12px">(' + line.qty + ' × ' + money(s.price) + ')</span>' : '') + '</div>' +
      fieldsHTML + '</div>' +
    '<div class="right"><button class="remove" data-cart-remove="' + i + '" aria-label="' + t('remove') + '">' + icon('trash') + '</button>' +
      '<div class="qty"><button data-cart-qty="-1" data-i="' + i + '">' + icon('minus') + '</button>' +
        '<input type="number" value="' + line.qty + '" min="1" max="20" data-cart-qty-input="' + i + '">' +
        '<button data-cart-qty="1" data-i="' + i + '">' + icon('plus') + '</button></div></div>' +
  '</div>';
}

function renderCart() {
  const ar = state.lang === 'ar';
  const sub = cartSubtotal();
  const rate = couponRate();
  const off = Math.round(sub * rate);
  const total = cartTotal();

  if (!state.cart.length) {
    return '<div class="page"><div class="container"><div class="crumbs"><a href="/">' + t('home') + '</a>' + icon('chevron') + '<span>' + t('cart') + '</span></div>' +
      '<div class="cart-empty">' + icon('cart') + '<h3>' + t('cartEmpty') + '</h3><p>' + t('cartEmptyText') + '</p>' +
      '<a class="btn btn-primary" href="/all">' + t('browse') + '</a></div></div></div>';
  }

  return '<div class="page"><div class="container">' +
    '<div class="crumbs"><a href="/">' + t('home') + '</a>' + icon('chevron') + '<span>' + t('cart') + '</span></div>' +
    '<div class="page-head"><div><h1>' + t('cart') + '</h1><p>' + cartCount() + ' ' + t('services') + '</p></div>' +
      '<a class="btn btn-ghost" href="/all">' + t('continueShopping') + '</a></div>' +
    '<div class="cart-layout"><div class="cart-list">' + state.cart.map(cartLineHTML).join('') + '</div>' +
      '<aside class="summary"><h3>' + t('orderSummary') + '</h3>' +
        '<div class="sum-row"><span>' + t('subtotal') + '</span><b>' + money(sub) + '</b></div>' +
        (off ? '<div class="sum-row"><span>' + t('discount') + ' (' + state.coupon + ')</span><span class="off">-' + money(off) + '</span></div>' : '') +
        '<div class="sum-row total"><span>' + t('total') + '</span><b>' + money(total) + '</b></div>' +
        '<div class="coupon"><input class="input" placeholder="' + t('coupon') + '" value="' + esc(state.coupon) + '" data-coupon-input>' +
          '<button class="btn btn-ghost" data-coupon-apply>' + t('apply') + '</button></div>' +
        '<button class="btn btn-primary btn-block btn-lg" data-checkout>' + icon('cart') + t('checkout') + '</button>' +
        '<button class="btn btn-ghost btn-block" style="margin-top:8px" disabled>' + icon('wallet') + t('payCard') + '</button>' +
        '<div class="pay-note">' + t('payNote') + '<br>' + (ar ? 'السعر النهائي يتأكد قبل الدفع.' : 'The final price is confirmed before payment.') + '</div>' +
      '</aside></div></div></div>';
}

/* ---------------- policies ---------------- */
function renderPolicies() {
  const ar = state.lang === 'ar';
  const P = ar ? [
    { id: 'order', h: 'كيف يتم الطلب', p: ['اختر الخدمة، واكتب الرابط أو اليوزر في الحقل المطلوب، وأضفها للسلة. إذا كان الحقل فاضي ما نقدر نستلم الطلب لأننا ما بنعرف نوصّله.', 'بعد إتمام الطلب يوصلك ملخص الطلب، انسخه وأرسله لنا ونأكد لك الطلب وطريقة الدفع. التنفيذ يبدأ بعد تأكيد التحويل.'] },
    { id: 'payment', h: 'الدفع والأسعار', p: ['الدفع حالياً فودافون كاش أو إنستاباي. الدفع بالكارت يكون متاح بعد إضافة بوابة الدفع المصرية.', 'كل الأسعار بالجنيه المصري وشاملة التنفيذ، وتقدر تبدّل العملة من أعلى الصفحة (جنيه / ريال / دولار) بسعر صرف معلن ومكتوب تاريخه.', 'السعر النهائي يتأكد قبل الدفع، وأي فرق يوضّح لك قبل ما تدفع.'] },
    { id: 'refund', h: 'الاسترجاع والاستبدال', p: ['إذا الخدمة ما اشتغلت من الأساس، نرجّع المبلغ كامل أو ننفّذها مرة ثانية — حسب اختيارك.', 'إذا قلّ العدد في فترة الضمان المكتوبة في صفحة الخدمة، نعوّضه لك مجاناً.', 'استرجاع المبلغ يتم على نفس وسيلة الدفع خلال 3 أيام عمل من الموافقة.'] },
    { id: 'subs', h: 'سياسة اشتراكات المواقع', p: ['اشتراكات المواقع (نتفليكس، سبوتيفاي، شاهد، يوتيوب بريميوم، كانفا وغيرها) لها استبدال أو استرجاع إذا انقفل الحساب خلال 7 أيام من التفعيل.', 'إذا المشكلة في بيانات الدخول نحلّها في نفس اليوم قبل أي استبدال.', 'بعد 7 أيام، الاشتراك مسؤولية العميل وما فيه استرجاع إلا إذا الخدمة ما اشتغلت من الأساس.', 'نحتاج إثبات للمشكلة (سكرين شوت) قبل الاستبدال أو الاسترجاع.'] },
    { id: 'accounts', h: 'سياسة الحسابات الجاهزة', p: ['الحسابات الجاهزة توصلك ببيانات دخولها كاملة (الإيميل والباسورد) على إيميل الاستلام اللي تكتبه في الطلب.', 'كل حساب مواصفاته مكتوبة في صفحته: المنصة، عدد المتابعين، سنة الإنشاء، وهل الإيميل يجي معه.', 'إذا انقفل الحساب خلال 48 ساعة من التسليم نستبدله بحساب ثاني بنفس المواصفات أو نرجّع المبلغ كامل، بشرط ما تغيّر بيانات الدخول ولا تخالف شروط المنصة.', 'غيّر الباسورد أول ما تستلم، وبعدها الحساب مسؤوليتك في حدود شروط المنصة.', 'خدمة التوثيق مدتها من 30 لـ60 يوم حسب المنصة، وما فيه ضمان قبول من المنصة نفسها.'] },
    { id: 'privacy', h: 'الخصوصية والبيانات', p: ['ما نطلب باسورد حسابك أبداً. اللي نحتاجه رابط الحساب أو البوست أو الإيميل بس.', 'نستخدم بيانات الطلب لتنفيذ الخدمة والتواصل معك فقط، وما نشاركها مع أي طرف ثاني.', 'إذا تبي نحذف بيانات طلبك بعد التنفيذ، أرسل لنا ونحذفها.'] },
    { id: 'terms', h: 'شروط الاستخدام', p: ['الخدمة مخصصة للنمو والوصول، وما فيه ضمان لنتيجة تجارية معينة.', 'ممنوع استخدام الخدمة في أنشطة مخالفة أو محتوى مسيء.', 'لنا حق رفض أو إلغاء أي طلب مخالف للشروط مع استرجاع المبلغ.'] },
    { id: 'support', h: 'الدعم والتواصل', p: ['الدعم طول أيام الأسبوع بالعربي والإنجليزي.', 'وقت الرد المعتاد من 15 دقيقة لساعتين في مواعيد العمل.'] }
  ] : [
    { id: 'order', h: 'How ordering works', p: ['Pick a service, add the account or post link in the required field, then add it to the cart. An order cannot be submitted with an empty field because we would not be able to deliver it.', 'After checkout you get a WhatsApp message with the order details and payment instructions. Delivery starts once the transfer is confirmed.'] },
    { id: 'payment', h: 'Payment & pricing', p: ['Payment is currently Vodafone Cash or InstaPay to the store number. Card payment comes once the Egyptian payment gateway is added.', 'All prices are in EGP and include delivery. Prices shown are provisional until the final list is approved.'] },
    { id: 'refund', h: 'Refunds & replacement', p: ['If a service never worked, you get a full refund or a free re-run — your choice.', 'If a count drops inside the guarantee window listed on the service page, we refill it free.', 'Refunds are returned to the same payment method within 3 business days of approval.'] },
    { id: 'subs', h: 'Subscription policy', p: ['Website subscriptions (Netflix, Spotify, Shahid, YouTube Premium, Canva and others) are replaced or refunded if the account closes within 7 days of activation.', 'If the issue is the login details, we fix it the same day before any replacement.', 'After 7 days the subscription is the client\'s responsibility; refunds apply only if the service never worked.', 'We need proof of the issue (a screenshot) before replacing or refunding.'] },
    { id: 'accounts', h: 'Ready accounts policy', p: ['Ready accounts are delivered with their full login details (email and password) to the email you enter in the order.', 'Every account lists its specs on the service page: platform, follower count, creation year and whether the email comes with it.', 'If an account closes within 48 hours of delivery we replace it with one of the same specs or refund in full, provided you did not change the login details or break the platform rules.', 'Change the password as soon as you receive it; after that the account is your responsibility under the platform rules.', 'Verification takes 30 to 60 days depending on the platform, and no platform guarantees approval.'] },
    { id: 'privacy', h: 'Privacy & data', p: ['We never ask for your password. We only need the account link, post link or email.', 'Order data is used to deliver the service and talk to you, and is not shared with anyone else.', 'If you want your order data deleted after delivery, message us on WhatsApp.'] },
    { id: 'terms', h: 'Terms of use', p: ['The service is for growth and reach; no specific commercial result is guaranteed.', 'Using the service for illegal activity or abusive content is not allowed.', 'We may refuse or cancel any order that breaks these terms and refund it.'] },
    { id: 'support', h: 'Support', p: ['Support runs on WhatsApp all week in Arabic and English.', 'Typical reply time is 15 minutes to 2 hours during working hours.'] }
  ];

  return '<div class="page"><div class="container">' +
    '<div class="crumbs"><a href="/">' + t('home') + '</a>' + icon('chevron') + '<span>' + t('policies') + '</span></div>' +
    '<div class="page-head"><div><h1>' + t('policiesTitle') + '</h1><p>' + t('policiesText') + '</p></div></div>' +
    '<div class="policy-layout"><nav class="policy-nav">' + P.map((x, i) => '<a href="/policies#' + x.id + '"' + (i === 0 ? ' class="on"' : '') + '>' + esc(x.h) + '</a>').join('') + '</nav>' +
      '<div class="policy-body">' + P.map((x) => '<h2 id="' + x.id + '">' + esc(x.h) + '</h2>' + x.p.map((y) => '<p>' + esc(y) + '</p>').join('')).join('') +
      '<div class="policy-box" style="margin-top:24px"><h3>' + icon('whatsapp') + t('support') + '</h3><p>' + (ar ? 'لأي سؤال عن الاسترجاع أو الاستبدال كلّمنا على واتساب وهنرد عليك بسرعة.' : 'For any refund or replacement question, message us on WhatsApp.') + '</p>' +
      '</div>' +
      '</div></div></div></div>';
}

/* ---------------- checkout ---------------- */
function orderText() {
  const ar = state.lang === 'ar';
  const lines = state.cart.map((l, i) => {
    const s = byId(l.id);
    const fl = svcFields(s).map((f, j) => '\n   ' + L(f.label) + ': ' + ((l.fields && l.fields[j]) || '')).join('');
    return (i + 1) + '. ' + L(s.title) + '\n   ' + (ar ? 'الكمية' : 'Qty') + ': ' + l.qty + ' × ' + moneyEGP(s.price) + ' = ' + moneyEGP(s.price * l.qty) + fl;
  }).join('\n');
  const off = Math.round(cartSubtotal() * couponRate());
  return (ar ? 'طلب جديد من Sou mart' : 'New Sou mart order') + '\n\n' + lines +
    '\n\n' + (ar ? 'الإجمالي' : 'Total') + ': ' + moneyEGP(cartTotal()) +
    (off ? '\n' + (ar ? 'كود الخصم' : 'Coupon') + ': ' + state.coupon + ' (-' + moneyEGP(off) + ')' : '');
}

function openCheckout() {
  const missing = state.cart.some((l) => { const s = byId(l.id); return s && lineMissing(l, s); });
  if (missing) {
    toast(t('missingFields'));
    document.querySelectorAll('[data-cart-field]').forEach((el) => { if (!el.value.trim()) el.classList.add('err'); });
    return;
  }
  const ar = state.lang === 'ar';
  const ref = 'SM-' + Date.now().toString(36).toUpperCase().slice(-6);
  const text = orderText() + '\n\n' + (ar ? 'رقم الطلب' : 'Order ref') + ': ' + ref;
  const m = document.createElement('div');
  m.className = 'modal open';
  m.innerHTML = '<div class="modal-card"><button class="modal-close" data-close-modal>' + icon('close') + '</button>' +
    '<h3>' + t('orderReady') + '</h3><p>' + t('orderReadyText') + '</p>' +
    '<div class="kv"><span>' + (ar ? 'رقم الطلب' : 'Order ref') + '</span><b>' + ref + '</b></div>' +
    '<div class="kv"><span>' + t('total') + '</span><b>' + money(cartTotal()) + '</b></div>' +
    ((state.currency || 'EGP') !== 'EGP' ? '<div class="kv"><span>' + (ar ? 'يعادل بالجنيه' : 'In EGP') + '</span><b>' + moneyEGP(cartTotal()) + '</b></div>' : '') +
    '<div class="order-preview">' + esc(text) + '</div>' +
    '<h4 class="pay-title">' + (ar ? 'اختاري طريقة الدفع' : 'Choose payment method') + '</h4>' +
    ((state.currency || 'EGP') !== 'EGP'
      ? '<div class="pay-opt pay-off"><div class="pay-head">' + icon('wallet') + '<b>PayPal — ' + (ar ? 'بطاقة بدون حساب' : 'card, no account needed') + '</b> <span class="soon">' + (ar ? 'قريبًا' : 'soon') + '</span></div>' +
        '<div class="pay-body">' + (ar ? 'الدفع بالبطاقة للخليج هيتم تفعيله هنا أول ما حساب PayPal يشتغل.' : 'Card payment for the Gulf will be enabled here once the PayPal account is live.') + '</div></div>'
      : '') +
    '<div class="pay-opt"><div class="pay-head">' + icon('wallet') + '<b>' + (ar ? 'تحويل بنكي / إنستاباي' : 'Bank transfer / InstaPay') + '</b></div>' +
        '<div class="pay-body">' + (ar ? 'الاسم' : 'Name') + ': Asmaa Ramadan Salman<br>' + (ar ? 'البنك' : 'Bank') + ': Banque Misr<br>IBAN: <span class="mono" id="ibanVal">EG270002083108310245000010758</span> <button class="link-btn" data-copy-iban>' + (ar ? 'نسخ' : 'Copy') + '</button></div></div>' +
    '<div class="pay-opt"><div class="pay-head">' + icon('wallet') + '<b>Binance Pay</b></div>' +
      '<div class="pay-body">Pay ID: <span class="mono">1036818594</span> — ' + (ar ? 'متاح لكل الدول' : 'available worldwide') + '</div></div>' +
    '<div class="pay-opt pay-off"><div class="pay-head">' + icon('wallet') + '<b>USDT (TRC20)</b> <span class="soon">' + (ar ? 'قريبًا' : 'soon') + '</span></div>' +
      '<div class="pay-body">' + (ar ? 'عنوان المحفظة هيتم إضافته هنا.' : 'Wallet address coming here.') + '</div></div>' +
    '<div class="pay-opt pay-off"><div class="pay-head">' + icon('wallet') + '<b>' + (ar ? 'مدى / كي نت / STC Pay / Apple Pay' : 'mada / KNET / STC Pay / Apple Pay') + '</b> <span class="soon">' + (ar ? 'قريبًا' : 'soon') + '</span></div>' +
      '<div class="pay-body">' + (ar ? 'محتاجة بوابة دفع خليجية وسجل تجاري — مش متاحة للدفع دلوقتي.' : 'Needs a Gulf gateway and commercial registration — not payable yet.') + '</div></div>' +
    '<p class="pay-note">' + (ar ? 'بعد التحويل ابعت إثبات الدفع على بوت التليجرام <b>@Soumartordersbot</b> مع رقم الطلب <b>' + ref + '</b>، ونأكدلك الطلب ونبدأ التنفيذ.' : 'After paying, send the receipt to <b>@Soumartordersbot</b> with order ref <b>' + ref + '</b>.') + '</p>' +
    '<div class="modal-actions">' + (botCartPayload() ? '<a class="btn btn-primary" href="https://t.me/Soumartordersbot?start=' + botCartPayload() + '" target="_blank" rel="noopener">' + icon('send') + (ar ? 'أرسل السلة للبوت' : 'Send cart to bot') + '</a>' : '<p class="pay-note">' + (ar ? 'السلة أكبر من حد البوت (٨ بنود / ٥١ حرف) — استخدمي واتساب.' : 'Cart exceeds bot limit — use WhatsApp.') + '</p>') +
    '<a class="btn btn-ghost" href="https://t.me/Soumartordersbot?start=' + encodeURIComponent(ref) + '" target="_blank" rel="noopener">' + icon('send') + (ar ? 'أرسل الإثبات على تليجرام' : 'Send receipt on Telegram') + '</a>' +
    '<a class="btn btn-ghost" href="https://wa.me/' + STORE.whatsapp + '?text=' + encodeURIComponent(text) + '" target="_blank" rel="noopener">' + icon('whatsapp') + t('sendOrder') + '</a>' +
    '<button class="btn btn-ghost" data-close-modal>' + t('close') + '</button></div>' +
    '<div class="copy-row"><button class="link-btn" data-copy-order>' + icon('check') + t('copyOrder') + '</button></div>' +
    '<p style="margin-top:10px;font-size:12.5px;color:var(--muted)">' + t('orderSendNote') + '</p></div>';
  document.body.appendChild(m);
  document.body.classList.add('modal-open');
}

/* ---------------- search ---------------- */
function searchHTML() {
  return '<div class="search-overlay" id="searchOverlay"><div class="search-box">' +
    '<div class="search-input-row">' + icon('search') + '<input id="searchInput" placeholder="' + t('search') + '" autocomplete="off">' +
      '<button class="icon-btn" data-search-close>' + icon('close') + '</button></div>' +
    '<div class="search-results" id="searchResults"><div class="search-empty">' + t('search') + '</div></div></div></div>';
}

function runSearch(q) {
  const box = document.getElementById('searchResults');
  if (!box) return;
  const term = (q || '').trim().toLowerCase();
  if (!term) { box.innerHTML = '<div class="search-empty">' + t('search') + '</div>'; return; }
  const hits = SERVICES.filter((s) => (L(s.title) + ' ' + L(catById(s.cat).name) + ' ' + s.title.en).toLowerCase().includes(term)).slice(0, 8);
  box.innerHTML = hits.length ? hits.map((s) => '<a href="/product/' + s.id + '" data-search-close><img src="' + art(s) + '" alt=""><div><b>' + esc(L(s.title)) + '</b><span>' + esc(L(catById(s.cat).name)) + ' — ' + money(s.price) + '</span></div></a>').join('')
    : '<div class="search-empty">' + t('searchEmpty') + '</div>';
}

/* ---------------- account modal ---------------- */
function openAccount() {
  const m = document.createElement('div');
  m.className = 'modal open';
  m.innerHTML = '<div class="modal-card"><button class="modal-close" data-close-modal>' + icon('close') + '</button>' +
    '<h3>' + t('accountTitle') + '</h3><p>' + t('accountText') + '</p>' +
    '<div class="modal-actions"><a class="btn btn-primary" href="/policies" data-close-modal>' + icon('shield') + t('track') + '</a>' +
    '<button class="btn btn-ghost" data-close-modal>' + t('close') + '</button></div></div>';
  document.body.appendChild(m);
  document.body.classList.add('modal-open');
}

/* ---------------- cart ops ---------------- */
function addToCart(id, fields, qty) {
  const s = byId(id);
  if (!s || s.soldOut) return;
  fields = fields || [];
  const key = (x) => (x || []).join('|');
  const existing = state.cart.find((l) => l.id === id && key(l.fields) === key(fields));
  if (existing) existing.qty = Math.min(20, existing.qty + (qty || 1));
  else state.cart.push({ id: id, qty: qty || 1, fields: fields.slice() });
  save();
  refreshChrome();
  toast(t('added'));
}

function refreshChrome() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = renderHeader();
  const newHeader = wrap.querySelector('.site-header');
  header.replaceWith(newHeader);
  const topbar = document.querySelector('.topbar');
  if (topbar) topbar.replaceWith(wrap.querySelector('.topbar'));
  const drawer = document.getElementById('drawer');
  if (drawer) drawer.replaceWith(wrap.querySelector('#drawer'));
  applyTheme(); applyLang();
  attachHeaderEvents();
}

/* ---------------- render & route ---------------- */

function updateSeo(parts) {
  const base = 'https://soumartstore.github.io';
  let title = 'Sou mart — خدمات السوشيال ميديا والاشتراكات';
  let desc = 'Sou mart: متابعين ومشاهدات وتفاعل لكل المنصات، واشتراكات مواقع بريميوم. أسعار بالجنيه المصري، دفع فودافون كاش وإنستاباي.';
  let path = '/';
  if (parts.length) {
    if (parts[0] === 'product' || parts[0] === 's') {
      const svc = byId(parts[1] || '');
      if (svc) { title = L(svc.title) + ' | Sou mart'; desc = L(svc.title) + ' — ' + (svc.desc ? L(svc.desc)[0] : '') ; path = '/product/' + svc.id; }
    } else if (parts[0] === 'collection' || parts[0] === 'c') {
      const cat = CATS.find(function (c) { return c.id === parts[1]; });
      if (cat) { title = L(cat.name) + ' | Sou mart'; path = '/collection/' + cat.id; }
    } else if (parts[0] === 'all') { title = 'كل الخدمات | Sou mart'; path = '/all'; }
    else if (parts[0] === 'cart') { title = 'السلة | Sou mart'; path = '/cart'; }
    else if (parts[0] === 'policies') { title = 'السياسات | Sou mart'; path = '/policies'; }
  }
  document.title = title;
  function setTag(attr, key, val) {
    let el = document.head.querySelector('meta[' + attr + '="' + key + '"]');
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', val);
  }
  setTag('name', 'description', desc);
  setTag('property', 'og:title', title);
  setTag('property', 'og:description', desc);
  setTag('property', 'og:url', base + path);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
  link.href = base + path;
}

function render(route) {
  const parts = route.split('/').filter(Boolean);
  let html = '';
  if (!parts.length) html = renderHome();
  else if (parts[0] === 'all') html = renderCategory('all');
  else if (parts[0] === 'c' || parts[0] === 'collection') html = renderCategory(parts[1]);
  else if (parts[0] === 's' || parts[0] === 'product') html = renderService(parts[1]);
  else if (parts[0] === 'cart') html = renderCart();
  else if (parts[0] === 'policies') html = renderPolicies();
  else html = renderHome();

  root().innerHTML = html;
  updateSeo(parts);
  applyTheme(); applyLang();
  document.body.classList.toggle('has-sticky-buy', !!document.querySelector('.sticky-buy'));
  observeReveals();
  animateCounters();
  attachPageEvents();
}

function routePath() {
  const p = location.pathname.replace(/\/+$/, '');
  return p === '' ? '/' : p;
}
function go(path) {
  if (path === routePath()) { window.scrollTo({ top: 0, behavior: 'auto' }); return; }
  history.pushState({}, '', path);
  route();
}
document.addEventListener('click', function (e) {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const a = e.target.closest ? e.target.closest('a[href^="/"]') : null;
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
  const href = a.getAttribute('href');
  if (!href || href.startsWith('//') || href.startsWith('/api')) return;
  e.preventDefault();
  go(href);
});

function route() {
  const raw = routePath();
  const [path, anchor] = raw.split('#');
  render(path);
  if (anchor) {
    const el = document.getElementById(anchor);
    if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); return; }
  }
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------------- reveals & counters ---------------- */
let io = null;
function observeReveals() {
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach((e) => e.classList.add('in')); return; }
  if (io) io.disconnect();
  io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach((e) => io.observe(e));
}

function animateCounters() {
  document.querySelectorAll('[data-count]').forEach((el) => {
    if (STATIC) {
      const tgt = parseFloat(el.dataset.count), dc = parseInt(el.dataset.dec || '0', 10);
      el.textContent = (dc ? tgt.toFixed(dc) : Math.round(tgt).toLocaleString('en-US')) + (el.dataset.suffix || '');
      return;
    }
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const suffix = el.dataset.suffix || '';
    let started = false;
    const run = () => {
      if (started) return; started = true;
      const t0 = performance.now(), dur = 1400;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const v = target * eased;
        el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const o = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) { run(); o.disconnect(); } }); }, { threshold: .4 });
      o.observe(el);
    } else run();
  });
}

/* ---------------- hero ---------------- */
let heroTimer = null, heroIdx = 0;
function initHero() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  const dots = document.querySelectorAll('[data-hero-dot]');
  const go = (i) => {
    heroIdx = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('active', k === heroIdx));
    dots.forEach((d, k) => d.classList.toggle('active', k === heroIdx));
  };
  clearInterval(heroTimer);
  if (!STATIC) heroTimer = setInterval(() => go(heroIdx + 1), 6500);
  dots.forEach((d) => d.addEventListener('click', () => { go(+d.dataset.heroDot); }));
  const prev = document.querySelector('[data-hero-prev]'), next = document.querySelector('[data-hero-next]');
  if (prev) prev.addEventListener('click', () => go(heroIdx - 1));
  if (next) next.addEventListener('click', () => go(heroIdx + 1));
}

/* ---------------- events ---------------- */
function attachHeaderEvents() {
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.onclick = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); });
  document.querySelectorAll('[data-lang-toggle]').forEach((b) => b.onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; save(); render(currentRoute()); });
  document.querySelectorAll('[data-currency]').forEach((sel) => { sel.onchange = () => { state.currency = sel.value; save(); document.getElementById('headerHost').innerHTML = renderHeader(); render(currentRoute()); attachPageEvents(); }; });
  document.querySelectorAll('[data-search-open]').forEach((b) => b.onclick = openSearch);
  document.querySelectorAll('[data-account]').forEach((b) => b.onclick = openAccount);
  document.querySelectorAll('[data-drawer-open]').forEach((b) => b.onclick = () => { document.getElementById('drawer').classList.add('open'); document.body.classList.add('nav-open'); });
  document.querySelectorAll('[data-drawer-close]').forEach((b) => b.onclick = () => { document.getElementById('drawer').classList.remove('open'); document.body.classList.remove('nav-open'); });

  // mega menus
  document.querySelectorAll('.nav-item[data-nav]').forEach((item) => {
    let tmo;
    item.addEventListener('mouseenter', () => { clearTimeout(tmo); document.querySelectorAll('.nav-item').forEach((x) => x.classList.remove('open')); item.classList.add('open'); });
    item.addEventListener('mouseleave', () => { tmo = setTimeout(() => item.classList.remove('open'), 160); });
  });

  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.removeEventListener('scroll', window._scrollFn || (() => {}));
    window._scrollFn = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
  }
}

function currentRoute() { return routePath().split('?')[0]; }

function openSearch() {
  const ov = document.getElementById('searchOverlay');
  if (!ov) return;
  ov.classList.add('open');
  document.body.classList.add('modal-open');
  const input = document.getElementById('searchInput');
  setTimeout(() => input && input.focus(), 30);
  if (input) input.oninput = () => runSearch(input.value);
}

function attachPageEvents() {
  // fav
  document.querySelectorAll('[data-fav]').forEach((b) => b.onclick = (e) => {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.fav;
    const i = state.favs.indexOf(id);
    if (i > -1) { state.favs.splice(i, 1); b.classList.remove('on'); toast(t('favRemoved')); }
    else { state.favs.push(id); b.classList.add('on'); toast(t('favAdded')); }
    save();
  });

  // quick add from card
  document.querySelectorAll('[data-quick-add]').forEach((b) => b.onclick = (e) => {
    e.preventDefault();
    addToCart(b.dataset.quickAdd, [], 1);
    toast(state.lang === 'ar' ? 'انضافت للسلة — كمّل الرابط جوه السلة' : 'Added — fill the required link in the cart');
  });

  // service page qty
  const qtyInput = document.querySelector('[data-qty-input]');
  document.querySelectorAll('[data-qty]').forEach((b) => b.onclick = () => {
    if (!qtyInput) return;
    const v = Math.max(1, Math.min(20, (parseInt(qtyInput.value, 10) || 1) + parseInt(b.dataset.qty, 10)));
    qtyInput.value = v;
  });

  // add to cart from service page
  document.querySelectorAll('[data-add-to-cart]').forEach((b) => b.onclick = () => {
    const id = b.dataset.addToCart;
    const inputs = Array.from(document.querySelectorAll('[data-field-input]'));
    const err = document.querySelector('[data-field-err]');
    let bad = false;
    inputs.forEach((inp) => {
      if (!inp.value.trim()) { inp.classList.add('err'); bad = true; }
      else inp.classList.remove('err');
    });
    if (bad) { if (err) err.classList.add('show'); if (inputs[0]) inputs[0].focus(); return; }
    if (err) err.classList.remove('show');
    addToCart(id, inputs.map((inp) => inp.value.trim()), qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1);
  });

  document.querySelectorAll('[data-buy-now]').forEach((b) => b.onclick = () => {
    const addBtn = document.querySelector('[data-add-to-cart]');
    if (addBtn) addBtn.click();
    if (state.cart.length) go('/cart');
  });

  // gallery thumbs
  const svc = byId((routePath().split('/')[2] || ''));
  document.querySelectorAll('[data-thumb]').forEach((b) => b.onclick = () => {
    document.querySelectorAll('[data-thumb]').forEach((x) => x.classList.remove('on'));
    b.classList.add('on');
    const img = document.getElementById('galleryImg');
    if (img && svc) { img.style.opacity = '0'; setTimeout(() => { img.src = art(svc, +b.dataset.thumb); img.style.opacity = '1'; }, 120); }
  });

  // sort
  const sort = document.querySelector('[data-sort]');
  if (sort) sort.onchange = () => { sortMode = sort.value; render(currentRoute()); };

  // rails
  document.querySelectorAll('[data-rail-prev], [data-rail-next]').forEach((b) => b.onclick = () => {
    const id = b.dataset.railPrev || b.dataset.railNext;
    const railEl = document.querySelector('[data-rail="' + id + '"]');
    if (!railEl) return;
    const dir = b.dataset.railNext ? 1 : -1;
    const rtl = state.lang === 'ar';
    railEl.scrollBy({ left: dir * (rtl ? -1 : 1) * 320, behavior: 'smooth' });
  });

  // cart page
  document.querySelectorAll('[data-cart-remove]').forEach((b) => b.onclick = () => {
    state.cart.splice(+b.dataset.cartRemove, 1); save(); render('cart'); refreshChrome(); toast(t('removed'));
  });
  document.querySelectorAll('[data-cart-qty]').forEach((b) => b.onclick = () => {
    const i = +b.dataset.i;
    const line = state.cart[i];
    if (!line) return;
    line.qty = Math.max(1, Math.min(20, line.qty + parseInt(b.dataset.cartQty, 10)));
    save(); render('cart'); refreshChrome();
  });
  document.querySelectorAll('[data-cart-qty-input]').forEach((inp) => inp.onchange = () => {
    const i = +inp.dataset.cartQtyInput;
    const v = Math.max(1, Math.min(20, parseInt(inp.value, 10) || 1));
    if (state.cart[i]) { state.cart[i].qty = v; save(); render('cart'); refreshChrome(); }
  });
  document.querySelectorAll('[data-cart-field]').forEach((inp) => {
    inp.oninput = () => {
      const i = +inp.dataset.cartField, j = +inp.dataset.fi;
      if (state.cart[i]) {
        state.cart[i].fields = state.cart[i].fields || [];
        state.cart[i].fields[j] = inp.value;
        save();
      }
      inp.classList.toggle('err', !inp.value.trim());
    };
  });
  document.querySelectorAll('[data-coupon-apply]').forEach((b) => b.onclick = () => {
    const inp = document.querySelector('[data-coupon-input]');
    const code = (inp.value || '').trim().toUpperCase();
    if (STORE.couponCodes[code]) { state.coupon = code; save(); toast(t('couponOk')); render('cart'); refreshChrome(); }
    else { state.coupon = ''; save(); toast(t('couponBad')); }
  });
  document.querySelectorAll('[data-checkout]').forEach((b) => b.onclick = openCheckout);

  // policy nav highlight
  document.querySelectorAll('.policy-nav a').forEach((a) => a.onclick = () => {
    document.querySelectorAll('.policy-nav a').forEach((x) => x.classList.remove('on'));
    a.classList.add('on');
  });

  initHero();
}

/* ---------------- global events ---------------- */
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-1000px';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch (err) { toast(text); }
  document.body.removeChild(ta);
}

document.addEventListener('click', (e) => {
  const copyBtn = e.target.closest('[data-copy-order]');
  if (copyBtn) {
    const text = orderText();
    const done = () => {
      copyBtn.innerHTML = icon('check') + t('copied');
      setTimeout(() => { copyBtn.innerHTML = icon('check') + t('sendOrder'); }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else { fallbackCopy(text, done); }
    return;
  }
  const ibanBtn = e.target.closest('[data-copy-iban]');
  if (ibanBtn) {
    const v = 'EG270002083108310245000010758';
    const done = () => { ibanBtn.textContent = state.lang === 'ar' ? 'تم النسخ' : 'Copied'; setTimeout(() => { ibanBtn.textContent = state.lang === 'ar' ? 'نسخ' : 'Copy'; }, 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(v).then(done).catch(() => {}); } else { done(); }
    return;
  }
  const closeModal = e.target.closest('[data-close-modal]');
  if (closeModal) { const m = closeModal.closest('.modal'); if (m) m.remove(); document.body.classList.remove('modal-open'); return; }
  if (e.target.classList.contains('modal')) { e.target.remove(); document.body.classList.remove('modal-open'); return; }
  if (e.target.closest('[data-search-close]')) {
    const ov = document.getElementById('searchOverlay');
    if (ov) ov.classList.remove('open');
    document.body.classList.remove('modal-open');
    const link = e.target.closest('a[href^="/product/"]');
    if (link) { /* navigation handled by hash */ }
    return;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach((m) => m.remove());
    document.body.classList.remove('modal-open', 'nav-open');
    const ov = document.getElementById('searchOverlay');
    if (ov) ov.classList.remove('open');
    const dr = document.getElementById('drawer');
    if (dr) dr.classList.remove('open');
  }
});

/* ---------------- boot ---------------- */
function boot() {
  if (STATIC) document.documentElement.classList.add('no-anim');
  if (/[?&]lang=en/.test(location.search)) { state.lang = 'en'; save(); }
  if (/[?&]demo=cart/.test(location.search)) {
    state.cart = [
      { id: 'ig-followers-5k', qty: 1, field: 'https://instagram.com/asmaa.sou' },
      { id: 'sub-canva-1m', qty: 1, field: 'asmaa@example.com' }
    ];
    state.coupon = 'SOU10';
    save();
  }
  document.body.innerHTML = '<div id="headerHost"></div><main id="root"></main><div id="footerHost"></div>';
  document.getElementById('headerHost').innerHTML = renderHeader();
  document.getElementById('footerHost').innerHTML = renderFooter();
  document.getElementById('headerHost').insertAdjacentHTML('beforeend', searchHTML());
  applyTheme(); applyLang();
  attachHeaderEvents();
  window.addEventListener('popstate', route);
  route();
}

document.addEventListener('DOMContentLoaded', boot);
