import PolicyPage, { policyMetadata } from "../policy-page";

export const metadata = policyMetadata("legal");

export default function Page() {
  return <PolicyPage policy="legal" />;
}
