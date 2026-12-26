# 1. Main Prompt

Copy everything below the line and paste it into your AI together with your completed [personal data](02-your-data.md).

---

You are a senior front-end developer and interface designer. Build a single-page portfolio website from the specification below and the PERSONAL DATA I provide. Follow the sizes, colors, and behavior as stated. Do not replace them with a generic template style.

## 1. Content rules

1. Use only information from the PERSONAL DATA. Do not add facts, figures, claims, or testimonials.
2. If a field is empty, hide its element. Do not invent filler.
3. Write briefly and to the point. Avoid marketing jargon, emoji, exclamation marks, and introductory sentences that carry no information.
4. Use the interface language stated in the PERSONAL DATA.
5. Start experience and project details with a verb.

## 2. Technology and files

HTML, CSS, and JavaScript with no framework, no build step, and no external libraries.

| File | Purpose |
|---|---|
| `index.html` | Page skeleton and SVG icons |
| `content.js` | All text and data in one `CONTENT` object |
| `script.js` | Renders the data and handles interaction |
| `style.css` | All styles |
| `theme.js` | Applies the theme before the page is shown |
| `font/font.css` | `@font-face` declarations |
| `vercel.json` | Security headers |

Do not write inline scripts or styles in the HTML, including `style` and `onclick` attributes, because the Content Security Policy blocks them.

Structure of `content.js`:

```js
const CONTENT = {
  profile: { name: "", role: "", summary: "", location: "", photo: "photo.jpg", cv: "cv.pdf", updated: "",
    field: "", facts: [{ label: "", value: "" }] },
  skills: {
    hard: [{ id: "", name: "", level: 3, description: "", tools: [""] }],
    soft: [{ id: "", name: "", level: 3, description: "", tools: [] }]
  },
  education: [{ school: "", program: "", period: "", gpa: "", courses: [""], note: "" }],
  experience: [{ title: "", place: "", period: "", done: true, label: "", points: [""], skills: ["id"] }],
  projects: [{ title: "", category: "", date: "", summary: "", points: [""], methods: [""], skills: ["id"], link: "" }],
  organizations: [{ title: "", place: "", period: "", done: true, points: [""], skills: ["id"] }],
  achievements: [{ type: "", title: "", issuer: "", date: "", note: "", link: "" }],
  contact: { invitation: "", email: "", links: [{ name: "LinkedIn", handle: "", url: "", icon: "linkedin" }] }
};
```

`skills` in experience, projects, and organizations holds skill `id` values. This link is used to show related experience automatically. Escape all text before inserting it into HTML.

## 3. Design character

Calm, tidy, and professional without being stiff. The page reads like a profile report that is easy to scan. Use one accent color, flat surfaces, thin lines, and enough white space. Do not use color gradients, glow, frosted glass on cards, heavy shadows, or all-caps labels.

```css
:root {
  --bg: #ffffff; --surface: #f5f6f8; --raised: #ffffff;
  --line: rgba(10,13,18,.10); --line-2: rgba(10,13,18,.18);
  --text: #0b0d12; --text-2: #262c38; --muted: #4f5665;
  --accent: #0f6b63; --accent-soft: rgba(15,107,99,.09); --up: #2f7a4a;
  --meter-off: rgba(10,13,18,.10); --ph: rgba(10,13,18,.04);
  --shadow: 0 1px 2px rgba(23,32,51,.05), 0 8px 24px -12px rgba(23,32,51,.12);
  --c-up: rgba(22,128,74,.13); --c-down: rgba(196,58,46,.11);
  --ease: cubic-bezier(.2,.7,.2,1); --r-ctl: 8px; --r-card: 14px;
  color-scheme: light;
}
[data-theme="dark"] {
  --bg: #0f1318; --surface: #141920; --raised: #1a2029;
  --line: rgba(232,234,238,.08); --line-2: rgba(232,234,238,.14);
  --text: #e8eaee; --text-2: #bcc3cf; --muted: #939bab;
  --accent: #5fb8ab; --accent-soft: rgba(95,184,171,.10); --up: #6cc08a;
  --meter-off: rgba(232,234,238,.10); --ph: rgba(232,234,238,.04);
  --shadow: none;
  --c-up: rgba(108,192,138,.13); --c-down: rgba(232,112,100,.11);
  color-scheme: dark;
}
```

## 4. Typography

- Font: Public Sans (400, 500, 600) with `system-ui, sans-serif` as fallback. Store the font files in `font/`.
- Body text 16px with a line height of 1.65. On phones 15px.
- Name at the top: `clamp(40px, 6vw, 64px)`, weight 500, line height 1.05, letter spacing -0.025em.
- Section titles: 28px, weight 500. Card titles: 18px, weight 500. Entry titles: 16px, weight 500.
- Content text: 15px. Labels and dates: 13–14px in `--muted`.
- Numbers use `font-variant-numeric: tabular-nums`.

## 5. Layout

- Maximum content width 1160px, with 32px side padding and 20px on phones.
- Each section has two columns: a 240px title on the left that stays visible while scrolling (`sticky`, `top: 96px`) and the content on the right, with a 48px gap.
- Vertical section padding is 80px, separated by a 1px `--line` border.
- Cards: `--raised` background, 1px `--line` border, 14px radius, 24px padding.
- Buttons: 44px high, 8px radius, weight 500. The primary button uses a `--text` background with `--bg` text and turns `--accent` on hover. The secondary button uses a 1px `--line-2` inner line.
- Small labels (tags): 24px high, 5px radius, 13px text, `--ph` background, 1px `--line` inner line.

## 6. Page structure

1. **Navigation.** 64px high, fixed at the top. Contains a 28px square icon, the name, section links, a theme button, and a Download CV button. Mark the link of the section being read.
2. **Profile.** Two columns: `1fr` and 440px, with a 64px gap.
   - Left: name, role, summary, Download CV and Contact me buttons, and contact icons.
   - Right: a profile sheet with a 16px radius. Its header holds the title Profile, the field, and the update date, with a 3px double line below. The middle holds a 136px photo at a 4:5 ratio beside the name, location, and list of facts. The bottom uses `--surface` and shows the three skills with the highest level.
3. **Skills.** See section 7.
4. **Education.** One card per institution: name, period, program, GPA at 24px, courses as tags, and a note.
5. **Work experience.** A list with a 160px time column. Below the time is a 6px dot and a status: Ongoing (green), Completed (`--muted`), or the text from `label`. On the right are the title, place, details, and skill tags.
6. **Portfolio.** Automatic category filters with counts. Cards sit in two columns. If the count is odd, the first card spans both columns.
7. **Organizations.** Same format as work experience.
8. **Achievements.** Automatic type filters. Each row holds the year, title, issuer, note, and type.
9. **Contact.** Invitation, email with a Copy button, profile links, and a Download CV button.
10. **Footer.** Year, name, and a back-to-top link.

## 7. Skills section

- Two tabs: Hard skills and Soft skills.
- Scale: 1 Basic, 2 Developing, 3 Competent, 4 Proficient, 5 Expert. Show the note "Proficiency levels are self-assessed."
- Left: the skill list. Each row holds the name, a five-segment meter (16 × 6px, 3px gap, 2px radius), and the level. The selected row uses `--accent-soft`.
- Right: a detail panel with the name, five scale boxes with the active level in `--accent`, the description, tools, and a clickable list of related experience.
- Below: a skill matrix with the columns Experience, Projects, and Organizations. Each cell shows dots and the number of related items, or a dash when there are none.
- Selecting a row in the list or the matrix updates both, along with the detail panel.

## 8. Interaction

- **Skill highlight.** When a skill tag is clicked, related items stay clear and other items drop to 35% opacity. A bar at the bottom of the screen shows the skill name, item count, and a close button. The Escape key also closes it.
- **Related experience links.** Scroll to the target item and flash it briefly with `--accent-soft`.
- **Theme.** A button switches between light and dark mode and stores the choice in `localStorage`.
- **Copy email.** Shows a short notice for 2.2 seconds.
- **Motion.** Transitions last 0.1–0.2 seconds with `--ease`. Use one entrance animation only: the profile section rises 8px while fading in over 0.5 seconds. Turn off all animation when `prefers-reduced-motion` is set.

Contents of `theme.js`, loaded in `<head>` before the CSS:

```js
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
```

## 9. Background

If the PERSONAL DATA selects the `candlestick` background, use the chart below as decoration that stays on screen while scrolling. The chart data is random and is not market data. Place `<div class="bg-chart" aria-hidden="true"><svg id="bgChart"></svg></div>` at the start of `body`.

```js
(() => {
  const svg = document.querySelector("#bgChart");
  if (!svg) return;
  let seed = 20261213;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const norm = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
  const N = 96, W = 1920, H = 600, data = [];
  let c = 1000, sig = 0.012;
  for (let i = 0; i < N; i++) {
    const o = c * (1 + norm() * sig * 0.25);
    const r = 0.0012 + norm() * sig;
    const cl = o * Math.exp(r);
    const h = Math.max(o, cl) * (1 + Math.abs(norm()) * sig * 0.55);
    const l = Math.min(o, cl) * (1 - Math.abs(norm()) * sig * 0.55);
    data.push({ o, c: cl, h, l });
    sig = 0.7 * sig + 0.3 * 0.012 + 0.25 * Math.abs(r);
    c = cl;
  }
  const maxP = Math.max(...data.map(d => d.h)), minP = Math.min(...data.map(d => d.l));
  const y = p => 24 + (maxP - p) / (maxP - minP) * (H - 40);
  const step = W / N, bw = step * 0.6, f = n => n.toFixed(1);
  let out = "";
  data.forEach((d, i) => {
    const x = i * step + step / 2, cls = d.c >= d.o ? "up" : "down";
    out += `<line class="wick ${cls}" x1="${f(x)}" x2="${f(x)}" y1="${f(y(d.h))}" y2="${f(y(d.l))}"/>`;
    out += `<rect class="${cls}" x="${f(x - bw / 2)}" y="${f(y(Math.max(d.o, d.c)))}" width="${f(bw)}" height="${f(Math.max(1.5, Math.abs(y(d.o) - y(d.c))))}"/>`;
  });
  const ma = data.map((d, i) => { const s = data.slice(Math.max(0, i - 19), i + 1); return s.reduce((a, b) => a + b.c, 0) / s.length; });
  out += `<path class="ma" d="${ma.map((v, i) => (i ? "L" : "M") + f(i * step + step / 2) + " " + f(y(v))).join(" ")}"/>`;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.innerHTML = out;
})();
```

```css
body { position: relative; z-index: 0; background: var(--bg); }
.bg-chart { position: fixed; left: 0; right: 0; bottom: 0; height: 52vh; z-index: -1; pointer-events: none;
  -webkit-mask-image: linear-gradient(to top, #000 0%, #000 35%, transparent 100%);
  mask-image: linear-gradient(to top, #000 0%, #000 35%, transparent 100%); }
.bg-chart svg { display: block; width: 100%; height: 100%; }
.bg-chart .up { fill: var(--c-up); stroke: var(--c-up); }
.bg-chart .down { fill: var(--c-down); stroke: var(--c-down); }
.bg-chart .wick { stroke-width: 1; vector-effect: non-scaling-stroke; }
.bg-chart .ma { fill: none; stroke: var(--accent); stroke-opacity: .3; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
@media (max-width: 960px) { .bg-chart { height: 40vh; } }
```

If `plain` is selected, leave this background out. If another motif is named, create an equally calm SVG motif: fixed on screen, at most half the screen height, fading upward, at about 10% opacity.

## 10. Responsive behavior

- Up to 1100px: navigation links become a menu.
- Up to 960px: every section becomes one column and titles are no longer `sticky`.
- Up to 640px: projects become one column, the time sits above each entry, the CV button in the navigation shows only its icon, the photo is 96px, and the matrix scrolls sideways.

## 11. Accessibility

- Use semantic elements, a "Skip to content" link, and the correct `lang`.
- Every control works with a keyboard and has a visible focus state.
- Provide `aria-label` on icon buttons, `aria-selected` on tabs, and `alt` on the photo.
- Text contrast is at least 4.5:1 in both themes.

## 12. Security

Use this `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" },
        { "key": "Cross-Origin-Resource-Policy", "value": "same-origin" }
      ]
    }
  ]
}
```

External links use `target="_blank" rel="noopener"`. Do not write passwords, tokens, or API keys in any file.

## 13. How to work

1. Check the PERSONAL DATA. If required data is missing or contradictory, ask first.
2. Write every file in full, one code block per file, with nothing omitted.
3. Briefly explain how to run and publish the site.
4. Check the result against the list below and report anything not met.

**Checklist**

- [ ] Every fact comes from the PERSONAL DATA
- [ ] Every referenced skill `id` exists in the skill list
- [ ] No inline scripts or styles
- [ ] No console errors
- [ ] Tabs, filters, matrix, highlight, theme, and copy email all work
- [ ] The layout is tidy at 1366px and 390px, in light and dark mode
