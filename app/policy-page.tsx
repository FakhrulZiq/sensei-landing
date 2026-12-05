import type { Metadata } from "next";
import Link from "next/link";
import { approvedLegal, httpsLink, policies, policySlugs, type PolicySlug } from "./legal-content";
import { privacyPolicy } from "./privacy-content";
import { SiteFooter, SiteHeader } from "./site-navigation";

export function policyMetadata(policy: PolicySlug | "legal"): Metadata {
  if (policy === "legal") return {
    title: "Product Policies",
    description: "Find SenSei’s privacy policy, terms, subscription guidance, and data deletion instructions.",
  };
  return {
    title: policies[policy].title,
    description: policies[policy].summary,
    robots: policy === "terms" && !approvedLegal.documents.terms?.length ? { index: false } : undefined,
  };
}

function PolicyInformation({ policy }: { policy: PolicySlug }) {
  switch (policy) {
    case "privacy":
      return (
        <article lang={privacyPolicy.locale}>
          <p className="policy-date">Updated {privacyPolicy.updatedDate}</p>
          <p className="legal-lead">SenSei stores financial records on your phone. This policy explains what happens if you enable payment alert capture, location, encrypted backup, or cloud receipt reading.</p>
          <PolicySections sections={privacyPolicy.sections} />
          <p>For step-by-step instructions, see <Link href="/account-deletion">account and data deletion</Link>.</p>
        </article>
      );
    case "subscriptions":
      return (
        <>
          <p className="legal-lead">Open <strong>Profile → Membership</strong> in SenSei to see the plans and prices for your app store.</p>
          <h2>Manage or cancel a subscription</h2>
          <p>SenSei Plus renews automatically until you cancel it through the store where you bought it. Select SenSei in your subscriptions using the account you used to purchase it.</p>
          <p><a href="https://support.apple.com/en-us/118428">Manage an App Store subscription</a> or <a href="https://play.google.com/store/account/subscriptions">manage a Google Play subscription</a>.</p>
          <h2>Restore a purchase</h2>
          <p>Open Membership and select <strong>Restore purchases</strong>. Use the SenSei account and store account associated with the original purchase.</p>
        </>
      );
    case "account-deletion":
      return (
        <>
          <h2>Delete cloud data</h2>
          <p>Sign in to SenSei and open <strong>Profile → Backup settings → Delete my cloud data</strong>. This removes synced records, cloud receipt copies, stored recovery keys, and linked browser access. Records on your phone stay on that device.</p>
          <h2>Delete records on your phone</h2>
          <p>Open <strong>Profile → Delete all local data</strong> to clear the records on that phone. If you also want to remove the cloud copy, delete it first. If the cloud copy remains, the phone can bring it back through sync.</p>
          <h2>Request full account deletion</h2>
          <p>The full account deletion request channel is pending publication.</p>
          <h2>Manage your subscription separately</h2>
          <p>To stop future renewals, cancel through the app store where you purchased the subscription. See <Link href="/subscriptions">how to manage your subscription</Link>.</p>
        </>
      );
    case "terms":
      return (
        <>
          <p className="legal-lead">SenSei’s terms are pending publication.</p>
          <p>If you downloaded SenSei from the App Store, you can read <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’s standard app license agreement</a>.</p>
          <p>For data handling and purchase information, see the <Link href="/privacy">Privacy Policy</Link> and <Link href="/subscriptions">subscription guidance</Link>.</p>
        </>
      );
  }
}

function PolicySections({ sections }: { sections: readonly { title: string; paragraphs: readonly string[] }[] }) {
  return sections.map(({ title, paragraphs }) => (
    <section key={title}>
      <h2>{title}</h2>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </section>
  ));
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
                    <PolicySections sections={sections} />
                  </article>
                ))}
              </>
            ) : (
              <PolicyInformation policy={policy} />
            )}
          </>
        )}
        {approvedLegal.supportEmail && <p className="legal-contact">Questions about SenSei? <a href={`mailto:${approvedLegal.supportEmail}`}>Contact support</a>.</p>}
      </main>
      <SiteFooter />
    </>
  );
}
