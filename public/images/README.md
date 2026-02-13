# Missing images — financial services website

Your site references **3 images** that are not in this folder. Add the files below so the Hero, About, and Services sections render correctly.

---

## Color scheme (match imagery to this palette)

| Token    | HSL (approx)   | Use in imagery |
|----------|----------------|----------------|
| **Background** | Warm cream / off-white `hsl(40, 20%, 97%)` | Light, airy tones; office/paper |
| **Foreground** | Dark blue-gray `hsl(210, 20%, 12%)` | Dark overlays, text, suits, professionalism |
| **Primary**    | Sage / forest green `hsl(160, 40%, 35%)` | Accent; trust, growth, calm |
| **Gold**       | Warm amber/gold `hsl(38, 60%, 52%)` | Premium accent; used in CTAs and labels |

**Vibe:** Professional, trustworthy, warm (not cold corporate). Cream + dark gray + subtle green + gold.

---

## 1. Hero background — `hero-bg.jpg`

- **Path:** `public/images/hero-bg.jpg`
- **Section:** Hero (full-viewport background)
- **Usage:** Full-bleed background behind headline and CTA; has a dark overlay (~75% foreground) for text readability.
- **Specs:**
  - **Aspect:** Wide (e.g. 16:9 or 3:1); will be cropped with `object-cover` on varying viewport heights.
  - **Subject:** Calm, professional — e.g. desk with calculator/notepad, clean office, documents, or abstract soft gradients. No busy patterns where overlay sits.
  - **Tone:** Warm neutrals, cream/beige, soft greens or golds to align with the palette. Avoid harsh blues or neon.

---

## 2. About portrait — `about-portrait.jpg`

- **Path:** `public/images/about-portrait.jpg`
- **Section:** About (left column, portrait card with gold corner accent)
- **Usage:** Portrait in a 3:4 aspect ratio, rounded corners, with a gold L-shaped corner overlay.
- **Specs:**
  - **Aspect:** **3:4** (portrait).
  - **Subject:** Professional headshot or upper-body shot of the advisor/owner — friendly, approachable, good eye contact.
  - **Tone:** Warm lighting; cream, soft gray, or light wood background fits the site. Avoid strong colors that clash with gold accent.

---

## 3. Services meeting — `services-meeting.jpg`

- **Path:** `public/images/services-meeting.jpg`
- **Section:** Services — “For Businesses” (left side, next to service list)
- **Usage:** 4:3 card; has a light dark overlay (10% foreground).
- **Specs:**
  - **Aspect:** **4:3**.
  - **Subject:** Business consultation — e.g. two people at a desk with laptop/notebooks, handshake, or tidy office meeting. Professional, not casual.
  - **Tone:** Neutral/warm; office or conference room. Complements primary green and gold used in the section.

---

## Quick checklist

- [ ] `public/images/hero-bg.jpg` — wide, calm, professional hero background
- [ ] `public/images/about-portrait.jpg` — 3:4 portrait, professional headshot
- [ ] `public/images/services-meeting.jpg` — 4:3 business/meeting scene

Use the color scheme above when choosing or editing photos so the site feels cohesive.

---

## Where to find images (v0 images are not included)

**Why v0 images “went away”:** v0 shows images inside its editor (uploads or their internal CDN). When you copy the code into your own project, image paths point to files in *your* repo. v0 does not bundle or host those assets for you, so you need to add them yourself.

**Free tools to get the 3 images:**

| Tool | Best for | Color search? | Links |
|------|----------|---------------|--------|
| **Unsplash** | High-quality, professional photos | Yes (filter in search) | [Financial / office](https://unsplash.com/s/photos/financial-advisor), [office meeting](https://unsplash.com/s/photos/business-meeting), [professional portrait](https://unsplash.com/s/photos/professional-portrait) |
| **Pexels** | Free photos + videos, easy download | Yes (“Color” in search) | [Business meeting](https://www.pexels.com/search/business%20meeting/), [office desk](https://www.pexels.com/search/office%20desk/) |
| **Pixabay** | Huge library, color filter | Yes (Color filter in UI) | [pixabay.com](https://pixabay.com/) → search then filter by color |

**Suggested search terms:**

- **hero-bg.jpg:** `office desk`, `calculator notepad`, `financial documents`, `warm office`, `desk workspace` (pick a wide/landscape image).
- **about-portrait.jpg:** `professional headshot`, `business portrait`, `consultant portrait` (pick portrait orientation; crop to 3:4 if needed).
- **services-meeting.jpg:** `business meeting`, `consultation`, `two people desk`, `financial advisor client` (pick 4:3 or crop to 4:3).

**After downloading:** Rename each file to match the names above and place them in `public/images/`. No code changes needed.
