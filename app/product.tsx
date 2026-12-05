import type { ReactNode } from "react";

const paths = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z",
  plan: "M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5",
  plus: "M12 5v14 M5 12h14",
  chart: "M4 19h16 M7 15v-4 M12 15V5 M17 15V8",
  person: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4",
  receipt: "M5 3h14v18l-3-2-4 2-4-2-3 2z M8 8h8 M8 12h8 M8 16h4",
  check: "m5 12 4 4L19 6",
  checkCircle: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7 12l4 4 6-7",
  chevron: "m9 18 6-6-6-6",
  down: "M12 4v15m-5-5 5 5 5-5",
  wallet: "M3 6h16v14H3z M3 6l13-3v3 M19 10h-6v6h6 M16 13h.01",
  lock: "M6 10h12v11H6z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
  phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M10 18h4",
  laptop: "M4 4h16v12H4z M2 20h20",
  apple: "M12.08 6.52c-.29-1.5 1.09-3.57 2.88-3.75.17 1.6-1.33 3.75-2.88 3.75ZM17 12.2c0-1.23.59-2.17 1.64-2.85-.57-.93-1.53-1.53-2.83-1.53-1.17 0-2.1.72-3.2.72-1.03 0-1.82-.68-3.06-.68C7.31 7.86 6 9.75 6 12.11c0 2.45 1.77 6.89 3.55 6.89 1.06 0 1.64-.62 2.99-.62 1.36 0 1.77.62 2.99.62 1.01 0 2.44-2.2 3.22-4.14A2.85 2.85 0 0 1 17 12.2Z",
  play: "M5 3v18l15-9L5 3Z",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

const tabs = [
  { icon: "home", label: "Home" },
  { icon: "plan", label: "Plan" },
  { icon: "plus", label: "Add" },
  { icon: "chart", label: "Insights" },
  { icon: "person", label: "Profile" },
] as const;

function Phone({ children, title, active = "Home" }: { children: ReactNode; title: string; active?: string }) {
  return (
    <div className="phone">
      <div className="phone-status"><span>9:41</span><i /><span>▴ ▰</span></div>
      <div className="phone-top"><strong>{title}</strong><span className="phone-icon"><Icon name="bell" /></span></div>
      <div className="phone-content">{children}</div>
      <div className="phone-tabs">
        {tabs.map(({ icon, label }) => (
          <span key={label} data-selected={label === active} data-add={label === "Add"}><Icon name={icon} /><span>{label}</span></span>
        ))}
      </div>
    </div>
  );
}

const categories = [
  { name: "Food & drinks", detail: "12 transactions", amount: "RM 422.80", color: "mint", mark: "F" },
  { name: "Groceries", detail: "8 transactions", amount: "RM 291.60", color: "gold", mark: "G" },
  { name: "Transport", detail: "6 transactions", amount: "RM 167.20", color: "blue", mark: "T" },
] as const;

function Row({ mark, name, detail, amount, color = "mint" }: (typeof categories)[number] | { mark: string; name: string; detail: string; amount: string; color?: string }) {
  return (
    <div className="preview-row">
      <span className="preview-mark" data-tone={color}>{mark}</span>
      <span className="preview-row-name"><b>{name}</b><small>{detail}</small></span>
      <b className="preview-amount">{amount}</b>
    </div>
  );
}

export function HomePreview() {
  return (
    <Phone title="Home">
      <div className="balance">
        <span>Total balance</span>
        <strong><small>RM</small> 4,860.50</strong>
        <div className="balance-flow"><span>Money in<b>RM 3,850.00</b></span><span>Money out<b>RM 1,264.40</b></span></div>
      </div>
      <div className="phone-shortcuts">
        {([["wallet", "Expense"], ["receipt", "Receipt"], ["plan", "Commitment"]] as const).map(([icon, label]) => (
          <span key={label}><span><Icon name={icon} /></span>{label}</span>
        ))}
      </div>
      <div className="preview-section-label">Recent transactions</div>
      <Row mark="K" name="Kedai Kopi" detail="Food & drinks" amount="−RM 18.50" />
      <Row mark="P" name="Pasar Pagi" detail="Groceries" amount="−RM 42.80" color="gold" />
      <Row mark="T" name="Transit" detail="Transport" amount="−RM 8.00" color="blue" />
    </Phone>
  );
}

const receiptFields = [["Merchant", "Kedai Kopi"], ["Amount", "RM 18.50"], ["Category", "Food & drinks"], ["Account", "Everyday account"]];

export function CapturePreview({ screen }: { screen: "receipt" | "review" | "saved" }) {
  if (screen === "receipt") {
    return (
      <Phone title="Add receipt">
        <div className="receipt-paper">
          <Icon name="receipt" />
          <b>Kedai Kopi</b>
          <div><span>Kopi ais</span><span>RM 6.50</span></div>
          <div><span>Nasi lemak</span><span>RM 12.00</span></div>
          <div className="receipt-total"><b>Total</b><b>RM 18.50</b></div>
        </div>
        <div className="preview-button">Read receipt</div>
      </Phone>
    );
  }
  if (screen === "review") {
    return (
      <Phone title="Review receipt">
        <div className="capture-notice"><Icon name="receipt" /> Receipt ready to review</div>
        <div className="receipt-fields">
          {receiptFields.map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}
        </div>
        <div className="preview-button">Save transaction</div>
      </Phone>
    );
  }
  return (
    <Phone title="Transaction">
      <div className="saved-preview"><Icon name="checkCircle" /><span>Expense saved</span><strong>RM 18.50</strong></div>
      <div className="receipt-fields">
        {receiptFields.filter(([label]) => label !== "Amount").map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}
      </div>
    </Phone>
  );
}

export function PlanPreview({ screen }: { screen: "insights" | "budget" | "commitments" }) {
  if (screen === "insights") {
    return (
      <Phone title="Insights" active="Insights">
        <div className="insight-summary">
          <span>Spending this month</span><strong>RM 1,264.40</strong>
          <div className="insight-bars">{[29, 44, 35, 56, 49, 75, 62, 90, 72, 100, 81, 58].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
        </div>
        <div className="preview-section-label">Spending by category</div>
        {categories.map((item) => <Row key={item.name} {...item} />)}
      </Phone>
    );
  }
  if (screen === "budget") {
    return (
      <Phone title="Budgets" active="Plan">
        <div className="insight-summary"><span>Monthly budget</span><strong>RM 1,800.00</strong><div className="budget-bar"><i style={{ width: "70%" }} /></div><small>RM 535.60 remaining</small></div>
        <div className="preview-section-label">Category budgets</div>
        {categories.map((item, index) => <div key={item.name} className="budget-preview"><Row {...item} detail={["of RM 550.00", "of RM 400.00", "of RM 250.00"][index]} /><div className="budget-bar"><i style={{ width: `${[77, 73, 67][index]}%` }} /></div></div>)}
      </Phone>
    );
  }
  return (
    <Phone title="Commitments" active="Plan">
      <div className="insight-summary"><span>Due this month</span><strong>RM 219.00</strong></div>
      <div className="preview-section-label">Upcoming</div>
      <Row mark="I" name="Internet" detail="Due 12 Dec" amount="RM 129.00" />
      <Row mark="M" name="Mobile plan" detail="Due 15 Dec" amount="RM 55.00" color="blue" />
      <Row mark="S" name="Streaming" detail="Due 21 Dec" amount="RM 35.00" color="gold" />
    </Phone>
  );
}
