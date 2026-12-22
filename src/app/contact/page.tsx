import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/Chrome";
import { PageTop } from "@/components/PageTop";
import { ask } from "@/lib/ask";

// Same content as the current Contact page (Replit client/src/pages/contact.tsx), in the new design.
// Every enquiry goes to the Front Desk on lurnable.ai (founder, 22 Dec 2026).
export const metadata: Metadata = {
  title: "Contact Lurnable: Get in Touch",
  description: "Get in touch with Lurnable. WhatsApp us in the UK (+44 7830 850845) or India (+91 91590 54545), or ask us on our Front Desk.",
  alternates: { canonical: "/contact" },
};

const DIRECT = [
  { href: "https://wa.me/447830850845", label: "WhatsApp or Call (UK)", value: "+44 7830 850845" },
  { href: "https://wa.me/919159054545", label: "WhatsApp or Call (India)", value: "+91 91590 54545" },
];
const DESK = [
  { href: ask({ audience: "parent" }), label: "I'm a Parent", value: "Ask About Your Child" },
  { href: ask({ audience: "student" }), label: "I'm a Student", value: "Ask About Your Next Step" },
  { href: ask({ audience: "school" }), label: "School, College or Partner", value: "Talk to Our Team" },
];
const SOCIAL = [
  { href: "https://www.facebook.com/lurnable", label: "Facebook" },
  { href: "https://www.linkedin.com/company/lurnable", label: "LinkedIn" },
  { href: "https://www.instagram.com/lurnable/", label: "Instagram" },
];

export default function Page() {
  return (
    <>
      <SiteHeader current="/contact" />
      <main id="main">
        <PageTop eyebrow="Contact" title="We're Here When You Need Us" sub="For Families, Schools, Institutions & Partners" />
        <section className="section">
          <div className="wrap contact">
            <div className="contact-form">
              <h2>Send Us a Message</h2>
              <p>Choose Who You Are. It Takes a Minute, &amp; We Reply Personally.</p>
              <div className="contact-desk">
                {DESK.map((d) => (
                  <a key={d.href} href={d.href} target="_blank" rel="noopener noreferrer" className="contact-card">
                    <span>{d.label}</span><b>{d.value}</b>
                  </a>
                ))}
              </div>
            </div>
            <aside className="contact-side" aria-label="Other ways to reach us">
              <h2>Or Reach Us Directly</h2>
              {DIRECT.map((d) => (
                <a key={d.href} href={d.href} target="_blank" rel="noopener noreferrer" className="contact-card">
                  <span>{d.label}</span><b>{d.value}</b>
                </a>
              ))}
              <p className="contact-social">
                {SOCIAL.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
              </p>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
