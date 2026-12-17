"use client";

import Link from "next/link";
import { Icon } from "./product";

export default function PlusPlans() {
  return (
    <section
      id="pricing"
      className="price-scene"
      aria-labelledby="price-heading"
    >
      <Icon name="lock" />
      <h2 id="price-heading">SenSei Plus</h2>
      <p className="pricing-intro">
        The free plan includes manual entry and 50 automatic captures per month
        on each device. Plus adds unlimited captures, receipt scanning, and
        encrypted sync with the browser workspace.
      </p>
      <div className="plan-options">
        {[
          ["Monthly", "5.90", "month"],
          ["Quarterly", "16.90", "3 months"],
          ["Annual", "59.00", "year"],
        ].map(([name, price, period]) => (
          <details
            className="plus-plan"
            key={name}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse")
                event.currentTarget.open = true;
            }}
            onPointerLeave={(event) => {
              if (
                event.pointerType === "mouse" &&
                !event.currentTarget.matches(":focus-within")
              )
                event.currentTarget.open = false;
            }}
          >
            <summary>
              <span>{name}</span>
              <strong>RM {price}</strong>
              <small>per {period}</small>
            </summary>
            <div className="plan-benefits">
              <ul>
                <li>Unlimited bank alert capture</li>
                <li>Photo and PDF receipt scanning</li>
                <li>Desktop browser access</li>
                <li>End-to-end encrypted cloud sync</li>
              </ul>
              <Link href="/subscriptions">Subscription details</Link>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
