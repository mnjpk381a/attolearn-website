# AA-5926 (LR-05): welcome pages and launch links

The website explains and links. The AttoLearn portal at al.attolearn.com owns everything else (AA-5168): requests,
approval, activation, invitations and offers. Help and feedback go to the AA-5980 inbox, through the existing portal
form, until the native cutover.

## Pages

| Page | Who it is for | Indexed |
|---|---|---|
| `/start-here` | Everyone. Official social and video profiles link here | No: `published: false` until the copy is approved. Then set `published: true` in `src/lib/seo/pages.ts` |
| `/family-and-friends` | Tier 1. Founding members share this page privately | Never: noindex meta and header; not in the sitemap or menus |
| `/join/<code>` | Tier 2. A personal link shared with the website address | Redirects (307) to `https://al.attolearn.com/join/<code>`, which checks the code and keeps it through signup or sign-in |

The prices shown come from the approved pricing data:
- Family: AUD 13 / month or AUD 125 / year, and AUD 3 / month for each child after the third.
- Tier 2: AUD 6.50 / month or AUD 62.50 / year.

## Switches (deployment environment)

| Variable | Default | Effect |
|---|---|---|
| `NEXT_PUBLIC_FAMILY_FRIENDS_REQUESTS_OPEN` | off | `true` shows the "Request Family & Friends access" button, which opens the portal form. Switch it on only once approval and activation are operational (LR-15 §3) |
| `NEXT_PUBLIC_APP_STORE_URL`, `NEXT_PUBLIC_PLAY_STORE_URL` | empty | The store download buttons on `/start-here`. Each appears only when it is set to an https URL |
| `NEXT_PUBLIC_QUICK_START_VIDEO_URL` | empty | "Watch the quick-start video" on `/start-here`. Set it once the AA-5927 video is approved |

These are build-time values, so rebuild the website after changing one.

## Links connected

| Link | Destination |
|---|---|
| Request | Portal `/family-friends` (only when switched on) |
| Sign in | Portal `/` |
| Sign up | Portal `/signup?role=parent` |
| Return to account | Portal `/?view=family-plan` |
| Help and feedback | Portal `/feedback?source=website` (interim AA-5980 form) |
| Common questions | `/faq` |
| Prices | `/pricing` |
| Practice demo | Portal `/try` |
| Footer | Support → Start here |

Account invitation entry (portal, already built under AA-5168, AA-5986 and AA-5925):
- Active Tier 1 families see "Invite friends: give them 50% off", with their personal link.
- Paying families, at full or 50% price, see "Refer a family: save on your bills".
- Free and Tier 1 families get no referral link, and are told that free memberships earn no referral rewards.

## Not in the website (owners)

- **Social and video profiles:** point each verified official profile's link at `https://attolearn.com/start-here` (Marketing, AA-5929).
- **App:** there are no Family & Friends screens or `/join` deep links. A link opens in the browser whether or not the app is installed (LR-15 §2, Farhan's decision).
- **Group link:** the WhatsApp group link is never published on the website (AA-5923).
- **Copy approval:** the wording on both pages needs Product approval (AA-5922) before `/start-here` is published and requests are switched on.

## Verification still to record (LR-09 sheet)

Run each case on a phone, a tablet and a desktop browser:
1. Start here: every button opens the right page.
2. Family & Friends with requests switched off, then on.
3. `/join/<valid code>` as a new visitor, a signed-in parent and a paying parent; then an invalid code.
4. The invitation is kept after signup and email verification.
5. The App case: installed and not installed.
