# Dear, Myself by Lettine: web app (version 1)

A four-week gratitude journal that works like a phone app. It doesn't depend on Claude or any account: anyone with the link can use it, add it to their home screen, and write offline.

## What's in this folder

| File | What it is | Edit it? |
|---|---|---|
| `index.html` | The app itself (design + how it works) | Only with help |
| `content.js` | Every word of the journal: prompts, essays, quotes | Yes: change text between quotes |
| `config.js` | Price, checkout link, unlock codes | Yes |
| `manifest.webmanifest`, `icons/` | Name and icon when added to a home screen | Swap the icons for your logo later |
| `sw.js` | Makes it work offline | Change `VERSION` (v1 → v2) whenever you update any file |
| `fonts/` | The fonts, stored here so nothing loads from Google | No |

## How it works for a customer

1. They open your link, for example `journal.lettine.com`.
2. Days 1–7 are free, with no sign-up.
3. Days 8–28 are locked. The unlock screen shows your price and an "Unlock all 28 days" button that goes to `checkoutUrl`.
4. After paying, they type their unlock code and the whole journal opens.
5. Their letters are saved privately on their own device. The "My journal" page lets them download a backup file and restore it on a new phone.

## Put it online (free)

Any static web host works, because the app is just files. These hosts have free plans:

- **Netlify:** use the "deploy manually" drag-and-drop option and drop this whole folder in. You get a link in about a minute.
- **Cloudflare Pages** or **GitHub Pages:** the same files work there too.

Then connect your own domain (e.g. `lettine.com`) in the host's settings. The host needs to serve over **https** for the offline mode and "Add to Home Screen" to work. All of these do.

## Selling it

1. Create the product in a payment service that handles international tax for you (e.g. Polar or Paddle) and that can pay out to your bank.
2. Put its checkout link in `config.js` → `checkoutUrl`, and the price in `price`.
3. Set the service to show or email an unlock code after purchase.

## Known limits of version 1 (fixed in version 2)

- **Unlock codes are shared, not personal.** Codes are stored scrambled, but someone could pass a code to a friend. That's fine for a launch with a small group. Version 2 checks each purchase automatically instead.
- **Letters live on one device.** There are no accounts yet, so writing on a phone doesn't sync to an iPad. Version 2 adds sign-in with email and cloud sync.

## Roadmap

- **Version 2:** sign-in, cloud sync between devices, and automatic unlock after payment. This needs a small backend, such as a hosted database with logins and a payment webhook.
- **Version 3:** App Store and Google Play. This same code can be wrapped as a native app (for example with Capacitor) rather than rebuilt, using in-app purchase for the unlock.
