import { Nunito } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/ui";
import { getSiteContent, type Locale } from "@/data/siteContent";
import { skipLink } from "@/styles";

const fontPrimary = Nunito({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

/** Shared <html> shell; each language's root layout fixes the locale. */
export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale}>
      <body className={`${fontPrimary.variable} font-sans antialiased`}>
        <LanguageProvider locale={locale}>
          <a href="#main-content" className={skipLink.root}>
            {getSiteContent(locale).nav.skipToContent}
          </a>
          <Navbar />
          <div id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <Footer locale={locale} />
        </LanguageProvider>
      </body>
    </html>
  );
}
