"use client";

import { useState } from "react";
import { Icon } from "./product";

const records = [
  ["Kedai Kopi", "Food & drinks", "18.50"],
  ["Pasar Pagi", "Groceries", "42.80"],
  ["Transit", "Transport", "8.00"],
];

export default function RecordDeck() {
  const [current, select] = useState(0);
  const turn = (step: number) => select(index => (index + step + records.length) % records.length);
  return <section className="record-scene" data-scroll-scene data-scroll-pin aria-labelledby="record-title">
    <p>Sample transactions</p><h2 id="record-title">Your spending history</h2>
    <div className="record-controls">
      <button onClick={() => turn(-1)} aria-label="Previous transaction"><Icon name="chevron" /></button>
      <div className="record-pile" aria-live="polite">
        {records.map(([name, category, amount], index) => {
          const depth = (index - current + records.length) % records.length;
          return <article key={name} data-depth={depth} aria-hidden={depth !== 0}>
            <Icon name="receipt" /><strong>{name}</strong><small>{category}</small><b>RM {amount}</b>
          </article>;
        })}
      </div>
      <button onClick={() => turn(1)} aria-label="Next transaction"><Icon name="chevron" /></button>
    </div>
  </section>;
}
