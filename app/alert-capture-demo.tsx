"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon, MobileScreenshot } from "./product";

type DemoStep = "alerts" | "review" | "saved";

export default function AlertCaptureDemo() {
  const [step, setStep] = useState<DemoStep>("alerts");

  return (
    <div className="alert-example" data-sample="true">
      <div className="alert-screen" aria-hidden="true">
        {step === "alerts" && (
          <MobileScreenshot screen="home">
            <div className="demo-banner demo-bank-banner">
              <span className="demo-bank-icon">
                <Icon name="wallet" />
              </span>
              <div className="demo-banner-content">
                <strong>
                  Demo Bank <span className="demo-time">now</span>
                </strong>
                <p>RM 18.50 paid at Kedai Kopi.</p>
              </div>
            </div>
            <button
              type="button"
              className="demo-banner demo-sensei-banner demo-banner-action"
              onClick={() => setStep("review")}
              aria-label="Open SenSei alert review"
            >
              <Image
                className="demo-app-logo"
                src="/sensei-mark.svg"
                width={32}
                height={32}
                alt="SenSei"
                unoptimized
              />
              <div className="demo-banner-content">
                <strong>
                  SenSei <span className="demo-time">now</span>
                </strong>
                <p>Payment found. Tap to review RM 18.50 at Kedai Kopi.</p>
              </div>
            </button>
          </MobileScreenshot>
        )}

        {step === "review" && (
          <MobileScreenshot screen="review">
            <button
              type="button"
              className="demo-screen-action demo-save-action"
              onClick={() => setStep("saved")}
            >
              <Icon name="checkCircle" />
              <span>Save RM 18.50</span>
            </button>
          </MobileScreenshot>
        )}

        {step === "saved" && (
          <MobileScreenshot screen="home">
            <div className="demo-saved">
              <Icon name="checkCircle" />
              <span>Record saved</span>
            </div>
          </MobileScreenshot>
        )}
      </div>

      <div className="payment-guide">
        <div className="demo-step-nav" role="tablist" aria-label="Demo steps">
          <button
            type="button"
            role="tab"
            aria-selected={step === "alerts"}
            className={`demo-step-tab ${step === "alerts" ? "is-active" : ""}`}
            onClick={() => setStep("alerts")}
          >
            1. Alerts received
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={step === "review"}
            className={`demo-step-tab ${step === "review" ? "is-active" : ""}`}
            onClick={() => setStep("review")}
          >
            2. Review match
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={step === "saved"}
            className={`demo-step-tab ${step === "saved" ? "is-active" : ""}`}
            onClick={() => setStep("saved")}
          >
            3. Saved to records
          </button>
        </div>

        <ol className="payment-chapters">
          <li
            className={`payment-chapter-item ${step === "alerts" ? "is-active" : ""}`}
            onClick={() => setStep("alerts")}
          >
            <small>Step 1 of 3</small>
            <h3>Bank alert &amp; SenSei match</h3>
            <p>
              Your bank sends a payment alert. SenSei catches the notification and
              prompts you with the merchant and amount.
            </p>
          </li>
          <li
            className={`payment-chapter-item ${step === "review" ? "is-active" : ""}`}
            onClick={() => setStep("review")}
          >
            <small>Step 2 of 3</small>
            <h3>Review the match</h3>
            <p>
              Tap the notification to open SenSei and check the shop, amount, and
              suggested category before saving.
            </p>
          </li>
          <li
            className={`payment-chapter-item ${step === "saved" ? "is-active" : ""}`}
            onClick={() => setStep("saved")}
          >
            <small>Step 3 of 3</small>
            <h3>Record saved</h3>
            <p>
              The purchase appears immediately under Food &amp; drinks and updates your
              budgets and spending insights.
            </p>
          </li>
        </ol>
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
    </div>
  );
}
