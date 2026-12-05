import PolicyPage, { policyMetadata } from "../policy-page";

export const metadata = policyMetadata("privacy");

export default function Page() {
  return <PolicyPage policy="privacy" />;
}
