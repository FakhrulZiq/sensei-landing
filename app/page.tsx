import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { approvedLegal, httpsLink } from "./legal-content";
import { CapturePreview, HomePreview, Icon, PlanPreview } from "./product";
import PlusPlans from "./plus-plans";
import GalleryVideo from "./gallery-video";
import RecordDeck from "./record-deck";
import "./tour.css";
import ScrollStory from "./scroll-story";
import { Wordmark, SiteHeader } from "./site-navigation";

const stores = [
  { name: "App Store", icon: "apple", url: httpsLink(process.env.SENSEI_APP_STORE_URL) },
  { name: "Google Play", icon: "play", url: httpsLink(process.env.SENSEI_GOOGLE_PLAY_URL) },
] as const;

function PlatformActions() {
  return <div className="platform-actions">
    {stores.map(({ name, icon, url }) => url
      ? <a key={name} href={url}><Icon name={icon} />{name}</a>
      : <button key={name} type="button" disabled><Icon name={icon} />{name}</button>)}
  </div>;
}

function CategoryStack() {
  return <div className="category-stack">
    {[
      ["Food & drinks", "Kedai Kopi", "18.50"], ["Groceries", "Pasar Pagi", "42.80"],
      ["Transport", "Transit", "8.00"], ["Shopping", "Stationery", "12.00"],
      ["Bills", "Mobile plan", "55.00"], ["Rent", "Monthly rent", "850.00"],
      ["Subscriptions", "Streaming", "35.00"], ["Travel", "Train ticket", "24.00"],
    ].map(([category, merchant, amount], index) =>
      <div className="capture-row" style={{ "--row": index } as React.CSSProperties} key={category}>
        <div className="capture-detail"><strong>{merchant}</strong><small>RM {amount}</small></div>
        <span>{category}</span>
      </div>)}
  </div>;
}

const captureSteps = [
  { title: "Organize your expenses", copy: "Capture a receipt and group your spending by category.", visual: <CategoryStack /> },
  { title: "Review the details", copy: "Check the amount, shop, and category before saving.", visual: <CapturePreview screen="review" /> },
  { title: "Save it to your records", copy: "The expense appears in your transactions, ready to count toward your spending and budgets.", visual: <CapturePreview screen="saved" /> },
];

const planningSteps = [
  { title: "See where it went", copy: "Break down your spending by category and see how it changes over time.", visual: <GalleryVideo clip="insights" /> },
  { title: "Stay within your budget", copy: "Set category limits and see what you have left for the month.", visual: <GalleryVideo clip="budget" /> },
  { title: "Review your records", copy: "Check the details of a saved expense.", visual: <GalleryVideo clip="records" /> },
  { title: "Know what’s due", copy: "Keep recurring commitments together so you can plan for the next payment.", visual: <GalleryVideo clip="commitments" /> },
];

type StoryStep = { title: string; copy: string; visual: ReactNode };

function Chapter({ id, label, title, copy, steps }: { id: string; label: string; title: string; copy: string; steps: StoryStep[] }) {
  return (
    <section id={id} className={`chapter chapter--${id}`} aria-labelledby={`${id}-title`} data-scroll-scene>
      <div className="chapter-pin" data-scroll-pin>
        <div className="site-shell chapter-inner">
          <div className="chapter-copy">
            <div className="chapter-intro">
              <p className="section-label">{label}</p>
              <h2 id={`${id}-title`}>{title}</h2>
              <p>{copy}</p>
            </div>
            <div className="motion-copy" aria-hidden="true">
              {steps.map(({ title, copy }, index) => (
                <div className="motion-copy-step" key={title} data-scroll-layer={index}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="story-stage" aria-hidden="true">
            {id === "planning" && <div className="gallery-tabs">
              {(["chart", "wallet", "receipt", "plan"] as const).map((icon, index) =>
                <span key={icon} data-scroll-layer={index}><Icon name={icon} /></span>)}
            </div>}
            {(id === "capture" ? steps.slice(0, 1) : steps).map(({ title, visual }, index) => (
              <div className="story-frame" data-scroll-layer={index} key={title}>{visual}</div>
            ))}
            <span className="sample-label">Sample data</span>
            <div className="story-progress">
              {steps.map(({ title }, index) => <i data-scroll-layer={index} key={title} />)}
            </div>
          </div>
        </div>
      </div>
      <ol className="site-shell story-steps">
        {steps.map(({ title, copy, visual }) => (
          <li key={title}>
            <div className="step-copy"><h3>{title}</h3><p>{copy}</p></div>
            <div className="story-static" aria-hidden="true">
              {visual}
              <span className="sample-label">Sample data</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const outcomes = [
  { icon: "receipt", label: "Keep track of expenses" },
  { icon: "chart", label: "Understand your spending" },
  { icon: "wallet", label: "Track your budget" },
  { icon: "plan", label: "Plan what’s due" },
] as const;

function Outcomes() {
  return (
    <section className="outcomes" aria-labelledby="outcomes-title" data-scroll-scene>
      <div className="outcomes-pin site-shell" data-scroll-pin>
        <h2 id="outcomes-title" className="section-label">What do you want to do?</h2>
        <div className="goal-icons" aria-hidden="true">{["records", "insights", "budget", "commitments"].map((clip, index) =>
          <span key={clip} data-scroll-layer={index}><Image src={`/tour/${clip}-icon.webp`} alt="" width={112} height={112} /></span>)}</div>
        <ol className="outcomes-list">
          {outcomes.map(({ icon, label }, index) => (
            <li key={label} data-scroll-layer={index}><span><Icon name={icon} /></span><strong><b>{label.split(" ")[0]}</b>{label.slice(label.indexOf(" "))}</strong></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function OpeningPanel({ repeat = false }: { repeat?: boolean }) {
  return (<div className="opening-panel">
              <div className="opening-copy">
                <h1 id={repeat ? undefined : "hero-title"}>See where your money goes.</h1>
                <p>Personal finance with SenSei</p>
                <PlatformActions />
              </div>
              <div className="phone-pair" aria-hidden="true" data-sample="true">
                <i className="sphere sphere-blue" /><i className="sphere sphere-pink" />
                <div className="pair-left"><PlanPreview screen="insights" /></div>
                <div className="pair-right"><HomePreview /></div>
                <div className="mini-receipt"><Icon name="receipt" /><small>Receipt saved</small><b>RM 18.50</b></div>
                <div className="mini-chart"><small>Spending</small><div>{[40,75,52,67,95].map(h => <i key={h} style={{height: h+"%"}} />)}</div></div>
              </div>
            </div>);
}

function BrowserPreview() {
  return <div className="sync-browser">
    <div className="browser-bar"><i /><i /><i /><span>SenSei</span></div>
    <div className="browser-layout"><aside>SenSei<b>Overview</b>Transactions<br />Budgets<br />Insights</aside>
      <div><small>Monthly overview</small><strong>RM 4,860.50</strong><div className="browser-chart">
        {[28, 42, 35, 66, 51, 84, 60, 96].map(height => <i key={height} style={{height: height+"%"}} />)}</div></div>
    </div>
  </div>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader marketing />
      <main id="main">
        <ScrollStory>
          <section className="opening-sequence" aria-labelledby="hero-title" data-scroll-scene="opening">
            <span id="spotlight" className="spotlight-anchor" />
            <div className="opening" data-scroll-pin>
            <div className="wave-field" aria-hidden="true">{[0, 1, 2, 3].map(index =>
              <i key={index} style={{ "--wave-index": index } as React.CSSProperties} />)}</div>
            <OpeningPanel />
            <div className="phone-caption">
              <svg className="caption-trace" viewBox="0 0 80 140" aria-hidden="true">
                <path d="M8 5 Q90 58 44 132" pathLength="1" /><circle className="trace-head" r="3.3" />
              </svg>
              <Image src="/sensei-mark.svg" width={36} height={36} alt="" unoptimized />
              <h2>Your money at a glance.</h2>
              <p>See what came in, what went out, and what you have left.</p>
            </div>
            </div>
          </section>
          <Chapter id="capture" label="Capture" title="Turn receipts into records." copy="Add expenses from receipts and review them before they go into your records. Supported bank alerts can also go to your review inbox when you set up capture and grant the necessary permissions." steps={captureSteps} />
          <Outcomes />
          <Chapter id="planning" label="Insights & planning" title="Make a plan for the month." copy="See what you’ve spent, how much is left in your budget, and which bills are coming up." steps={planningSteps} />

          <section className="report-scene" data-scroll-scene aria-labelledby="report-title">
            <div className="report-pin" data-scroll-pin>
              <div className="report-intro"><div className="report-ring"><div className="report-dots" aria-hidden="true"><i /><i /><Icon name="chart" /><i /><i /></div><h2 id="report-title">Track your spending</h2></div></div>
              <div className="report-cards">
                <article><div aria-hidden="true" data-sample="true"><PlanPreview screen="insights" /></div><h3>See your spending patterns</h3></article>
                <article><div aria-hidden="true" data-sample="true"><PlanPreview screen="budget" /></div><h3>Follow your budget</h3></article>
              </div>
            </div>
          </section>
          <section className="sync-scene" data-scroll-scene aria-labelledby="sync-title">
            <div className="sync-pin" data-scroll-pin>
              <div className="device-field" aria-hidden="true">
                <div className="floating-device device-one"><HomePreview /></div>
                <div className="floating-device device-two"><BrowserPreview /></div>
                <div className="floating-device device-three"><PlanPreview screen="budget" /></div>
              </div>
              <div className="device-field device-foreground" aria-hidden="true">
                <div className="floating-device device-four"><BrowserPreview /></div>
                <div className="floating-device device-five"><CapturePreview screen="saved" /></div>
              </div>
              <div className="sync-copy"><p>Encrypted sync across</p><h2 id="sync-title">Your devices</h2>
                <Link href="/privacy">How privacy works</Link></div>
            </div>
          </section>
          <RecordDeck />
          <PlusPlans />
          <section id="download" className="site-shell closing-section" aria-labelledby="closing-title" data-scroll-scene data-scroll-pin>
            <div className="closing-panel">
              <div className="closing-copy">
                <h2 id="closing-title">Get SenSei on your phone.</h2>
                <p>One place for your everyday spending and the bills ahead.</p>
                <div className="closing-actions">
                  <PlatformActions />
                  <Link href="/legal" className="text-link">Product policies</Link>
                </div>
              </div>
              <div className="closing-visual" aria-hidden="true">
                <div className="closing-device closing-device--rear"><PlanPreview screen="budget" /></div>
                <div className="closing-device closing-device--front"><PlanPreview screen="commitments" /></div>
                <span className="sample-label">Sample data</span>
              </div>
            </div>
          </section>
          <footer className="tour-footer">
            <div><div className="footer-download"><Wordmark /><PlatformActions /></div><small>© SenSei</small></div>
            <nav aria-label="Explore SenSei"><a href="#capture">How it works</a><a href="#planning">Planning</a><a href="#pricing">SenSei Plus</a><a href="#contact">Contact us</a></nav>
            <nav aria-label="Product policies"><Link href="/legal">Policies</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms and Conditions</Link><Link href="/subscriptions">Subscriptions</Link><Link href="/account-deletion">Account and Data Deletion</Link></nav>
          </footer>
          <section id="contact" className="contact-scene" aria-labelledby="contact-title">
            <h2 id="contact-title">Contact <em>us</em></h2>
            <form action={approvedLegal.supportEmail ? `mailto:${approvedLegal.supportEmail}` : undefined} method="post" encType="text/plain">
              <label>Your name<input name="name" autoComplete="name" /></label>
              <label>Your email<input name="email" type="email" autoComplete="email" /></label>
              <label>How can we help?<textarea name="message" rows={2} /></label>
              <button type={approvedLegal.supportEmail ? "submit" : "button"} disabled={!approvedLegal.supportEmail}>Send message</button>
            </form>
            <a className="contact-return" href="#top">Back to SenSei ↑</a>
          </section>
          <div className="loop-opening" aria-hidden="true" inert>
            <SiteHeader marketing repeat /><div className="opening"><OpeningPanel repeat /></div>
          </div>
        </ScrollStory>
      </main>
    </>
  );
}
