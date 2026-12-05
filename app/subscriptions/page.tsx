import PolicyPage, { policyMetadata } from "../policy-page";

export const metadata = policyMetadata("subscriptions");

export default function Page() {
  return <PolicyPage policy="subscriptions" />;
}
