import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { approvedLegal, httpsLink } from "./legal-content";
import PlusPlans from "./plus-plans";
import { Icon, MobileScreenshot, WebScreenshot } from "./product";
import RecordDeck from "./record-deck";
import ScrollStory from "./scroll-story";
import { SiteHeader, Wordmark } from "./site-navigation";
import "./tour.css";

const stores = [
  {
    label: "Download on the App Store",
    image: "/store-badges/app-store.svg",
    width: 120,
    height: 40,
    url: httpsLink(process.env.SENSEI_APP_STORE_URL),
  },
  {
    label: "Get it on Google Play",
    image: "/store-badges/google-play.png",
    width: 564,
    height: 168,
    url: httpsLink(process.env.SENSEI_GOOGLE_PLAY_URL),
  },
] as const;

function PlatformActions() {
  return (
    <div className="platform-actions">
      {stores.map(({ label, image, width, height, url }) => {
        const badge = (
          <Image
            src={image}
            alt={label}
            width={width}
            height={height}
            unoptimized
          />
        );
        return url ? (
          <a key={label} href={url}>
            {badge}
          </a>
        ) : (
          <button key={label} type="button" disabled>
            {badge}
          </button>
        );
      })}
    </div>
  );
}

const captureSteps = [
  {
    title: "Start with a receipt",
    copy: "Use a photo or PDF with SenSei Plus, or enter the purchase yourself.",
    visual: <MobileScreenshot screen="add" />,
  },
  {
    title: "Check the details",
    copy: "Review the amount, shop, and category before saving.",
    visual: <MobileScreenshot screen="review" />,
  },
  {
    title: "See it in your spending",
    copy: "Once you save the coffee under Food & drinks, it counts toward your spending and any budget you’ve set for that category.",
    visual: <MobileScreenshot screen="transaction-kopi" />,
  },
];

const planningSteps = [
  {
    title: "See where the money went",
    copy: "Compare spending by category over time and see how small purchases add up.",
    visual: <MobileScreenshot screen="insights" />,
  },
  {
    title: "See what’s left to spend",
    copy: "Set a monthly budget and category limits, and set money aside in savings pots.",
    visual: <MobileScreenshot screen="budget" />,
  },
  {
    title: "Find the purchases behind a total",
    copy: "Open your records to check the shop, amount, and category of a saved expense.",
    visual: <MobileScreenshot screen="records" />,
  },
  {
    title: "Know what’s due next",
    copy: "Track bills, loans, and subscriptions. Set reminders for bills, budget limits, and payday on your phone.",
    visual: <MobileScreenshot screen="commitments" />,
  },
];

type StoryStep = { title: string; copy: string; visual: ReactNode };

function Chapter({
  id,
  label,
  title,
  copy,
  steps,
}: {
  id: string;
  label: string;
  title: string;
  copy: string;
  steps: StoryStep[];
}) {
  return (
    <section
      id={id}
      className={`chapter chapter--${id}`}
      aria-labelledby={`${id}-title`}
      data-scroll-scene
    >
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
                <div
                  className="motion-copy-step"
                  key={title}
                  data-scroll-layer={index}
                >
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="story-stage" aria-hidden="true">
            {id === "planning" && (
              <div className="gallery-tabs">
                {(["chart", "wallet", "receipt", "plan"] as const).map(
                  (icon, index) => (
                    <span key={icon} data-scroll-layer={index}>
                      <Icon name={icon} />
                    </span>
                  ),
                )}
              </div>
            )}
            {steps.map(({ title, visual }, index) => (
              <div
                className="story-frame"
                data-scroll-layer={index}
                key={title}
              >
                {visual}
              </div>
            ))}
            <span className="sample-label">Sample data</span>
            <div className="story-progress">
              {steps.map(({ title }, index) => (
                <i data-scroll-layer={index} key={title} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <ol className="site-shell story-steps">
        {steps.map(({ title, copy, visual }) => (
          <li key={title}>
            <div className="step-copy">
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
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

function NotificationStory() {
  return (
    <section
      id="notifications"
      className="story-band notification-story"
      aria-labelledby="notification-title"
    >
      <div className="site-shell story-band-inner">
        <div className="story-band-intro">
          <h2 id="notification-title">
            Your bank sends an alert. SenSei helps you record it.
          </h2>
          <p>
            You pay for coffee, and a bank alert lights up your phone. With
            optional capture, SenSei looks for payments and money received in
            supported alerts. You decide which entries to save.
          </p>
        </div>
        <div className="alert-example" data-sample="true">
          <p>Example payment</p>
          <strong className="payment-amount">RM 18.50</strong>
          <ol data-scroll-scene="steps">
            <li>
              <span className="payment-node" aria-hidden="true">
                <Icon name="bell" />
              </span>
              <h3>Bank alert</h3>
              <p>RM 18.50 paid at Kedai Kopi.</p>
            </li>
            <li>
              <span className="payment-node" aria-hidden="true">
                <Icon name="receipt" />
              </span>
              <h3>Review inbox</h3>
              <p>Check the merchant, amount, and category.</p>
            </li>
            <li>
              <span className="payment-node" aria-hidden="true">
                <Icon name="checkCircle" />
              </span>
              <h3>Saved transaction</h3>
              <p>RM 18.50 under Food &amp; drinks.</p>
            </li>
          </ol>
          <div className="alert-screen" aria-hidden="true">
            <MobileScreenshot screen="alerts" />
          </div>
        </div>
        <dl className="story-band-details">
          <div>
            <dt>Android</dt>
            <dd>
              If you grant Notification access, SenSei reads the titles and text
              of app notifications on your phone, including while SenSei is
              closed. Matching payment alerts go to the review inbox.
            </dd>
          </div>
          <div>
            <dt>iPhone</dt>
            <dd>
              You set up a Shortcuts automation. SenSei reads the title and text
              that your automation sends.
            </dd>
          </div>
          <div>
            <dt>Bank access</dt>
            <dd>
              Capture uses alerts from your phone. SenSei never connects
              directly to your bank or asks for a bank login, PIN, or one-time
              code.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function SecurityStory() {
  return (
    <section
      id="security"
      className="story-band security-story"
      aria-labelledby="security-title"
    >
      <div className="site-shell story-band-inner">
        <div className="story-band-intro">
          <h2 id="security-title">Your records stay under your control.</h2>
          <p>
            SenSei keeps financial records on your phone. If you choose to back
            them up or use them on another device, end-to-end encryption
            protects the records you sync.
          </p>
        </div>
        <dl className="story-band-details" data-scroll-scene="steps">
          <div>
            <dt>
              <Icon name="lock" />
              App lock on your phone
            </dt>
            <dd>
              Use a SenSei PIN or supported biometrics, such as Face ID, Touch
              ID, or fingerprint. Your phone handles the biometric check.
            </dd>
          </div>
          <div>
            <dt>
              <Icon name="laptop" />
              End-to-end encrypted sync
            </dt>
            <dd>
              Your phone encrypts records before uploading them. SenSei stores
              the encrypted records, and the devices you authorize can open
              them. A recovery passphrase protects the key you need to restore
              your backup.
            </dd>
          </div>
          <div>
            <dt>
              <Icon name="phone" />
              Optional permissions
            </dt>
            <dd>
              Turn off alert capture or location access at any time. Pending
              alerts and recent notification history stay on your phone. If you
              save an alert as a receipt, its text can be included in encrypted
              backup.
            </dd>
          </div>
        </dl>
        <nav
          className="story-policy-links"
          aria-label="Security and privacy information"
        >
          <Link href="/privacy">Read the privacy policy</Link>
          <Link href="/legal">Explore product policies</Link>
        </nav>
      </div>
    </section>
  );
}

function OpeningPanel({ repeat = false }: { repeat?: boolean }) {
  return (
    <div className="opening-panel">
      <div className="opening-copy">
        <div data-enter={repeat ? undefined : ""}>
          <h1 id={repeat ? undefined : "hero-title"}>Meet SenSei.</h1>
          <p>
            A personal finance app to track spending, set budgets, and plan for
            what’s due.
          </p>
        </div>
        <PlatformActions />
      </div>
      <div className="phone-pair" aria-hidden="true" data-sample="true">
        <i className="sphere sphere-blue" />
        <i className="sphere sphere-pink" />
        <div className="pair-left">
          <MobileScreenshot screen="insights" />
        </div>
        <div className="pair-right">
          <MobileScreenshot screen="home" />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader marketing />
      <main id="main">
        <ScrollStory>
          <section
            className="opening-sequence"
            aria-labelledby="hero-title"
            data-scroll-scene="opening"
          >
            <span id="spotlight" className="spotlight-anchor" />
            <div className="opening" data-scroll-pin>
              <div className="wave-field" aria-hidden="true">
                {[0, 1, 2, 3].map((index) => (
                  <i
                    key={index}
                    style={{ "--wave-index": index } as React.CSSProperties}
                  />
                ))}
              </div>
              <OpeningPanel />
              <div className="phone-caption">
                <svg
                  className="caption-trace"
                  viewBox="0 0 80 140"
                  aria-hidden="true"
                >
                  <path d="M8 5 Q90 58 44 132" pathLength="1" />
                  <circle className="trace-head" r="3.3" />
                </svg>
                <Image
                  src="/sensei-mark.svg"
                  width={36}
                  height={36}
                  alt=""
                  unoptimized
                />
                <h2>It starts with what you spend.</h2>
                <p>
                  When purchases are scattered across alerts and receipts, it’s
                  hard to tell what you have left.
                </p>
              </div>
            </div>
          </section>
          <NotificationStory />
          <Chapter
            id="capture"
            label="Receipts & transactions"
            title="Give every purchase a place."
            copy="If there’s no alert, add a receipt or enter the expense by hand. Either way, you can check the details before it joins your spending history."
            steps={captureSteps}
          />
          <RecordDeck />
          <Chapter
            id="planning"
            label="Insights & planning"
            title="Make a plan for the rest of the month."
            copy="Once that coffee is in your records, you can see how it fits alongside groceries, rent, and the bills still to come."
            steps={planningSteps}
          />

          <section
            className="report-scene"
            data-scroll-scene
            aria-labelledby="report-title"
          >
            <div className="report-pin" data-scroll-pin>
              <div className="report-intro">
                <div className="report-ring">
                  <div className="report-dots" aria-hidden="true">
                    <i />
                    <i />
                    <Icon name="chart" />
                    <i />
                    <i />
                  </div>
                  <h2 id="report-title">Check in before the next bill</h2>
                </div>
              </div>
              <div className="report-cards">
                <article>
                  <div aria-hidden="true" data-sample="true">
                    <MobileScreenshot screen="insights" />
                  </div>
                  <h3>See your spending patterns</h3>
                </article>
                <article>
                  <div aria-hidden="true" data-sample="true">
                    <MobileScreenshot screen="budget" />
                  </div>
                  <h3>Follow your budget</h3>
                </article>
              </div>
            </div>
          </section>
          <section
            className="sync-scene"
            data-scroll-scene
            aria-labelledby="sync-title"
          >
            <div className="sync-pin" data-scroll-pin>
              <div className="device-field" aria-hidden="true">
                <div className="floating-device device-one">
                  <MobileScreenshot screen="home" />
                </div>
                <div className="floating-device device-two">
                  <WebScreenshot screen="home" />
                </div>
                <div className="floating-device device-three">
                  <MobileScreenshot screen="budget" />
                </div>
              </div>
              <div
                className="device-field device-foreground"
                aria-hidden="true"
              >
                <div className="floating-device device-four">
                  <WebScreenshot screen="forecast" />
                </div>
                <div className="floating-device device-five">
                  <MobileScreenshot screen="transaction-kopi" />
                </div>
              </div>
              <div className="sync-copy">
                <p>SenSei Plus</p>
                <h2 id="sync-title">Plan on a bigger screen</h2>
                <p>
                  Approve your browser with your phone, then compare budget
                  cycles, explore spending reports, and forecast upcoming
                  payments.
                </p>
              </div>
            </div>
          </section>
          <SecurityStory />
          <PlusPlans />
          <section
            id="download"
            className="site-shell closing-section"
            aria-labelledby="closing-title"
            data-scroll-scene
            data-scroll-pin
          >
            <div className="closing-panel">
              <div className="closing-copy">
                <h2 id="closing-title">Get SenSei on your phone.</h2>
                <p>One place for your everyday spending and the bills ahead.</p>
                <div className="closing-actions">
                  <PlatformActions />
                  <Link href="/legal" className="text-link">
                    Product policies
                  </Link>
                </div>
              </div>
              <div className="closing-visual" aria-hidden="true">
                <div className="closing-device closing-device--rear">
                  <MobileScreenshot screen="budget" />
                </div>
                <div className="closing-device closing-device--front">
                  <MobileScreenshot screen="commitments" />
                </div>
                <span className="sample-label">Sample data</span>
              </div>
            </div>
          </section>
          <footer className="tour-footer">
            <div>
              <div className="footer-download">
                <Wordmark />
                <PlatformActions />
              </div>
              <small>© SenSei</small>
            </div>
            <nav aria-label="Explore SenSei">
              <a href="#notifications">Payment alerts</a>
              <a href="#planning">Planning</a>
              <a href="#security">Security</a>
              <a href="#pricing">SenSei Plus</a>
              <a href="#contact">Contact us</a>
            </nav>
            <nav aria-label="Product policies">
              <Link href="/legal">Policies</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms and Conditions</Link>
              <Link href="/subscriptions">Subscriptions</Link>
              <Link href="/account-deletion">Account and Data Deletion</Link>
            </nav>
          </footer>
          <section
            id="contact"
            className="contact-scene"
            aria-labelledby="contact-title"
          >
            <h2 id="contact-title">
              Contact <em>us</em>
            </h2>
            <form
              action={
                approvedLegal.supportEmail
                  ? `mailto:${approvedLegal.supportEmail}`
                  : undefined
              }
              method="post"
              encType="text/plain"
            >
              <label>
                Your name
                <input name="name" autoComplete="name" />
              </label>
              <label>
                Your email
                <input name="email" type="email" autoComplete="email" />
              </label>
              <label>
                How can we help?
                <textarea name="message" rows={2} />
              </label>
              <button
                type={approvedLegal.supportEmail ? "submit" : "button"}
                disabled={!approvedLegal.supportEmail}
              >
                Send message
              </button>
            </form>
            <a className="contact-return" href="#top">
              Back to SenSei ↑
            </a>
          </section>
          <div className="loop-opening" aria-hidden="true" inert>
            <SiteHeader marketing repeat />
            <div className="opening">
              <OpeningPanel repeat />
            </div>
          </div>
        </ScrollStory>
      </main>
    </>
  );
}
