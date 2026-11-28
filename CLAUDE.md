# ŌLLIN site — handover

Five static pages on Vercel, one serverless function. Working files:
`index.html` (home, the dark page), `client-mapping.html`, `campaigns.html`,
`redeploy.html`, `how-we-work.html`. `api/contact.js` is the only function:
the home-page pill POSTs `{email, source, website}` to it and it emails
marcos@ollinos.com through Resend, then sends the visitor a plain-text
auto-reply. It needs `RESEND_API_KEY` (and `CONTACT_FROM`) on the Vercel
project; without them the pill falls back to showing the address.

## Hard rules (do not violate)
- Sample data uses only the approved fictional roster: Verrida Health,
  Kestrelbrook Devices, Marrowfield Platforms, Aldervane Freight; Dana Rivera,
  Marcus Vale, Priya Anand, Leo Fontaine, Nadia Cole, Omar Reyes, Sofia Marin,
  Grace Kim. Sample emails use `.example`. `scripts/check-sample-data.sh`
  must PASS before a deploy.
- ŌLLIN always carries the macron. No hype language. No letter-scramble
  animation. The stamp reads VERIFIED.
- **No engine names, numbers or internals on the site.** No "Engine", no
  E0–E8, no "orchestrator", no step order, no thresholds (percent scores,
  4/4, 9/9, word counts, "four checks"). Show outcomes, not method: Timing ·
  Signals · Verified · Open roles · Account brief · First contact · Who else
  matters · Drafts. Numbers that are results ("2 signals VERIFIED") are fine.
- Copy that is fixed: hero "Earn the conversation." / "We find the signal.
  You build the relationship."; the button is "Let's talk" everywhere (never
  "Bring an account" or "Talk to us"); "Client mapping" (never "Mushroom");
  "Nothing sends without your yes" (never "never sends on its own").
- Stats are the two sourced ones only: Gartner 73% (June 2025, 632 buyers)
  and Salesforce State of Sales 2026 40% (4,050 sales professionals), each
  with its source link. No prices anywhere. No made-up time savings.
- Photos are the colour photos in `assets/` (cafe, walk, team, handshake,
  founder…). No black-and-white concept imagery.

## Look
- **Dark leads.** Page background `#000000`, panels near-black (`--card
  #0B0B0B`, `--raised #1A1A1A`), white type; `.night` panels are the white
  accent cards. One theme: the `html.inv` token set in `index.html`. There is
  no light/dark toggle; keep the Pause motion button.
- **Yellow (#FFE14D) is the signal only:** the ✓ marks, the hero highlight
  block, VERIFIED stamps, the progress line, and the one "Let's talk" button.
  Never a background wash, never body text, never a second button.
- **One yellow button visible at a time.** The top-bar "Let's talk" hides
  while the closing `#contact` section is on screen (its pill button is the
  twin). The hero has no button: headline + one line only.
- Fonts: Archivo (display, variable width/weight), Inter (body), IBM Plex
  Mono (labels, terminal). No Poppins.
- Linear-style restraint: inset rounded panels, hairlines, no glow, no
  parallax, no floating blobs, no neon gradients.

## Home page sections, in order
`#top` hero · `#one` ŌLLIN OS finds it / ŌLLIN GO runs it (the signal travels
into the queue) · `#run` live run (terminal) · `#how` the checks ·
`#why` the difference · `#mapping` client mapping (tap a person) · `#go`
ŌLLIN GO card (three accounts, auto-rotating, clickable: keep, it proves the
output is not a template) · `#redeploy` · the "You decide" photo row ·
`#proof` stats + Bullhorn quote · `#rules` · `#contact`.
The founder section lives on `/how-we-work`, not on the home page.

## The live run (`#run`)
Copy left, terminal right. The terminal types `$ run "Aldervane Freight"`,
then one row per outcome label slides in with a spinner that flips to ✓ and
reveals a one-line result, then `→ ŌLLIN GO · Card ready. Waiting for your
yes.`, then `✓ Checked at every step · Nothing sent.` Progress line + "Run it
again". The facts are the same Aldervane sample as the GO card and the client
map, so the page tells one story. Reduced motion, a browser without
IntersectionObserver, or Pause motion shows the finished state. Keep the
labels as outcomes; never add engine rows.

## Motion
- Vanilla JS + IntersectionObserver; no Motion.dev dependency on the home
  page. `html.m` is added when motion is allowed; `.paused` by the button.
- Trigger rule: a section enters the reading area **before** it animates
  (`rootMargin: 0 0 -22%` for panels, `-34%` for items). Do not move these
  back up.
- Everything is visible without JS and under `prefers-reduced-motion`.

## Bullhorn testimonial (exact)
> "The AI is smart on this one, and the data it finds—and how it validates itself—this is one of a kind."
> — Sr. Executive at Bullhorn

No "name withheld", competitor language, or "anonymous executive". Seniority
+ company only.

## Fixed bugs — do not reintroduce
- Only real list icons get the yellow circle; never add broad `.elist li i`
  styling that hits inline italic text.
- A `.go` grid class exists for the GO section; terminal rows use
  `.rl.handoff`, not `.go`.
