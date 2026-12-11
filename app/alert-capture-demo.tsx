import Image from "next/image";
import { Icon, MobileScreenshot } from "./product";

const stages = [
  {
    number: 1,
    title: "Make a payment",
    copy: "Scroll to follow a sample RM 18.50 payment at Kedai Kopi.",
    visual: (
      <MobileScreenshot screen="review" loading="eager">
        <div className="demo-payment">
          <span>Demo Bank</span>
          <Icon name="wallet" />
          <strong>Kedai Kopi</strong>
          <b>RM 18.50</b>
          <span className="demo-pay">
            Pay RM 18.50
            <span className="demo-tap" />
          </span>
        </div>
      </MobileScreenshot>
    ),
  },
  {
    number: 2,
    title: "Get a bank alert",
    copy: "The bank sends a payment alert first. SenSei spots the match and sends a second notification.",
    visual: (
      <MobileScreenshot screen="review" loading="eager">
        <div className="demo-notifications">
          <div className="demo-banner demo-bank-banner">
            <span className="demo-bank-icon">
              <Icon name="wallet" />
            </span>
            <span className="demo-banner-content">
              <strong>Demo Bank</strong>
              <span>RM 18.50 paid at Kedai Kopi.</span>
            </span>
          </div>
          <div className="demo-banner demo-sensei-banner">
            <Image
              className="demo-app-logo"
              src="/sensei-mark.svg"
              width={32}
              height={32}
              alt=""
              unoptimized
            />
            <span className="demo-banner-content">
              <strong>SenSei</strong>
              <span>Payment found. Tap to review RM 18.50 at Kedai Kopi.</span>
            </span>
            <span className="demo-tap" />
          </div>
        </div>
      </MobileScreenshot>
    ),
  },
  {
    number: 3,
    title: "Open the SenSei inbox",
    copy: "Opening the SenSei notification takes you to the Kedai Kopi match in To review.",
    visual: (
      <MobileScreenshot screen="alerts" loading="eager">
        <span className="demo-inbox-match">
          <span className="demo-tap" />
        </span>
      </MobileScreenshot>
    ),
  },
  {
    number: 3,
    title: "Review the match",
    copy: "Check the shop, amount, and suggested category before saving the payment.",
    visual: (
      <MobileScreenshot screen="review" loading="eager">
        <span className="demo-save">
          <Icon name="check" />
          Save RM 18.50
          <span className="demo-tap" />
        </span>
      </MobileScreenshot>
    ),
  },
  {
    number: 4,
    title: "Record saved",
    copy: "The purchase appears under Food & drinks and counts toward your spending.",
    visual: <MobileScreenshot screen="transaction-kopi" loading="eager" />,
  },
];

export default function AlertCaptureDemo() {
  return (
    <>
      <div className="alert-walkthrough" data-scroll-scene="payment-alerts" data-sample="true">
        <div className="alert-example" data-scroll-pin>
          <ol className="payment-stages" role="list">
            {stages.map(({ number, title, copy, visual }, index) => (
              <li className="payment-stage" data-scroll-layer={index} key={title}>
                <div className="payment-step-copy">
                  <p className="payment-step-count">Step {number} of 4</p>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <div className="alert-screen" aria-hidden="true">{visual}</div>
              </li>
            ))}
          </ol>
          <p className="sample-label">Sample data</p>
        </div>
      </div>

      <div className="payment-settings">
        <div className="capture-setup">
          <h3>Set up alert capture</h3>
          <details>
            <summary>
              On iPhone <Icon name="down" />
            </summary>
            <p>
              Set up a Shortcuts automation. SenSei reads the title and text
              your automation sends.
            </p>
          </details>
          <details>
            <summary>
              On Android <Icon name="down" />
            </summary>
            <p>
              Grant Notification access to let SenSei read the titles and text
              of app notifications, even while SenSei is closed. Matching payment
              alerts go to your review inbox.
            </p>
          </details>
        </div>
        <p className="bank-access-note">
          <Icon name="lock" />
          <span>
            Capture uses alerts on your phone. SenSei never connects directly
            to your bank or asks for a bank login, PIN, or one-time code.
          </span>
        </p>
      </div>
    </>
  );
}
