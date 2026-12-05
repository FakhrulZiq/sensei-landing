import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SenSei — Personal finance", template: "%s | SenSei" },
  description: "Capture receipts, see where your money goes, and plan for what’s due with SenSei.",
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
