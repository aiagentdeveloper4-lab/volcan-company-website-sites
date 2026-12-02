# Volcan Digital Solutions

A complete local company website built with Next.js App Router, TypeScript, React and Tailwind CSS 4. Public hosting has now been authorized by the owner. The configured public origin is https://volcan-digital-solutions.umarfarooq87435.chatgpt.site.

## Run

```powershell
cd "C:\Users\FIREFLY LAPTOP'S\Desktop\Jarvis v2\volcan-digital-solutions"
npm.cmd install
npm.cmd run dev
```

Open **http://127.0.0.1:3216**. Dependencies are already installed in this checkout.

For the Sites/Cloudflare Worker build: `npm.cmd run build`, then `npm.cmd start` (local Worker preview at http://127.0.0.1:3217). Original Next.js commands remain available as `npm.cmd run build:next` and `npm.cmd run start:next`.

## Included

- Original, unchanged Volcan logo in navigation, opening animation and footer.
- Exact supplied brand palette; responsive layouts; short geometric entrance; reduced-motion support.
- Sticky navigation, mobile menu, active-section indication and keyboard-accessible service accordion.
- Nine selectable services, portfolio category filters and native project gallery dialogs.
- Verified implementation evidence for Solar ERP, Elite Bite, pharmacy/clinic POS, QR birthdays, AR Growth Network, Volcan Business Software and Jarvis V2.
- Six selectable invitation design demonstrations, clearly separated from completed client projects. The QR links to the existing real birthday project.
- Coordinated office location reveal, six genuine office frames, automatic photo sequence and silent inline video. Video is lazy loaded, pauses outside the viewport and resumes after a successful first play. Reduced motion uses the photo presentation.
- Validated contact form with HTTPS webhook delivery, clear failure handling, a honeypot and basic per-process rate limiting. The completed brief can also be opened in WhatsApp.
- Metadata, configurable canonical/Open Graph URLs, robots and sitemap routes. The public canonical origin is configured in `src/content/site.ts`; public crawling is enabled.

## Central configuration

Edit **src/content/company.ts** for company information, services, projects, contact channels, office media and verified Google Maps URLs. `draftProjects` stays outside the public completed portfolio.

Copy `.env.example` to `.env.local` when configuring a real inquiry destination:

- `INQUIRY_WEBHOOK_URL`: HTTPS endpoint for your actual email/CRM integration. It must acknowledge delivery with a 2xx response. The form sends JSON with name, email, phone, service, description, source and submission time.
- `INQUIRY_WEBHOOK_TOKEN`: optional server-only Bearer token. Never put secrets in the content configuration.
- `NEXT_PUBLIC_SITE_URL`: optional override for an owner-approved custom domain. The current public Sites origin is already configured in `src/content/site.ts`.

Without a webhook, the form reports **delivery unavailable**, never success. No inquiries were sent to an external recipient during testing. Rate limiting is local to this Node process; a multi-instance production host should enforce a shared edge limit.

## Assets and evidence

See **ASSET-PROVENANCE.json** for exact source paths and selected frame times. The original logo PNG is copied byte-for-byte; its SHA-256 is recorded there.

The exact requested `Volcan_Digital_Solutions_Updated_Contact.mp4` was not found. Instead, genuine office footage was available in `D:\al arab\Volcan_Digital_Solutions_Final.mp4`. The delivered 576px video retains office footage from 3–10.5 and 15–30 seconds, removes audio, and omits the old contact/address title cards and promotional split-screen. Six distinct WebP photos are extracted from authentic scenes; no stock office interiors are used. `scripts/prepare-media.py` documents the source processing (requires the existing workspace Python/Pillow/OpenCV/ffmpeg tools).

The phone **0370 3853630** is shown on supplied Volcan marketing and software posters. The older video's different outro number is deliberately not used.

## Still needed from the owner

1. Both exact Morph reference MP4 files. They were absent from the inspected workspace, Desktop, Downloads, Videos, Documents and supplied D:\al arab folder. The implemented motion follows the written brief; no exact video timing match is claimed.
2. The exact Updated Contact office video, if it should replace the authentic available source used here.
3. Office location is now configured from Volcan Engineering's official contact page and its linked Google Maps listing, as requested by the owner. The embed is the original Bahawalpur office embed, and both Maps and Directions links use its verified Place ID. The address follows the Google listing. Location provenance is recorded in `ASSET-PROVENANCE.json`; keep the parent company's listing label accurate when editing it.
4. Business email, Facebook and Instagram URLs. Missing channels are omitted rather than guessed.
5. A real inquiry webhook/email integration. An owned custom domain is optional; the public Sites link works without one.
6. Genuine completed wedding/event invitations, mobile apps, games and LMS examples before publishing those as completed portfolio work. Solar ERP uses a labeled AI solar-energy illustration and Jarvis uses its original project artwork; neither is represented as an application screenshot.

## Verification

`npm.cmd test` checks inquiry validation, missing configuration, successful mocked delivery and failure paths. `npm.cmd run build` performs the production compilation and TypeScript check. Demo links were checked by HTTP response/title; Elite Bite opens its login page. This does not assert authenticated application behavior.

See **QA.md** for actual results and limitations. The browser access host was unavailable in this session, so live visual checks, touch/keyboard interactions, filter clicks and autoplay behavior on physical mobile devices could not be verified and are not claimed as passed.


## Google Search

See **GOOGLE-SEARCH-SETUP.md** for owner verification and submission. Public robots/canonical/sitemap/structured data are configured, but appearing in Google Search is controlled by Google and is not guaranteed. No Search Console verification or indexing request has been submitted on behalf of the owner.

The business software showcase uses a Volcan-branded HTML interface preview with the unchanged original logo. The original legacy-branded screenshot is no longer served publicly. This does not rename or modify the separate desktop application.
