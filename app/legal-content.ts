type PolicyTranslation = {
  locale: "en" | "ms";
  effectiveDate: string;
  sections: readonly { title: string; paragraphs: readonly string[] }[];
};

type ApprovedLegalContent = {
  operator?: string;
  supportEmail?: string;
  deletionRequestUrl?: string;
  documents: Partial<Record<PolicySlug, readonly PolicyTranslation[]>>;
};

// Add operator-approved wording here, using separate translations for each published language.
export const approvedLegal: ApprovedLegalContent = { documents: {} };

export const policies = {
  privacy: {
    title: "Privacy Policy",
    summary: "How SenSei handles financial records, device permissions, and optional sync.",
  },
  terms: {
    title: "Terms and Conditions",
    summary: "The terms for using the SenSei mobile app and related services.",
  },
  subscriptions: {
    title: "Subscriptions",
    summary: "Where to manage purchases and subscriptions for SenSei.",
  },
  "account-deletion": {
    title: "Account and Data Deletion",
    summary: "Information about requesting account deletion and removing cloud data.",
  },
};

export type PolicySlug = keyof typeof policies;
export const policySlugs = Object.keys(policies) as PolicySlug[];

export function httpsLink(value?: string) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
}
