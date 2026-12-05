import type { Metadata } from "next";
import Link from "next/link";
import { approvedLegal, httpsLink, policies, policySlugs, type PolicySlug } from "./legal-content";
import { SiteFooter, SiteHeader } from "./site-navigation";

export function policyMetadata(policy: PolicySlug | "legal"): Metadata {
  if (policy === "legal") return {
    title: "Product Policies",
    robots: policySlugs.every((slug) => approvedLegal.documents[slug]?.length) ? undefined : { index: false },
  };
  return {
    title: policies[policy].title,
    description: policies[policy].summary,
    robots: approvedLegal.documents[policy]?.length ? undefined : { index: false },
  };
}

function PreviewInformation({ policy }: { policy: PolicySlug }) {
  switch (policy) {
    case "privacy":
      return <p>SenSei stores financial records on your phone. Encrypted backup is optional. The mobile app includes privacy information and explains optional permissions where you turn them on.</p>;
    case "subscriptions":
      return (
        <>
          <p>Open Membership in the SenSei app to see the plans and prices available to you. You can manage a subscription through the store where you purchased it.</p>
          <p><a href="https://apps.apple.com/account/subscriptions">Manage Apple subscriptions</a> or <a href="https://play.google.com/store/account/subscriptions">manage Google Play subscriptions</a>.</p>
        </>
      );
    case "account-deletion":
      return <p>To remove synced records and linked-browser data, open <strong>Settings → Backup &amp; sync → Delete my cloud data</strong> in SenSei. Records on your phone stay on that device. Manage active subscriptions separately through the store where you purchased them.</p>;
    case "terms":
      return null;
  }
}

export default function PolicyPage({ policy }: { policy: PolicySlug | "legal" }) {
  const isHub = policy === "legal";
  const title = isHub ? "Product policies" : policies[policy].title;
  const translations = isHub ? undefined : approvedLegal.documents[policy];
  const deletionUrl = httpsLink(approvedLegal.deletionRequestUrl);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" className="legal-main">
        {!isHub && <Link className="legal-back" href="/legal">All policies</Link>}
        <h1>{title}</h1>
        {isHub ? (
          <>
            <p className="legal-lead">Information about using SenSei, managing subscriptions, and controlling your data.</p>
            <ul className="policy-list">
              {policySlugs.map((slug) => (
                <li key={slug}>
                  <Link href={`/${slug}`}><strong>{policies[slug].title}</strong><span>{policies[slug].summary}</span></Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            {policy === "account-deletion" && translations?.length && deletionUrl ? (
              <p><a className="action" href={deletionUrl}>Request account deletion</a></p>
            ) : null}
            {translations?.length ? (
              <>
                {translations.length > 1 && (
                  <nav className="policy-languages" aria-label="Policy languages">
                    {translations.map(({ locale }) => (
                      <a key={locale} href={`#${locale}`} lang={locale}>{locale === "ms" ? "Bahasa Malaysia" : "English"}</a>
                    ))}
                  </nav>
                )}
                {translations.map(({ locale, effectiveDate, sections }) => (
                  <article key={locale} id={locale} lang={locale}>
                    <p className="policy-date">{locale === "ms" ? "Berkuat kuasa" : "Effective"} {effectiveDate}</p>
                    {sections.map(({ title, paragraphs }) => (
                      <section key={title}>
                        <h2>{title}</h2>
                        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                      </section>
                    ))}
                  </article>
                ))}
              </>
            ) : (
              <>
                <p className="legal-lead">This document is pending publication.</p>
                <PreviewInformation policy={policy} />
              </>
            )}
          </>
        )}
        {approvedLegal.supportEmail && <p className="legal-contact">Questions about SenSei? <a href={`mailto:${approvedLegal.supportEmail}`}>Contact support</a>.</p>}
      </main>
      <SiteFooter />
    </>
  );
}
