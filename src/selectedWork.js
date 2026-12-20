// پروژه‌های منتخب AMD (بخش «پروژه‌های منتخب» در src/sections/Work.jsx).
// فقط اطلاعاتی که خودِ مالک سایت داده است. عکس پروژه‌ی دایان همان عکس موجود در public است (تکرار نشده).
// image: مسیر داخل public؛ اگر نبود، یک پیش‌نمایش ساده نشان داده می‌شود.
// stack: فناوری‌های پروژه (طبق گفته‌ی مالک). برای تغییر، فقط همین آرایه را ویرایش کنید؛ اگر خالی باشد نمایش داده نمی‌شود.
export const selectedWork = [
  {
    id: 'dayan',
    url: 'https://dayan.vercel.app',
    image: 'products/dayan-web/dayan.webp',
    width: 1280,
    height: 607,
    stack: ['React', 'Vite', 'Node.js', 'PostgreSQL'],
    name: { fa: 'تأسیسات دایان', en: 'Tasisat Dayan' },
    type: { fa: 'فروشگاه اینترنتی', en: 'E-commerce website' },
    text: {
      fa: 'طراحی و توسعه فروشگاه اینترنتی تخصصی تأسیسات دایان برای نمایش و ارائه محصولات حوزه تأسیسات در فضای آنلاین.',
      en: 'Design and development of a specialized online store, presenting building-services products and services online.',
    },
    alt: {
      fa: 'صفحه‌ی اصلی فروشگاه اینترنتی تأسیسات دایان',
      en: 'Home page of the Tasisat Dayan online store',
    },
  },
  {
    id: 'aban',
    url: 'https://tasisataban.ir',
    image: 'products/aban-web/hero.webp',
    width: 1400,
    height: 900,
    stack: ['React', 'Vite', 'Node.js', 'PostgreSQL'],
    name: { fa: 'تأسیسات آبان', en: 'Tasisat Aban' },
    type: { fa: 'فروشگاه اینترنتی', en: 'E-commerce website' },
    text: {
      fa: 'طراحی و توسعه یک فروشگاه آنلاین کامل برای نمایش و فروش محصولات تأسیساتی؛ با کاتالوگ بزرگ، ساختار دسته‌بندی، صفحات محصول و پنل مدیریت اختصاصی برای کنترل محتوا و موجودی.',
      en: 'A full e-commerce website for presenting and selling building-services products, with a large catalog, category structure, product pages, and a custom admin panel for content and inventory management.',
    },
    alt: {
      fa: 'صفحه اصلی وب‌سایت فروشگاه اینترنتی تأسیسات آبان',
      en: 'Homepage of the Tasisat Aban e-commerce website',
    },
  },
];
