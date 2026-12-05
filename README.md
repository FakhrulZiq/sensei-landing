# SenSei landing site

Run `npm install` and `npm run dev` from this directory. The Next.js app serves a marketing tour at `/` and public policy routes at `/legal`, `/privacy`, `/terms`, `/subscriptions`, and `/account-deletion`. The product previews use sample data and are based on the mobile app’s screens.

## Release setup

1. The migrated English privacy policy lives in [privacy-content.ts](app/privacy-content.ts). Add approved policy translations, effective dates, operator name, and support email to [legal-content.ts](app/legal-content.ts). Approved privacy translations replace the migrated text. Pending formal terms display their status and use `noindex`.
2. Set `deletionRequestUrl` to the verified HTTPS channel for requesting full account deletion. Confirm the mobile and web request flows, data retention, and subscription handling before submitting the URL to the stores.
3. If the store listings are live, set `SENSEI_APP_STORE_URL` and `SENSEI_GOOGLE_PLAY_URL` before the landing build to show the corresponding links.
4. Run `npm run build`, deploy the site to its production HTTPS origin, and confirm each policy opens directly without signing in. Set `EXPO_PUBLIC_SENSEI_SITE_URL` to that origin in the Expo build, then verify the Profile, onboarding, Location, and Membership links on both mobile platforms. Update the App Store and Play Console privacy URLs to the landing site’s `/privacy` route when it is live.
