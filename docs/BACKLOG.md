# Surrender Novena — Backlog

Ideas and loose ends to consider later. Nothing here is promised or scheduled.

When an item is built, move it to **Done** with the date. If we decide against
one, move it to **Decided against** with a line on why, so it doesn't come back.

Guiding rule for anything new: the prayer comes first. New controls belong on
the nine-days (home) page, not in the path of the day's prayer.

---

## To consider

### See which days people view
*Raised 2026-11-17. On hold by choice.*

Vercel Web Analytics already counts visits, but the whole novena is one page,
so every visit shows as `/`. A small change in `index.html` would report each
view as its own page (`/home`, `/day-1` … `/day-9`), so the dashboard shows
views per day and how many people get from Day 1 to Day 9.

* About a dozen lines; nothing changes for people using the app.
* Stays anonymous: no cookies, nobody identified.
* Uses more of the free plan's monthly page-view allowance (one view per day
  opened). Fine at the site's current size.
* Counting specific taps (e.g. "Save to my phone") is a different Vercel
  feature (custom events) and needs a paid plan.

### Make the way back to the home page more obvious
*Raised 2026-11-16.*

From a day, the home page is reached by tapping the title line with the nine
dots at the top, or "Your nine days" at the bottom. The top line doesn't look
like a button and scrolls away while reading. Options: add a small "Home"
label or arrow to it, or keep it pinned at the top while scrolling.

### "Day N →" button on the day just prayed
*Raised 2026-11-16.*

After marking a day, the page says "Come back tomorrow for Day N", but a
"Day N →" button still sits underneath, which invites praying ahead. Consider
hiding it on the day that was just prayed today.

### Progress can be lost when saving to an iPhone home screen
*Raised 2026-11-16.*

On iPhones, the home-screen copy keeps its own separate record from Safari, so
days ticked in Safari before saving may not carry over. The save invitation
now appears only after praying, which makes this more likely on Day 1.
Possible fixes: a short note in the iPhone guide ("your ticks start fresh on
the home-screen copy; tick today again there"), or offering the save earlier
on the welcome page.

### Faster loading on slow phones
*Raised 2026-11-17.*

`index.html` is about 2 MB because the four images (Sacred Heart, heart of
Mary, Fr. Dolindo, and a duplicate) are embedded inside it. Moving them to
separate, compressed image files would make the first load much quicker on
weak signal. They would still work offline once the app has been opened.

### Daily reminder
*Idea, 2026-11-17.*

A gentle once-a-day reminder to pray the next day. Phone notifications from a
web app need it to be saved to the home screen, and iPhone support is limited,
so this needs research first. An alternative is a "Add to my calendar" link
that creates nine daily calendar events.

### Reply from hello@surrendernovena.org
*Raised 2026-11-16.*

Mail sent to hello@surrendernovena.org forwards (via ImprovMX, free plan) to
the novena Gmail, and replies go out from that Gmail. Replying *as* the
domain address needs ImprovMX Premium (~$9/month) or Google Workspace
(~$7/month). Only worth it if the Gmail address bothers anyone.

---

## Housekeeping

* **`preview-priory-refrain.html`** — an older, unpublished experiment that
  uses different prayer wording ("O Jesus, I abandon myself in You
  completely…"). Decide whether to keep it, adopt the wording, or delete it.
* **Unused Mary page** — `index.html` still contains the old separate
  "Prayer to Mary" screen (`#mary`). Nothing links to it any more; the daily
  pages copy its prayer and image from it. Tidy up when convenient.

---

## Spanish version (live at /es since 2026-12-02)

* **Permission from Ediciones 72.** The readings and Prayer to Mary are
  theirs (© 2017), credited on each day. Write to ask; swap the text if they
  say no.
* **Check the phone guide on real Spanish phones.** The menu names
  ("Agregar a inicio", "Agregar a la pantalla principal", "Instalar app")
  are a best guess and can vary by phone and system version.
* **Days don't line up with the English.** Ediciones 72 arranges the passages
  differently (its Day 5 starts mid-thought; some English Day 9 text is in its
  Day 7). Consider a fresh Latin American translation from the Italian.
* **Share preview image** (`og-image.png`) is the English one.
* Progress is shared between the two languages (same phone, same ticks).

## Priory translation (English)

Silverstream Priory's 2025 translation is in the local mockup
`preview-priory-translation.html`, not on the live site. Waiting to hear back
from the priory (asked mid-November 2026).

---

## Done

* **Restart button on every screen** (2026-12-03): small labelled ↺ Restart /
  Reiniciar at the end of the title bar, with a confirmation box. Chosen over
  a line at the bottom of each page or a Menu. The title shrinks slightly on
  phones to make room (drops "The" below 340px wide). Not yet done: pinning
  the title bar so it stays visible while scrolling.

* **Automatic Spanish** (2026-12-03): a phone whose first language is
  Spanish goes to /es/ on its first visit, unless a novena was already begun
  in English. The language links set a remembered choice (`novena-lang` in
  the phone's storage) that always wins. Chosen over a "would you prefer
  Spanish?" banner.

* **Spanish version** (2026-12-02): /es, Latin American Spanish, Ediciones 72
  text, "Leer en español" link on the English nine-days page.

* **Redesign** (2026-11-16): opens on today's prayer, daily Mary prayer with
  image, both hearts on every day, one "I have prayed" button, save
  invitation after prayer, folded art credits, contact line.
* **Contact address** (2026-11-16): hello@surrendernovena.org via ImprovMX.

## Decided against

*(nothing yet)*
