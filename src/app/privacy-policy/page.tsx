import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy – MuteTaxes",
  description: "How MuteTaxes collects, uses, and protects your personal information.",
};

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: (
      <>
        <p>
          Welcome to MuteTaxes. We are committed to protecting your personal information and your right to
          privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you
          visit our website (mutetaxes.com), contact us via WhatsApp, or book a consultation through our
          scheduling platform.
        </p>
        <p>
          Please read this policy carefully. If you disagree with any part of it, please discontinue use of
          our website and services.
        </p>
      </>
    ),
  },
  {
    id: "who-we-are",
    title: "2. Who We Are",
    content: (
      <>
        <p>
          MuteTaxes provides corporate structuring, accounting, and tax optimization services, primarily
          involving Hong Kong company incorporation for eCommerce, SaaS, and digital business owners.
        </p>
        <p>For any privacy-related questions, you can reach us at:</p>
        <ul>
          <li>Email: <a href="mailto:info@mutetaxes.com" className="text-accent hover:opacity-80">info@mutetaxes.com</a></li>
          <li>WhatsApp: <a href="https://api.whatsapp.com/send?phone=447853878323" target="_blank" rel="noopener noreferrer" className="text-accent hover:opacity-80">+44 7853 878323</a></li>
        </ul>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "3. What Information We Collect",
    content: (
      <>
        <p>
          We collect information you provide to us directly and information collected automatically when you
          use our website.
        </p>
        <p className="font-semibold text-text-primary mt-4">Information you provide directly:</p>
        <ul>
          <li>Full name</li>
          <li>Email address</li>
          <li>Phone number / WhatsApp number</li>
          <li>Business name and type</li>
          <li>Country of residence and business registration</li>
          <li>Revenue range (provided voluntarily during consultations)</li>
          <li>Any other information you share during calls, chats, or form submissions</li>
        </ul>
        <p className="font-semibold text-text-primary mt-4">Information collected automatically:</p>
        <ul>
          <li>IP address</li>
          <li>Browser type and version</li>
          <li>Pages visited and time spent on site</li>
          <li>Referring URL (how you found us)</li>
          <li>Device type (desktop, mobile, tablet)</li>
          <li>Cookies and similar tracking data</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-collect",
    title: "4. How We Collect Your Information",
    content: (
      <ul>
        <li>Website contact forms and lead capture forms</li>
        <li>WhatsApp when you initiate a conversation with us</li>
        <li>Calendly or our scheduling platform when you book a consultation</li>
        <li>Cookies and analytics tools (such as Google Analytics) when you browse our website</li>
        <li>Google Ads lead form extensions</li>
        <li>Direct email correspondence</li>
      </ul>
    ),
  },
  {
    id: "how-we-use",
    title: "5. How We Use Your Information",
    content: (
      <>
        <ul>
          <li>To respond to your enquiries and provide consultations</li>
          <li>To assess whether our services are a suitable fit for your business</li>
          <li>To send you information relevant to your enquiry (service details, follow-ups)</li>
          <li>To schedule and manage consultation calls</li>
          <li>To improve our website, advertising, and services</li>
          <li>To send service-related communications (not unsolicited marketing)</li>
          <li>To comply with our legal and regulatory obligations</li>
          <li>To prevent fraud and ensure the security of our services</li>
        </ul>
        <p className="mt-4">
          We do not use your information for unsolicited bulk marketing or sell it to third parties for
          advertising purposes.
        </p>
      </>
    ),
  },
  {
    id: "legal-basis",
    title: "6. Legal Basis for Processing (GDPR — EU/UK Users)",
    content: (
      <>
        <p>
          If you are located in the European Union or United Kingdom, we process your personal data under the
          following legal bases:
        </p>
        <ul>
          <li><span className="text-text-primary font-medium">Legitimate Interests</span> — to respond to your enquiries and manage our business operations</li>
          <li><span className="text-text-primary font-medium">Contractual Necessity</span> — to deliver services you have requested or engaged us for</li>
          <li><span className="text-text-primary font-medium">Consent</span> — where you have explicitly opted in to receive communications from us</li>
          <li><span className="text-text-primary font-medium">Legal Obligation</span> — where processing is required by applicable law</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "7. Who We Share Your Information With",
    content: (
      <>
        <p>
          We do not sell your personal data. We may share your information with trusted third-party service
          providers who assist us in operating our business, including:
        </p>
        <ul>
          <li><span className="text-text-primary font-medium">Calendly</span> — for scheduling consultations</li>
          <li><span className="text-text-primary font-medium">WhatsApp / Meta</span> — when you contact us via WhatsApp</li>
          <li><span className="text-text-primary font-medium">Google LLC</span> — for analytics (Google Analytics) and advertising (Google Ads)</li>
          <li><span className="text-text-primary font-medium">CRM and communication platforms</span> — to manage client relationships and follow-ups</li>
          <li><span className="text-text-primary font-medium">Accounting and compliance tools</span> — where required to deliver our services</li>
        </ul>
        <p className="mt-4">
          All third-party providers are required to handle your data securely and in accordance with
          applicable data protection laws. We may also disclose your information if required by law, court
          order, or regulatory authority.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "8. Cookies",
    content: (
      <>
        <p>
          Our website uses cookies to improve your browsing experience and to help us understand how visitors
          interact with our site.
        </p>
        <p className="font-semibold text-text-primary mt-4">Types of cookies we use:</p>
        <ul>
          <li><span className="text-text-primary font-medium">Strictly Necessary Cookies</span> — required for the website to function correctly</li>
          <li><span className="text-text-primary font-medium">Analytics Cookies</span> — help us understand traffic and usage patterns (e.g. Google Analytics)</li>
          <li><span className="text-text-primary font-medium">Marketing Cookies</span> — used to track ad performance and conversions (e.g. Google Ads)</li>
        </ul>
        <p className="mt-4">
          You can control or disable cookies through your browser settings at any time. Please note that
          disabling certain cookies may affect the functionality of our website.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "9. Data Retention",
    content: (
      <>
        <p>
          We retain your personal data only for as long as necessary to fulfil the purposes outlined in this
          policy, or as required by law.
        </p>
        <ul>
          <li><span className="text-text-primary font-medium">Enquiry data (non-clients):</span> up to 12 months from last contact</li>
          <li><span className="text-text-primary font-medium">Client data:</span> retained for the duration of the service relationship plus 7 years, in line with standard accounting and legal requirements</li>
          <li><span className="text-text-primary font-medium">Website analytics data:</span> as per the default retention settings of Google Analytics</li>
        </ul>
        <p className="mt-4">You may request deletion of your data at any time (see Section 11).</p>
      </>
    ),
  },
  {
    id: "international",
    title: "10. International Data Transfers",
    content: (
      <p>
        MuteTaxes operates internationally. Your data may be transferred to and processed in countries
        outside your country of residence, including Hong Kong and other jurisdictions where our service
        providers operate. Where data is transferred outside the UK or EU, we take appropriate steps to
        ensure your data receives an adequate level of protection, including relying on standard contractual
        clauses or equivalent safeguards where required.
      </p>
    ),
  },
  {
    id: "rights",
    title: "11. Your Rights",
    content: (
      <>
        <p>
          Depending on your location, you may have the following rights regarding your personal data:
        </p>
        <ul>
          <li><span className="text-text-primary font-medium">Right to Access</span> — request a copy of the data we hold about you</li>
          <li><span className="text-text-primary font-medium">Right to Rectification</span> — request correction of inaccurate or incomplete data</li>
          <li><span className="text-text-primary font-medium">Right to Erasure</span> — request deletion of your personal data ("right to be forgotten")</li>
          <li><span className="text-text-primary font-medium">Right to Restrict Processing</span> — request that we limit how we use your data</li>
          <li><span className="text-text-primary font-medium">Right to Data Portability</span> — request your data in a structured, machine-readable format</li>
          <li><span className="text-text-primary font-medium">Right to Object</span> — object to processing based on legitimate interests</li>
          <li><span className="text-text-primary font-medium">Right to Withdraw Consent</span> — where processing is based on consent, you may withdraw at any time</li>
        </ul>
        <p className="mt-4">
          To exercise any of these rights, please contact us at{" "}
          <a href="mailto:info@mutetaxes.com" className="text-accent hover:opacity-80">info@mutetaxes.com</a>.
          We will respond within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "12. Data Security",
    content: (
      <p>
        We take the security of your personal data seriously. We implement appropriate technical and
        organisational measures to protect your information against unauthorised access, loss, or disclosure.
        However, no method of transmission over the internet or electronic storage is 100% secure. While we
        strive to use commercially acceptable means to protect your data, we cannot guarantee its absolute
        security.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "13. Third-Party Links",
    content: (
      <p>
        Our website may contain links to third-party websites (such as Calendly or WhatsApp). We are not
        responsible for the privacy practices of those websites. We encourage you to review their privacy
        policies before providing any personal information.
      </p>
    ),
  },
  {
    id: "children",
    title: "14. Children's Privacy",
    content: (
      <p>
        Our services are intended solely for adults and business owners. We do not knowingly collect personal
        information from anyone under the age of 18. If you believe a minor has provided us with personal
        data, please contact us and we will delete it promptly.
      </p>
    ),
  },
  {
    id: "changes",
    title: "15. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. When we do, we will revise the "Last Updated"
        date at the top of this page. We encourage you to review this page periodically. Your continued use
        of our website following any changes constitutes your acceptance of the updated policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "16. Contact Us",
    content: (
      <>
        <p>
          If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle
          your data, please contact us:
        </p>
        <ul>
          <li>Email: <a href="mailto:info@mutetaxes.com" className="text-accent hover:opacity-80">info@mutetaxes.com</a></li>
          <li>WhatsApp: <a href="https://api.whatsapp.com/send?phone=447853878323" target="_blank" rel="noopener noreferrer" className="text-accent hover:opacity-80">+44 7853 878323</a></li>
          <li>Website: <a href="https://mutetaxes.com" className="text-accent hover:opacity-80">mutetaxes.com</a></li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,10,10,0.92)] backdrop-blur-md border-b border-border px-6 py-4">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between">
          <Link href="/">
            <img src="/logo.svg" alt="MuteTaxes" className="h-8 w-auto" />
          </Link>
          <Link
            href="/"
            className="font-body text-sm text-text-muted hover:text-text-primary transition-colors flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M10 12L6 8l4-4" />
            </svg>
            Back to home
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-[760px] mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent font-body text-xs font-medium tracking-widest uppercase px-3 py-1.5 rounded-full mb-6">
            Legal
          </div>
          <h1 className="font-display font-bold text-[2.4rem] sm:text-[3rem] leading-[1.15] text-text-primary mb-4">
            Privacy Policy
          </h1>
          <p className="font-body text-text-muted text-sm">
            Last Updated: March 2026 &nbsp;·&nbsp; Website: mutetaxes.com
          </p>
        </div>

        {/* Table of Contents */}
        <div className="bg-bg-card border border-border rounded-xl p-6 mb-12">
          <p className="font-body font-bold text-text-primary text-sm mb-4">Contents</p>
          <ol className="space-y-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="font-body text-text-muted text-sm hover:text-accent transition-colors"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="font-display font-bold text-[1.25rem] text-text-primary mb-4 pb-3 border-b border-border">
                {s.title}
              </h2>
              <div className="font-body text-text-secondary text-[0.92rem] leading-[1.75] space-y-3 [&_ul]:mt-3 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc [&_ul]:marker:text-accent [&_a]:transition-opacity">
                {s.content}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-bg-primary border-t border-border py-8 px-6 text-center">
        <Link href="/">
          <img src="/logo.svg" alt="MuteTaxes" className="h-7 w-auto mx-auto mb-3" />
        </Link>
        <p className="font-body text-text-muted text-xs">
          &copy; {new Date().getFullYear()} MuteTaxes. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
