# 03 · Visual design and deity imagery / दृश्य रूप-रचना और देव-चित्र

*Draft 1 · 2026-11-15. Read with `00-concept.md` §7A (image sourcing) and §8 (sacred design).
This guide covers how the site looks and how images of the deities are presented. Sourcing
and licence rules in §7A always come first: a beautiful image without a source record is not
used.*

---

## 1. The feeling we are designing for / भाव

The site should feel like **entering a temple at dusk**: quiet, dark, warm light falling on
the deity, nothing competing for attention. It is a **samarpaṇa (dedication)**, an offering
to Bhairava and the Devī, and at the same time a library you can trust. Every design choice
should serve both: reverence in how things look, honesty in what they say.

Three words to check every screen against: **श्रद्धा (reverence) · शान्ति (stillness) ·
सत्य (truth)**.

---

## 2. Darśana: how a deity is first seen / दर्शन

Darśana is seeing and being seen by the deity. Each deity page opens with a **darśana hero**
built on that idea.

- **Frontal and centred.** The main image is the deity facing the viewer, centred, at eye
  level. Prefer a frontal mūrti or painting; never a tilted, cropped "editorial" angle.
- **Dark field, warm light.** The image sits on the night background (`--bg-night`), with a
  soft radial glow behind it, like a dīpa lit in the garbhagṛha. No hard drop shadows.
- **The frame is a shrine, not a box.** A thin gold line frames the image as a toraṇa (arched
  gateway) or a single ring of the yantra. One frame style across the whole site, drawn as
  SVG, never a heavy ornamental border.
- **Name beneath, in Devanāgarī first.** Large Devanāgarī name, then IAST, then the Hindi and
  English epithets, all centred under the image.
- **Dhyāna beside or below.** Where the research files give a dhyāna verse for this form, it
  appears next to the image (Sanskrit, then translations), so the reader can compare the
  image with how the text describes the deity. If no verse is sourced, show nothing, never
  placeholder poetry.
- **Slow arrival.** On load, the light rises and the image fades in over about 1.2 s. Nothing
  moves after that. With `prefers-reduced-motion`, it simply appears.
- **The credit is always there.** A small, quiet credit line under the image (object, place,
  period, licence) and an "Image details / चित्र विवरण" link. Reverent does not mean
  uncredited.
- **Feet and crown intact.** Never crop through the deity's head, crown, feet or pedestal.
  If the frame does not fit, change the frame, not the image.

## 3. The gallery: forms through time / रूप-वीथिका

Below the darśana hero, each deity has a **gallery ordered by period**, oldest first, so a
reader walks through how the form was imagined across centuries and regions.

- Layout: a calm grid (2 columns on phone, 3–4 on desktop) with generous space; no masonry
  jumble, no carousels that move by themselves.
- Each tile: image, short bilingual caption (what, where, when), and the period as a small
  label.
- Filters: by period, region, medium (stone, bronze, painting, manuscript, book plate).
- Tap opens a **viewing room**: the image large on the dark field, full record beside it
  (source, location, accession number, licence, identification evidence), and zoom for
  detail (attributes, weapons, vāhana) since iconography lives in the details.
- Uncertain identifications are labelled in the caption, never hidden.

## 4. The yantra home and deity images / यंत्र मुखपृष्ठ

- The yantra stays **line and light**: gold lines on night blue-black. Deity images do not
  sit on the yantra itself, which would clutter it and fight the geometry.
- Hovering or focusing a slot shows a small round **medallion** of that deity's darśana image
  in the centre (the bindu area), with the name. On phone, the medallion appears when a
  layer is opened.
- Bhairava in the bindu: the home page's single hero image, chosen by the owner (see §9).

## 5. Colour, light and texture / वर्ण, प्रकाश और बनावट

| Token | Use | Note |
|---|---|---|
| `--bg-night` | Dark mode background | Warm mask-black, not pure black (#0D0B09); was blue-black until 2026-12-02 (§11) |
| `--bg-ash` | Light mode background | Warm sandstone beige (#EFE6D5), not stark white |
| `--ink` | Body text | High contrast on both backgrounds (WCAG AA minimum) |
| `--sindura` | The single accent: links, active slot, focus | Vermilion; used sparingly |
| `--gold` | Yantra lines, image frames, dividers only | Never for body text; never gradients that look "bling" |
| `--glow` | Radial light behind darśana images | Warm, low opacity |

- **Per-deity colour** is allowed only as a faint tint in the glow, and only when the colour
  comes from a cited dhyāna verse in the research files (e.g. a verse that describes the
  goddess as dark or golden). Otherwise every deity uses the same neutral glow.
- **Texture:** at most a very subtle paper or stone grain on backgrounds. No smoke, flames,
  skulls, blood-red splashes or "dark tantra" effects, even for ugra forms.
- **Images are never altered:** no filters, colour grading, sharpening "enhancement" or AI
  upscaling. Correct only exposure if needed, and note it in the record.

## 6. Typography / अक्षर

- Sanskrit and Hindi: Tiro Devanagari Sanskrit (preferred for verses) or Noto Serif
  Devanagari. Sanskrit verses large, with generous line height (≥ 1.8) so mātrās and
  conjuncts breathe.
- English and IAST: a book serif with complete IAST diacritics (ā ī ū ṛ ṝ ḷ ṅ ñ ṭ ḍ ṇ ś ṣ ṃ ḥ).
- Deity names on hero: Devanāgarī at display size; never all-caps for IAST.
- Sanskrit (source) vs Hindi (translation) must look different: small "सं." / "हि." labels
  and a slightly different weight, because both use Devanāgarī.

## 7. Ornament and motifs / अलंकरण

Allowed, sparingly and drawn as simple line SVG in gold: lotus petal dividers, the toraṇa
frame, yantra rings, a small bindu mark as a bullet or section end, a trident (triśūla) only
as a subtle Bhairava section mark. **Not allowed:** clip-art deities, "Om" stamped on
everything, glitter, animated diyas or bells, sounds, popup blessings.

## 8. Dedication page / समर्पण

A short **Samarpaṇa** page, linked from the footer of every page and from the bhūpura, in the
owner's own words: to whom the site is offered, and why. Optionally opened by a maṅgala
(invocation) verse, **chosen by the owner with its source**, shown like a darśana: centred,
on the dark field, in Devanāgarī with translations. Claude Code must not write this text;
it leaves a visible placeholder until the owner supplies it.

## 9. Accessibility and respect together / सुलभता

- Every image has bilingual alt text that names the deity and describes the form
  ("Kāla Bhairava, standing, four arms, with dog; stone, Karnataka, 12th c.").
- Darśana and gallery work fully by keyboard; the viewing room traps focus and closes with Esc.
- Images are lazy-loaded and served as AVIF/WebP at sensible sizes (astro:assets), so the
  site stays fast on Indian mobile data.
- No image is used as a background behind text.

## 10. Owner's decisions (2026-11-15) / स्वामी के निर्णय

1. **Home page darśana:** real images of **Śrī Baṭuka Bhairava** and **Mā Kālī**, side by
   side in the bindu area of the home page (two medallions in one shrine frame). Images to be
   sourced per `content/images/README.md`.
2. **Dedication:** **nothing composed.** The Samarpaṇa page shows only verses quoted verbatim
   from scripture, each with text, edition, chapter/verse and grade, chosen from the research
   files. No connecting prose in the site's own voice beyond the page title and source lines.
   Candidate verses (Kālī: Devī Māhātmya 7.5; Baṭuka Bhairava: sāttvika dhyāna) are in
   `research/20-dedication-verses.md`, with their grades; use them exactly as given there.
3. **Images:** photographs of the **main temples of each deity**, with the temple's
   identification taken from the research files.
4. **Frame:** a **real yantra ring**, drawn exactly from a yantra described in a cited text
   (e.g. the Baṭuka Bhairava yantra as a named text gives it). The yantra-ring frame is not
   drawn until that source is in `research/`; until then, use a plain single gold circle and
   do not call it a yantra. Current status: `research/21-yantra-source-status.md` (not yet
   sourced).

## 11. Bhairava theme and language switch (owner's request, 2026-12-02) / भैरव थीम और भाषा

1. **Theme:** inspired by a carved black Bhairava mask with gold ornament, resting on warm
   beige (the owner's reference photo; the photo itself is not a site asset). Dark mode is
   mask-black with gold lines and is the **default** when a visitor has made no choice;
   light mode is the sandstone beige. The rules above still hold: gold only for lines,
   frames and ornament (never text), one vermilion accent, no flames, smoke or skulls.
2. **Ornament:** a gold band of hanging loops with a bindu in each, under the header and over
   the footer; a bindu-and-line mark under section headings and in `.divider`; a plain gold
   circle with a bindu beside the site name (not a yantra, §10.4).
3. **Language switch (हिंदी / English) in the header:** sets the language of the interface
   (menus, buttons, labels) and which language comes first in parallel EN/HI text. It never
   hides content (concept §9). Without a stored choice it follows the browser language.
