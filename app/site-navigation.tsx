import Image from "next/image";
import Link from "next/link";
import { approvedLegal, policies, policySlugs } from "./legal-content";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark">
      <Image src="/sensei-mark.svg" width={33} height={33} alt="" unoptimized />
      <span>SenSei</span>
    </Link>
  );
}

export function SiteHeader({ marketing = false, repeat = false }: { marketing?: boolean; repeat?: boolean }) {
  return (
    <header className={marketing ? "site-header tour-header" : "site-header"} id={marketing && !repeat ? "top" : undefined}>
      <div className="site-shell header-inner">
        <Wordmark />
        <nav aria-label="Main navigation">
          {marketing && <a href="#notifications">Alerts</a>}
          {marketing && <a href="#planning">Planning</a>}
          {marketing && <a href="#security">Security</a>}
          {marketing ? <a href="#pricing">Pricing</a> : <Link href="/legal">Policies</Link>}
        </nav>
        {marketing && <a className="action action--header" href="#download">Get SenSei</a>}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <div>
          <Wordmark />
          {approvedLegal.operator && <p>{approvedLegal.operator}</p>}
        </div>
        <nav aria-label="Product policies">
          <Link href="/legal">Policies</Link>
          {policySlugs.map((slug) => <Link href={`/${slug}`} key={slug}>{policies[slug].title}</Link>)}
          {approvedLegal.supportEmail && <a href={`mailto:${approvedLegal.supportEmail}`}>Support</a>}
        </nav>
      </div>
    </footer>
  );
}
