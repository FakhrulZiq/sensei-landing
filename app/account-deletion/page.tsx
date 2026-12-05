import PolicyPage, { policyMetadata } from "../policy-page";

export const metadata = policyMetadata("account-deletion");

export default function Page() {
  return <PolicyPage policy="account-deletion" />;
}
