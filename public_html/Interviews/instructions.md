# Page Creation Instructions (URL or JD Based)

Use this guide whenever a new **URL** or **Job Description (JD)** is provided.

> **Reference implementation:** `quest-diagnostics.html` — every new page must match this style exactly.

---

## Goal
Create a polished, modern, dark-theme HTML page with:
- Glassmorphism frosted-glass cards and panels
- Ambient glowing orb backgrounds
- Sticky top navigation with quick-jump chips
- Hero section with badge, gradient heading, and meta chips
- Info card grid for company overview and JD breakdown
- Tech tag pills (colour-coded per domain)
- Categorised accordion Q&A sections with numbered question chips
- "Back to Hub" link in nav and footer
- Fully responsive (mobile + desktop)

---

## Input Types

### 1) If user gives a URL
1. Crawl the provided URL thoroughly.
2. Recursively fetch relevant internal links (About, Services, Contact, Careers, Reports, Policies, Insights, etc.).
3. Extract complete, factual details.
4. Build:
   - Company overview info cards
   - Summary section(s)
   - Categorised accordion Q&A bank

### 2) If user gives a JD (Job Description)
1. Extract role title, company, responsibilities, skills, tools, qualifications, location, experience.
2. Build:
   - Company overview section (crawl URL if provided alongside JD)
   - JD breakdown info cards
   - Tech tag pills grouped by domain
   - Categorised accordion Q&A — one `<section>` per technology/topic area

---

## Mandatory Design Standard

### CSS Variables (copy exactly)
```css
:root {
  --bg: #060914;
  --bg-2: #0d1324;
  --glass: rgba(255,255,255,0.04);
  --glass-hover: rgba(255,255,255,0.07);
  --glass-border: rgba(255,255,255,0.08);
  --accent: #00b4d8;       /* primary accent — adjust per company brand */
  --accent-2: #90e0ef;
  --accent-3: #ff6b6b;
  --green: #06d6a0;
  --yellow: #ffd166;
  --purple: #a78bfa;
  --pink: #f472b6;
  --orange: #fb923c;
  --text: #e8eaf6;
  --muted: #8892b0;
}
```
> Adjust `--accent` and `--accent-2` to loosely match the company's brand colour.

### Background
- Two fixed `body::before` / `body::after` pseudo-elements
- `border-radius: 50%`, `filter: blur(130px)`, `opacity: 0.12`
- One orb top-left (accent colour), one orb bottom-right (purple/secondary)

### Navigation (Sticky)
```
[← Back]   [Company Name — Role Title]   [chip] [chip] [chip]...
```
- `position: sticky; top: 0; z-index: 100`
- `backdrop-filter: blur(18px)` + semi-transparent dark background
- Each chip is an `<a href="#section-id">` anchor link
- "← Back" links to `interview.html`

### Hero Section
- `.hero-badge` — pill with emoji + "Interview Prep — Company Name"
- `<h1>` — gradient text (`linear-gradient(135deg, #fff 40%, var(--accent-2))`) with `-webkit-background-clip: text`
- `.hero-sub` — muted subtitle paragraph
- `.hero-meta` — row of `.meta-chip` pills showing: Company, Location, Role, Platform, Key Tech

### Info Cards Grid
- CSS Grid: `repeat(auto-fill, minmax(260px, 1fr))`, gap `18px`
- Each card: `background: var(--glass)`, `border: 1px solid var(--glass-border)`, `border-radius: 16px`, `backdrop-filter: blur(12px)`
- Hover: `translateY(-3px)` + `border-color: rgba(accent, 0.3)`
- Card `<h3>` label: `0.82rem`, uppercase, muted colour
- Card content: `<p>` or `<ul>` with `▹` bullet markers in accent colour

### Tech Tag Pills
```html
<span class="tag" style="color:#00b4d8; border-color:rgba(0,180,216,0.4)">Azure</span>
```
- `border-radius: 999px`, `padding: 5px 12px`, `font-size: 0.75rem`
- Each tag coloured to match its domain (see colour map below)

### Section Titles
```html
<div class="section-title">
  <div class="icon" style="background: linear-gradient(135deg, COLOR1, COLOR2)">EMOJI</div>
  Section Name
</div>
```
- Bottom border: `1px solid var(--glass-border)`
- Icon: `34×34px`, `border-radius: 9px`

### Q&A Accordion
- Use native `<details>` / `<summary>` (no JS library needed)
- `<summary>` layout: `[.q-num chip] [question text] [chevron SVG]`
- `.q-num`: `26×26px` pill with gradient background — **colour-coded per category** (see map below)
- Chevron rotates `180deg` when `details[open]`
- Answer (`div.answer`): `padding-left: 58px`, muted text, `<ul>` with `▸` bullets, inline `<code>` tags styled with accent border
- **One `<details>` group per technology category** wrapped in a `.qa-group` with a `.qa-group-title` sub-heading

### Q&A Category Colour Map
| Category | Gradient | Accent colour |
|---|---|---|
| Company / Role Fit | `#60a5fa → #2563eb` | `#60a5fa` |
| Cloud (Azure) | `#00b4d8 → #0077b6` | `#00b4d8` |
| IaC (Terraform) | `#a78bfa → #7c3aed` | `#a78bfa` |
| Containers / K8s | `#06d6a0 → #059669` | `#06d6a0` |
| Agentic AI | `#f472b6 → #db2777` | `#f472b6` |
| CI/CD | `#fb923c → #ea580c` | `#fb923c` |
| Scripting (Python) | `#ffd166 → #d97706` | `#ffd166` |
| DevSecOps | `#ff6b6b → #dc2626` | `#ff6b6b` |
| HR / Behavioural | `#34d399 → #059669` | `#34d399` |
> Add new rows for new categories. Always assign a distinct colour.

### Footer
```html
<footer>
  Company — Role &nbsp;|&nbsp;
  <a href="interview.html" style="color:var(--accent-2);text-decoration:none">← Back to Hub</a>
</footer>
```

### JavaScript (accordion UX)
Add this at the bottom of every page — closes sibling `<details>` when one opens:
```js
document.querySelectorAll('details').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) {
      const group = d.closest('.qa-group');
      if (group) {
        group.querySelectorAll('details').forEach(other => {
          if (other !== d) other.removeAttribute('open');
        });
      }
    }
  });
});
```

---

## Page Structure (always follow this order)

1. `<nav>` — sticky, back link + company name + section chips
2. `<div class="hero">` — badge, h1, subtitle, meta chips
3. `<section>` — Company Overview (info card grid)
4. `<section>` — JD Breakdown (info card grid + tech tag pills)
5. `<section>` × N — One per Q&A category (accordion groups)
6. `<footer>` — company name + back link

---

## Content Quality Rules
- Keep content factual and tied to source data.
- If something cannot be extracted, mention it as a note.
- Do not invent company facts.
- Keep language clear, premium, and professional.
- Answers should use STAR format for behavioural questions.
- Answers should use bullet lists with `<strong>` labels for technical questions.
- Use `<code>` inline for commands, tool names, and config keys.

---

## File Naming Convention
Use lowercase, hyphenated company name:
- `company-name.html` (e.g., `quest-diagnostics.html`, `loreal.html`)

## interview.html — Adding a New Card
After creating the page, add a card to `interview.html` inside `#cardGrid`, before the `<!-- Add more -->` comment:
```html
<a class="card" href="company-name.html" data-name="company name">
  <div class="card-icon">EMOJI</div>
  <div class="card-company">Company Name</div>
  <div class="card-desc">Role — Key technologies covered.</div>
  <div class="card-arrow">Open page <span>→</span></div>
</a>
```

---

## Reusable Prompt Template
> "Using the design standard in `instructions.md` (reference: `quest-diagnostics.html`), create a new interview prep page for [Company] — [Role]. URL: [URL]. JD: [paste JD]. Categorise Q&A by technology domain. File name: `company-name.html`. Add a card to `interview.html`."

---

## Pages Built So Far
| File | Company | Role |
|---|---|---|
| `two-circles.html` | Two Circles | (website details + mock Q&A) |
| `quest-diagnostics.html` | Quest Diagnostics | Senior DevOps Engineer |
