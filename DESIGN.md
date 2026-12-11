# Real Estate — Architectural plan for property operations

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Real Estate และใช้ visual world เฉพาะของ vertical นี้: drafting white / plan ink / moss

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง


## Identity (round 2, 2026-12-11)

Own mark, header, nav, button, heading style and hero drawing, so the site no longer shares the agency number box, nav, button and the repeated heading style.

Split from the industrial field manual (both were beige + rust + typewriter labels + dark number box). This site changed, as the one that fitted that look less:
- **Palette**: drafting white `#fbfaf6`, plan ink `#1b1d1a`, one moss accent `#4e6124` (6.57:1 on the page, 5.86:1 on the panel), sage panel `#eceee4`, muted `#545a50` (6.8:1). Table below updated.
- **Type**: heavy Noto Sans Thai for h1/h2 (no serif); labels are spaced sans capitals (`--mono` points at the sans face on the home page), no typewriter labels. The square background grid is gone; walls are 6px black.
- **Shape language**: the arch and the door swing — arched moss button (doorway), arched readiness card, round room bubbles for tags and nav numbers, door-swing marks on the scope sub-rooms.
- **Mark**: a key plan (quadrant circle, one moss quadrant, north arrow), `components/site-mark.tsx`, also on service pages and in the footer.
- **Nav**: pill room tags with a black number bubble (03 / 05 / ↗). **Footer**: a plan legend (wall / door / window) above the links.
- **Headings**: the problem heading carries a moss dimension line with end ticks.
- **Hero artifact**: `components/floor-plan.tsx`, a real plan drawing: poché walls, partitions, windows, door swings, stair, furniture outlines, column grid A–C, section mark, north arrow, a scale bar without figures; rooms DATA / ASSET / OPS. Decorative, `aria-hidden`.

## Signature artifact

A property operating map, not brokerage and not a return guarantee.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ locked / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#fbfaf6` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#eceee4` | panel (`--panel`) |
| `--color-fg` | `#1b1d1a` | ตัวอักษรหลัก (`--ink`) 16.25:1 บนพื้นหลัง |
| `--color-fg-muted` | `#545a50` | ตัวอักษรรอง (`--muted`) 6.80:1 บนพื้นหลัง, 6.06:1 บน panel |
| `--color-accent` | `#4e6124` | สีเน้น (`--accent`) 6.57:1 บนพื้นหลัง |
| `--color-accent-fg` | `#fbfaf6` | ตัวอักษรบนพื้นสีเน้น 6.57:1 (ปุ่มหลักหน้าแรก) |
| `--color-border` | `#c4c8bb` | เส้น (`--line`) |
| `--color-focus` | `#1b1d1a` | focus ring ใช้ `--ink` ตาม ux-floor.css, 16.25:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี

## Page structure

หน้าแรกเป็นแปลนพื้น (floor plan) แผ่นเดียว: วงกลม grid A–D และเส้นบอกระยะด้านบน แล้วทุก section เป็นห้องที่มีผนัง 3px และช่องประตูพร้อมเส้นวงสวิง บนพื้นตาราง grid จาง ๆ

- title bar: แบรนด์ซ้าย "SHEET A-11 · FLOOR PLAN" กลาง เมนูขวา
- 01 ENTRY (#top): promise, thesis, CTA, สถานะ, fit, ลิงก์ service page; artifact แปลน DATA/ASSET/OPS เป็น key plan
- 02 DATA: โจทย์ (h2 + problem) และ room schedule ของ buyer / offer / สถานะ
- 03 ASSET (#offer): offer, offerDetail, scope เป็นห้องย่อย 2×2 (03.1–03.4) มีผนังกั้น, asset และ fit เป็น plan notes
- 04 OPS (#flow): flow diagram เต็มความกว้าง
- 05 ACCESS (#readiness): ข้อความซ้าย กล่อง readiness ขวา
- เดสก์ท็อป DATA กับ ASSET อยู่ข้างกันใต้ ENTRY; ต่ำกว่า 1000px ห้องเรียงลงทีละห้อง ผนังและประตูยังอยู่
