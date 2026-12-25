import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./tokens.css";
import "./site.css";
import { Festive } from "@/components/Festive";
import { Consent } from "@/components/Consent";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lurnable.com"),
  title: { default: "Lurnable · Decision Intelligence for Education & Careers", template: "%s · Lurnable" },
  description: "Lurnable helps young people choose subjects, courses, universities and careers with real evidence and an experienced advisor alongside.",
  icons: { icon: "/brand/lurnable-mark.svg" },
};

const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lurnable Ltd",
  url: "https://www.lurnable.com",
  logo: "https://www.lurnable.com/brand/lurnable-mark.svg",
  email: "info@lurnable.com",
  sameAs: ["https://www.linkedin.com/company/lurnable", "https://www.instagram.com/lurnable/", "https://www.facebook.com/lurnable"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body id="top">
        <a className="skip" href="#main">Skip to Content</a>
        <Festive />
        {children}
        <Consent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
      </body>
    </html>
  );
}
