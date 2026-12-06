import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import { AuthProvider } from "@/lib/auth-context";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });

// Russian, because the market is Kazakhstan: this is the text a search result
// and a link preview in WhatsApp or Telegram carry. It also has to name what
// the whole site sells -- the old description listed three of the ten products
// and was written when there were three.
const title = "AdvisorAI — ИИ-ассистенты и агенты для бизнеса";
const description =
  "Ассистент снимает с вас рутину: вечерний отчёт, сметы, соцсети. Агент занимает роль в процессе: отвечает на звонки, записывает клиентов, ведёт заявки. Настройка за несколько дней, доступ к данным остаётся у вас.";

export const metadata: Metadata = {
  // Needed for Open Graph and canonical URLs to come out absolute.
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "AdvisorAI",
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.className} bg-white text-gray-900 antialiased`}>
        <LanguageProvider>
          <AuthProvider>{children}</AuthProvider>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
