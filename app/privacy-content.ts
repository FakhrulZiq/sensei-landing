// Moved from the mobile privacy policy and updated for the browser workspace.
export const privacyPolicy = {
  locale: "en",
  updatedDate: "18 December 2026",
  sections: [
    {
      title: "What stays on your phone",
      paragraphs: [
        "Your accounts, transactions, budgets, commitments, payday, receipts and notes are saved in a database on your phone. This policy explains what leaves your phone when you use optional sync or cloud receipt reading.",
        "SenSei doesn’t serve ads, doesn’t sell data, and doesn’t track you across other apps or websites."
      ]
    },
    {
      title: "AI assistant (optional)",
      paragraphs: [
        "With your permission, SenSei sends chat messages and any approved spending, balance or commitment summary to OpenAI through our server. Your encrypted backup keys stay on your devices. We do not store chat messages or summaries on our server. The phone keeps the chat for the session.",
        "OpenAI may keep submitted content for abuse monitoring, typically for up to 30 days. You can change or revoke AI permissions in Settings. Revoking permission stops future sharing.",
        "SenSei keeps consent settings and records token counts and processing costs to enforce monthly AI limits. Usage records contain no chat content and are scheduled for deletion 40 days after the usage month ends, including when cloud data is deleted earlier."
      ]
    },
    {
      title: "Location",
      paragraphs: [
        "If you enable automatic location capture, SenSei uses location to pin where you paid when a payment notification arrives, even when SenSei is closed or not in use. Android requires a separate opt-in and background location permission. On iPhone, this requires “Always” location access and the Shortcuts automation you set up.",
        "When a payment alert has no captured location, you can choose to add your current location while reviewing it. Use this option if you are still where you paid.",
        "When you type a place or address in the map picker, your search text is sent to Photon, a map search service that uses OpenStreetMap data. You can also tap the map to choose a location.",
        "If you allow location access, SenSei uses it to show your current position as a blue dot while a full-screen map is open.",
        "SenSei takes individual readings to put payments on your spending map. You can delete saved pins in Settings → Location and change location access in your phone’s Settings. Saved pins can be included in encrypted backup if you enable it."
      ]
    },
    {
      title: "Bank notifications",
      paragraphs: [
        "On Android, Notification access lets SenSei read notification titles and text from your apps to identify payments and money received. On iPhone, SenSei reads the title and text provided by the Shortcuts automation you set up.",
        "Matching payment alerts go to your review inbox. Recent notifications keeps a short diagnostic history on your device. On Android it also lists ads and promotions detected in notifications from your apps. Pending alerts and this history stay out of SenSei’s cloud backup.",
        "When you save a payment alert as a receipt, the receipt can include its original title and text. If you use encrypted backup, the saved receipt can be included. To stop capture, turn off SenSei’s Notification access on Android or disable the automation in Shortcuts on iPhone."
      ]
    },
    {
      title: "Face ID, Touch ID and fingerprint",
      paragraphs: [
        "Your phone handles biometrics. SenSei never sees or stores your face or fingerprint data; it only gets a yes or no. Your PIN is saved as a salted hash in your phone’s secure keychain."
      ]
    },
    {
      title: "Sync, backup and sign-in (optional)",
      paragraphs: [
        "If you sign in and turn on sync, your financial records are encrypted on your phone before they leave it, using a key that your authorized devices can open. SenSei’s server stores the encrypted records and cannot read their contents. This covers accounts, transactions, shops, categories, commitments, notes, saved payment locations and receipt text. Your PIN, biometric setting and location permission are never included.",
        "You choose a recovery passphrase when you turn sync on. It protects a copy of your key stored with us so you can set up a new phone. The passphrase itself never leaves your device. If you lose it and every device that is signed in, your synced data can’t be opened.",
        "To use the browser workspace, scan its one-time QR code with SenSei and approve the browser from your phone. The browser decrypts your records locally and encrypts edits before syncing them.",
        "The browser keeps its key and a decrypted copy of your records locally. Sign out of the workspace or clear its site data to remove that local copy. You can manage linked browsers from the mobile app.",
        "The server can see sign-in information such as your account identifier and email, record counts, record types, approximate record sizes and when records were last changed or synced.",
        "If you choose to keep receipt pictures in the cloud, each picture is encrypted on your phone before it is uploaded.",
        "To delete your cloud data, go to Profile → Backup settings → Delete my cloud data. Records on your phone stay there."
      ]
    },
    {
      title: "Reading a receipt in the cloud (optional)",
      paragraphs: [
        "SenSei can read receipts on your phone. If a receipt needs cloud reading, SenSei asks before sending an image for text extraction. The server can read the image during processing and does not store it. This optional step is separate from end-to-end encrypted backup."
      ]
    },
    {
      title: "Bank and brand logos",
      paragraphs: [
        "SenSei downloads bank and brand names and logos from its server. Catalog searches send the search term to the server to return matching results."
      ]
    },
    {
      title: "Notifications",
      paragraphs: [
        "SenSei creates reminders on your phone for bills and loans due, budget limits, and payday. You can turn them off in Automation Settings."
      ]
    },
    {
      title: "Your choices",
      paragraphs: [
        "Every permission is optional. You can change permissions in your phone’s Settings, delete saved locations in SenSei and remove local data by deleting the app. You can delete your cloud data separately in Backup & sync."
      ]
    }
  ]
} as const;
