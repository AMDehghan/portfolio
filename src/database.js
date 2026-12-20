// ===========================================================================================
//  دیتابیس موک هفت استودیو
//  همه‌ی اطلاعات تکرارشونده‌ی سایت (نمونه‌کارها، اعضای تیم، خدمات، مراحل کار، نوار متحرک) فقط همین‌جا و یک‌بار نوشته می‌شود.
//  هر متن به شکل { fa: 'متن فارسی', en: 'English text' } است و خودکار در فایل هر دو زبان پخش می‌شود
//  (src/i18n/fa.js و en.js دیگر لازم نیست دست بخورند).
//
//  قواعد:
//  • برای اضافه کردن یک مورد، «قالب کامل» بالای همان جدول را کپی کنید، داخل لیست بگذارید و مقدارها را عوض کنید.
//  • فیلد اختیاری را اگر ندارید، کلاً پاکش کنید (یا خالی بگذارید). بخشی که اطلاعاتش نباشد در سایت نشان داده نمی‌شود.
//  • اگر ترجمه‌ی انگلیسی را خالی بگذارید، در نسخه‌ی انگلیسی همان متن فارسی نشان داده می‌شود.
//  • مسیر عکس‌ها نسبت به پوشه‌ی public است (مثلاً 'products/dayan-web/hero.jpg').
//  • ترتیب موردها در لیست همان ترتیب نمایش در سایت است.
//  • این فایل فقط داده دارد؛ تنظیمات (دامنه، تماس، رنگ‌ها) در src/data.js است.
// ===========================================================================================

// ------------------------------------------------------------------------------------------
//  جدول ۱: نمونه‌کارها (projects)
//  قالب کامل یک نمونه‌کار (همه‌ی فیلدها). موردهایی که عنوانشان داخل [ ] باشد فقط در npm run dev دیده می‌شوند.
//
//  {
//    slug: 'my-project',                                  // الزامی. بخش آخر آدرس صفحه‌ی جزئیات؛ فقط حروف لاتین کوچک، عدد و خط تیره؛ یکتا
//    tag: { fa: 'طراحی سایت', en: 'Web design' },          // الزامی. دسته (فیلتر صفحه‌ی همه‌ی نمونه‌کارها)
//    title: { fa: 'نام پروژه', en: 'Project name' },       // الزامی. نام پروژه
//    hint: { fa: 'توضیح کوتاه کارت', en: 'Short card text' },   // متن کوتاه روی کارت
//    summary: { fa: 'یک جمله درباره‌ی پروژه', en: 'One sentence about the project' },  // بالای صفحه‌ی جزئیات
//    client: { fa: 'نام کارفرما', en: 'Client name' },
//    year: { fa: 1405, en: 2026 },                         // سال شمسی در فارسی و میلادی در انگلیسی
//    services: { fa: ['طراحی سایت', 'طراحی رابط'], en: ['Web design', 'UI design'] },   // خدمات انجام‌شده
//    description: { fa: ['پاراگراف اول', 'پاراگراف دوم'], en: ['Paragraph one', 'Paragraph two'] },
//    results: { fa: ['نتیجه‌ی اول', 'نتیجه‌ی دوم'], en: ['First result', 'Second result'] },
//    link: 'https://example.com',                          // لینک پروژه‌ی منتشرشده
//    image: 'products/my-project/hero.jpg',               // عکس اصلی (داخل public)
//    alt: { fa: 'توضیح عکس', en: 'Image description' },   // توضیح عکس اصلی
//    width: 1600, height: 900,                             // اختیاری: اندازه‌ی عکس اصلی (پیش‌فرض ۱۶۰۰×۹۰۰)
//    gallery: [                                            // اختیاری: عکس‌های گالری
//      { src: 'products/my-project/1.jpg', alt: { fa: 'توضیح', en: 'Description' }, width: 1200, height: 800 },
//    ],
//  },
// ------------------------------------------------------------------------------------------
export const projects = [
  {
    slug: "tasisat-dayan-website",
    tag: { fa: "طراحی سایت", en: "Web design" },
    title: {
      fa: "سایت فروشگاهی تاسیسات دایان",
      en: "Tasisat Dayan online store",
    },
    hint: {
      fa: "فروشگاه اینترنتی کولر گازی و لوازم تاسیساتی",
      en: "An online store for gas air conditioners and HVAC equipment",
    },
    summary: {
      fa: "طراحی سایت فروشگاهی، رابط کاربری و انیمیشن اختصاصی برای تاسیسات دایان.",
      en: "Online store design, UI and custom animation for Tasisat Dayan.",
    },
    client: { fa: "تاسیسات دایان", en: "Tasisat Dayan" },
    year: { fa: 1405, en: 2026 },
    services: {
      fa: ["طراحی سایت", "طراحی رابط کاربری", "انیمیشن اختصاصی"],
      en: ["Web design", "UI design", "Custom animation"],
    },
    image: "products/dayan-web/dayan.webp",
    alt: {
      fa: "صفحه‌ی اصلی سایت فروشگاهی تاسیسات دایان",
      en: "Home page of the Tasisat Dayan online store",
    },
    results: {
      fa: ["رضایت کامل کارفرما", "ثبت چند فروش آنلاین"],
      en: ["Full client satisfaction", "Several online sales already recorded"],
    },
    link: "https://dayan.vercel.app",
    description: {
      fa: [
        "چالش: تأسیسات دایان نمایندگی کولر گازی اطلس بود و محصولات دیگری هم داشت، اما فروش فقط به‌صورت حضوری انجام می‌شد.",
        "راه‌حل: فروشگاه آنلاین با رابط کاربری واضح و ساختار مناسب فروش طراحی و توسعه دادم تا مسیر معرفی محصول و خرید غیرحضوری ساده‌تر شود.",
      ],
      en: [
        "Challenge: Tasisat Dayan sold Atlas air conditioners and other products, but sales were in-person only.",
        "Solution: I designed and developed an online store with a clear UI and sales-focused structure to make product discovery and remote purchasing easier.",
      ],
    },
  },
  {
    slug: "tasisat-aban-website",
    tag: { fa: "طراحی سایت", en: "Web design" },
    title: {
      fa: "فروشگاه اینترنتی تأسیسات آبان",
      en: "Tasisat Aban online store",
    },
    hint: {
      fa: "فروشگاه آنلاین با کاتالوگ گسترده محصولات تأسیساتی",
      en: "An online store with a large HVAC/building-services catalog",
    },
    summary: {
      fa: "طراحی و توسعه فروشگاه اینترنتی تأسیسات آبان با کاتالوگ گسترده، پنل مدیریت و زیرساخت اختصاصی.",
      en: "Design and development of Tasisat Aban's online store with a large catalog, admin panel, and custom infrastructure.",
    },
    client: { fa: "تأسیسات آبان", en: "Tasisat Aban" },
    year: { fa: 1404, en: 2025 },
    services: {
      fa: ["طراحی سایت", "توسعه فرانت‌اند", "توسعه بک‌اند", "پنل مدیریت"],
      en: ["Web design", "Frontend development", "Backend development", "Admin panel"],
    },
    image: "products/aban-web/hero.webp",
    alt: {
      fa: "صفحه اصلی وب‌سایت فروشگاه اینترنتی تأسیسات آبان",
      en: "Homepage of the Tasisat Aban e-commerce website",
    },
    results: {
      fa: ["کاتالوگ آنلاین قابل مدیریت برای محصولات تأسیساتی", "پنل اختصاصی برای مدیریت محتوا، دسته‌بندی و محصولات", "زیرساخت آماده برای توسعه و فروش آنلاین"],
      en: ["Manageable online catalog for building-services products", "Custom admin panel for content, categories, and products", "A scalable foundation for online sales"],
    },
    link: "https://tasisataban.ir",
    description: {
      fa: [
        "چالش: تأسیسات آبان برای معرفی و فروش آنلاین محصولات تأسیساتی به یک وب‌سایت حرفه‌ای با ساختار قابل توسعه نیاز داشت.",
        "راه‌حل: یک فروشگاه اینترنتی با کاتالوگ گسترده، دسته‌بندی شفاف، صفحات محصول و پنل مدیریت اختصاصی طراحی و توسعه دادم تا مدیریت محتوا و محصولات به‌صورت یکپارچه انجام شود.",
      ],
      en: [
        "Challenge: Tasisat Aban needed a professional website to present and sell building-services products online.",
        "Solution: I designed and developed an e-commerce website with a large catalog, clear category structure, product pages, and a custom admin panel so products and content could be managed in one place.",
      ],
    },
  },
  // {
  //   slug: "project-1",
  //   tag: { fa: "طراحی سایت", en: "Web design" },
  //   title: { fa: "[نام پروژه اول]", en: "[Project one name]" },
  //   hint: {
  //     fa: "جای تصویر یا ویدیوی نمونه‌کار",
  //     en: "Space for a sample image or video",
  //   },
  //   summary: {
  //     fa: "[یک جمله درباره‌ی پروژه]",
  //     en: "[One sentence about the project]",
  //   },
  //   client: { fa: "[نام کارفرما]", en: "[Client name]" },
  //   year: { fa: 1405, en: 2026 },
  //   services: {
  //     fa: ["طراحی سایت", "طراحی رابط کاربری"],
  //     en: ["Web design", "UI design"],
  //   },
  //   description: {
  //     fa: [
  //       "[پاراگراف اول: هدف پروژه و چالش کارفرما]",
  //       "[پاراگراف دوم: کاری که انجام دادیم و نتیجه]",
  //     ],
  //     en: [
  //       "[Paragraph one: the goal and the client’s challenge]",
  //       "[Paragraph two: what we did and the result]",
  //     ],
  //   },
  //   results: {
  //     fa: ["[نتیجه‌ی اول]", "[نتیجه‌ی دوم]"],
  //     en: ["[First result]", "[Second result]"],
  //   },
  // },
  // {
  //   slug: "project-2",
  //   tag: { fa: "ریلز اینستاگرام", en: "Instagram reels" },
  //   title: { fa: "[نام پروژه دوم]", en: "[Project two name]" },
  //   hint: { fa: "جای نمونه‌کار", en: "Space for a sample" },
  //   summary: {
  //     fa: "[یک جمله درباره‌ی پروژه]",
  //     en: "[One sentence about the project]",
  //   },
  //   services: { fa: ["ساخت ریلز"], en: ["Reels production"] },
  //   description: { fa: ["[توضیح پروژه]"], en: ["[Project description]"] },
  // },
  // {
  //   slug: "project-3",
  //   tag: { fa: "کمپین تبلیغاتی", en: "Ad campaign" },
  //   title: { fa: "[نام پروژه سوم]", en: "[Project three name]" },
  //   hint: { fa: "جای نمونه‌کار", en: "Space for a sample" },
  // },
  // {
  //   slug: "project-4",
  //   tag: { fa: "مدیریت پیج", en: "Page management" },
  //   title: { fa: "[نام پروژه چهارم]", en: "[Project four name]" },
  //   hint: {
  //     fa: "جای تصویر یا ویدیوی نمونه‌کار",
  //     en: "Space for a sample image or video",
  //   },
  // },
];

// ------------------------------------------------------------------------------------------
//  جدول ۲: اعضای تیم (team)
//  قالب کامل یک عضو:
//
//  {
//    name: { fa: 'علی رضایی', en: 'Ali Rezaei' },          // الزامی
//    role: { fa: 'طراح رابط کاربری', en: 'UI Designer' },   // الزامی. سمت
//    photo: 'team/ali.jpg',                                // اختیاری. عکس مربعی داخل public (بدون عکس، آیکون نشان داده می‌شود)
//  },
// ------------------------------------------------------------------------------------------
export const team = [
  {
    name: { fa: "امیرمحسن دهقان", en: "Amirmohsen Dehghan" },
    role: { fa: "طراح و مدیر سایت", en: "Website Designer & Manager" },
    photo: "team/mohsen.webp",
  },
  {
    name: { fa: "متین دهقان", en: "Matin Dehghan" },
    role: { fa: "مدیر اجرایی و تدوین‌گر", en: "Executive & Editor" },
    photo: "team/matin.webp",
  },
  {
    name: { fa: "امیرحسین دشتی", en: "Amirhossein Dashti" },
    role: {
      fa: "روابط‌عمومی و تولیدمحتوا",
      en: "Public Relations & Content Manager",
    },
    photo: "team/dashti.webp",
  },
  {
    name: { fa: "سانیار کامه", en: "Saniyar Kameh" },
    role: { fa: "فیلم‌بردار و گرافیست", en: "Videographer & Graphic Designer" },
    photo: "team/sanyar.webp",
  },
];

// ------------------------------------------------------------------------------------------
//  جدول ۳: خدمات (services)
//  قالب کامل یک خدمت:
//
//  {
//    icon: 'web',                                          // الزامی. یکی از: web، video، phone، mega
//    title: { fa: 'طراحی سایت', en: 'Web design' },
//    text: { fa: 'توضیح یکی دو جمله‌ای', en: 'A sentence or two' },
//  },
// ------------------------------------------------------------------------------------------
export const services = [
  {
    icon: "web",
    title: { fa: "طراحی و توسعه وب‌سایت", en: "Website Design & Development" },
    text: {
      fa: "طراحی و پیاده‌سازی وب‌سایت‌های مدرن، سریع و واکنش‌گرا که هم زیبا باشند و هم دقیق کار کنند.",
      en: "Designing and building modern, fast, responsive websites that look sharp and work smoothly.",
    },
  },
  {
    icon: "phone",
    title: { fa: "رابط کاربری و تجربه کاربری", en: "UI / UX Design" },
    text: {
      fa: "طراحی رابط‌های تمیز و کاربردی با تمرکز بر تجربه کاربری، خوانایی و جزئیات.",
      en: "Clean, usable interfaces with a focus on user experience, clarity, and detail.",
    },
  },
  {
    icon: "video",
    title: { fa: "موشن و تعامل", en: "Motion & Interaction" },
    text: {
      fa: "افزودن انیمیشن و تعامل‌های هدفمند برای زنده‌تر شدن تجربه کاربری، بدون شلوغ‌کاری.",
      en: "Purposeful animation and interactions that make the experience feel alive, without clutter.",
    },
  },
  {
    icon: "mega",
    title: { fa: "بهینه‌سازی و توسعه فرانت‌اند", en: "Frontend Optimization" },
    text: {
      fa: "بهبود عملکرد، ساختار کد و جزئیات فنی برای یک خروجی سریع، قابل نگهداری و حرفه‌ای.",
      en: "Improving performance, code structure, and technical details for a fast, maintainable result.",
    },
  },
];

// ------------------------------------------------------------------------------------------
//  جدول ۴: مراحل کار (processSteps)
//  قالب کامل یک مرحله (شماره‌ی مرحله خودکار از ترتیب ساخته می‌شود):
//
//  {
//    title: { fa: 'گفتگو و شناخت', en: 'Discovery' },
//    text: { fa: 'توضیح یکی دو جمله‌ای', en: 'A sentence or two' },
//  },
// ------------------------------------------------------------------------------------------
export const processSteps = [
  {
    title: { fa: "گفتگو و شناخت", en: "Discovery" },
    text: {
      fa: "هدف، نیاز و فضای پروژه را مشخص می‌کنم تا مسیر طراحی و اجرا از اول روشن باشد.",
      en: "I clarify the goal, needs, and context so the direction is clear from the start.",
    },
  },
  {
    title: { fa: "طراحی و ساختار", en: "Design & Structure" },
    text: {
      fa: "ساختار، رابط کاربری و مسیر تجربه کاربر را طراحی می‌کنم تا همه‌چیز منظم و هدفمند باشد.",
      en: "I design the structure, interface, and user flow so everything feels intentional.",
    },
  },
  {
    title: { fa: "توسعه و جزئیات", en: "Build & Details" },
    text: {
      fa: "پروژه را پیاده‌سازی می‌کنم و روی عملکرد، انیمیشن و جزئیات ریز حساس می‌شوم.",
      en: "I build the project and refine performance, motion, and the small details.",
    },
  },
  {
    title: { fa: "تحویل و بهبود", en: "Launch & Improve" },
    text: {
      fa: "نسخه نهایی را منتشر می‌کنم و در صورت نیاز، برای نتیجه بهتر تنظیم و بهبود می‌دهم.",
      en: "I launch the final version and keep room for improvements where they matter.",
    },
  },
];

// ------------------------------------------------------------------------------------------
//  جدول ۵: عبارت‌های نوار متحرک زیر بخش اول (marquee)
//  قالب کامل یک عبارت:
//
//  { fa: 'طراحی سایت', en: 'Web design' },
// ------------------------------------------------------------------------------------------
export const marquee = [
  { fa: "طراحی وب", en: "Web Design" },
  { fa: "فرانت‌اند", en: "Frontend" },
  { fa: "رابط کاربری", en: "UI / UX" },
  { fa: "موشن", en: "Motion" },
  { fa: "تجربه کاربری", en: "User Experience" },
];
