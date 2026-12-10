import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { Providers } from "@/components/Providers";
import { asset } from "@/lib/asset";
import { contacts } from "@/lib/contacts";
import { DEFAULT_LANG, LANG_STORAGE_KEY } from "@/lib/translations";
import "./globals.css";

// Nunito — вариативный шрифт: один файл на алфавит покрывает все начертания (400–900).
// subsets управляет только предзагрузкой: латиница и кириллица нужны сразу, а казахские буквы
// Ә Ғ Қ Ң Ө Ү Һ (cyrillic-ext) браузер скачает сам по unicode-range, только на казахской версии.
const nunito = Nunito({
  subsets: ["latin", "cyrillic"],
  variable: "--font-nunito",
  display: "swap",
});

const siteUrl =
  (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")
  ).replace(/\/+$/, "") || undefined;

const title = "Детский сад «Нурай Лимитед» — Алматы, Бостандыкский район";
const description =
  "ТОО детский сад «Нурай Лимитед»: уютный детский сад для детей от 1,5 до 6 лет в Алматы, пр. Ермека Серкебаева, 9. 3 возрастные группы, 5-разовое питание, обучение на русском языке. Кружки: робототехника, гончарное искусство, хореография; дополнительные занятия: английский язык, «В гостях у сказки», логика.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(new URL(siteUrl).origin) } : {}),
  // <title> выводит LanguageProvider (меняется вместе с языком).
  description,
  applicationName: "Нурай Лимитед",
  keywords: ["Нурай Лимитед", "детский сад", "балабақша", "Алматы", "Бостандыкский район", "Серкебаева", "робототехника", "гончарное искусство", "хореография", "английский язык", "логика"],
  openGraph: {
    type: "website",
    siteName: "Нурай Лимитед",
    title,
    description,
    locale: "ru_KZ",
    alternateLocale: ["kk_KZ"],
    ...(siteUrl ? { url: `${siteUrl}/` } : {}),
  },
  icons: { icon: [{ url: asset("/favicon.svg"), type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e5f4ff",
  colorScheme: "only light",
};

// Schema.org — только подтверждённые сведения.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ChildCare", "Preschool"],
  name: "Детский сад «Нурай Лимитед»",
  legalName: "ТОО детский сад «Нурай Лимитед»",
  description,
  ...(siteUrl ? { url: `${siteUrl}/` } : {}),
  telephone: contacts.phones.map((p) => p.tel),
  address: {
    "@type": "PostalAddress",
    streetAddress: "проспект Ермека Серкебаева, 9",
    addressLocality: "Алматы",
    addressRegion: "Бостандыкский район",
    addressCountry: "KZ",
  },
  availableLanguage: ["ru", "kk"],
};

// До отрисовки: если раньше был выбран другой язык, прячем страницу, пока он не применится (без «мигания»).
const langScript = `try{var l=localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY)});if(l&&l!==${JSON.stringify(DEFAULT_LANG)}){var d=document.documentElement;d.classList.add("lang-pending");d.lang=l==="kz"?"kk":l;setTimeout(function(){d.classList.remove("lang-pending")},1500)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={nunito.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
