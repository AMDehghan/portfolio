import { useEffect } from "react";
import { contact } from "../data.js";
import { useLang } from "../i18n/context.js";
import { locales } from "../i18n/locales.js";
import { toInternationalPhone } from "../formUtils.js";

// داده‌ی ساخت‌یافته‌ی Person برای موتورهای جست‌وجو.
export default function StructuredData() {
  const { lang, translations } = useLang();
  useEffect(() => {
    const sameAs = [
      contact.instagram ? `https://instagram.com/${contact.instagram.replace(/^@/, "")}` : "",
      contact.github || "",
      contact.linkedin || "",
    ].filter(Boolean);
    const data = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: translations.brand,
      alternateName: (lang === "fa" ? locales.en : locales.fa).dict.brand,
      jobTitle: translations.about?.role || "Web Designer & Developer",
      description: translations.meta.description,
      inLanguage: translations.meta.ogLocale.replace("_", "-"),
      email: contact.email ? `mailto:${contact.email}` : undefined,
      telephone: [contact.phone].filter(Boolean).map(toInternationalPhone),
      sameAs,
    };
    const scriptElement = document.createElement("script");
    scriptElement.type = "application/ld+json";
    scriptElement.textContent = JSON.stringify(data).replace(/</g, "\\u003c");
    document.head.appendChild(scriptElement);
    return () => scriptElement.remove();
  }, [lang, translations]);
  return null;
}
