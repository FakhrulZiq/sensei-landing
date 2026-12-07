"use client";

import { useState } from "react";
import { Icon, MobileScreenshot } from "./product";

const records = [
  { screen: "transaction-kopi", alt: "Kedai Kopi, Food & drinks, RM 18.50" },
  { screen: "transaction-pasar", alt: "Pasar Pagi, Groceries, RM 42.80" },
  { screen: "transaction-transit", alt: "Transit, Transport, RM 8.00" },
] as const;

export default function RecordDeck() {
  const [current, select] = useState(0);
  const turn = (step: number) => select(index => (index + step + records.length) % records.length);

  return (
    <section className="record-scene" data-scroll-scene data-scroll-pin aria-labelledby="record-title">
      <p>Sample transactions</p><h2 id="record-title">Your spending history</h2>
      <div className="record-controls">
        <button onClick={() => turn(-1)} aria-label="Previous transaction"><Icon name="chevron" /></button>
        <div className="record-pile" aria-live="polite">
          {records.map(({ screen, alt }, index) => {
            const depth = (index - current + records.length) % records.length;
            return (
              <article key={screen} data-depth={depth} aria-hidden={depth !== 0}>
                <MobileScreenshot screen={screen} alt={alt} />
              </article>
            );
          })}
        </div>
        <button onClick={() => turn(1)} aria-label="Next transaction"><Icon name="chevron" /></button>
      </div>
    </section>
  );
}
