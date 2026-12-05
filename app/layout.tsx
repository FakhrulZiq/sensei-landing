import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SenSei — Personal finance", template: "%s | SenSei" },
  description: "SenSei helps you turn payment alerts and receipts into spending records, plan for bills, and back up your records with end-to-end encryption.",
  icons: { icon: "/sensei-mark.svg" },
  other: { "page-type": "software", "site-kind": "software" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-type="software">
      <body>{children}</body>
    </html>
  );
}
