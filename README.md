# Location de Voiture à Sousse — Website

Premium, fully responsive car-rental website (French) for **Location de Voiture à Sousse**.
Plain HTML5 + CSS3 + JavaScript — **no build step, no framework, no external dependencies** (fonts are self-hosted, so it works offline too).

```
location-voiture-sousse/
├── index.html            # Page structure, SEO tags, structured data
├── css/style.css         # All styles (design tokens at the top, in :root)
├── js/vehicles.js        # THE CATALOGUE: the 8 vehicles, photos and technical sheets (edit here)
├── js/script.js          # Showroom, dialog, forms, animations (reads js/vehicles.js)
├── assets/
│   ├── images/
│   │   ├── vehicles/     # <slug>.webp (1200×620, transparent) + <slug>-thumb.webp (480×248)
│   │   ├── hero/         # Hero cars + coastline backdrop
│   │   └── social/       # og-image.jpg (link preview)
│   ├── fonts/            # Montserrat + Great Vibes (self-hosted .woff2)
│   ├── icons/            # Favicon + Apple touch icon
│   └── logo/             # logo.svg, logo-mark.svg
└── README.md
```

---

## 1. Launch it locally

**Option A — double-click.** Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari). Everything works from the file system.

**Option B — local server** (closest to a real hosting environment):

```bash
cd location-voiture-sousse
python3 -m http.server 8080      # then open http://localhost:8080
# or:  npx serve .
```

---

## 2. Publish it online

The site is 100 % static, so any static host works. The easiest options:

### Netlify Drop (fastest, free, ~1 minute)
1. Go to <https://app.netlify.com/drop>.
2. Drag the **`location-voiture-sousse` folder** (not the zip) onto the page.
3. You get a live `https://something.netlify.app` URL immediately. Rename it in *Site settings → Change site name*.
4. Custom domain: *Domain management → Add a domain*, then follow the DNS instructions.

### Cloudflare Pages / GitHub Pages (free)
- **Cloudflare Pages:** *Workers & Pages → Create → Pages → Upload assets* → upload the folder.
- **GitHub Pages:** push the folder contents to a repository, then *Settings → Pages → Deploy from branch → `main` / root*.

### Classic web hosting (cPanel / FTP / OVH / o2switch…)
Upload **the contents** of the folder (so `index.html` sits at the root, usually `public_html/`) with FTP or the host's File Manager. Enable HTTPS (Let's Encrypt) in the control panel.

### After publishing — 5-minute checklist
1. **Social preview URL.** In `index.html`, change `og:image` to an absolute URL, e.g.
   `https://your-domain.tn/assets/images/social/og-image.jpg`. Also add
   `<link rel="canonical" href="https://your-domain.tn/">` in the `<head>`.
2. Open the site on a real phone and send yourself a test booking request (WhatsApp should open with the message pre-filled).
3. Create / claim a **Google Business Profile** for the agency (Slim Centre, Bureau N°30, Avenue Taha Houssien, Sousse) and add the website URL — this is the single biggest local-SEO win.
4. Submit the site in **Google Search Console**.

---

## 3. How the main features work

| Feature | Details |
|---|---|
| **Interactive showroom** | Selecting a vehicle animates the new car in from the **left** when its number is lower than the current one (or with the ◀ arrow) and from the **right** otherwise (▶ arrow), while the previous one exits to the opposite side, with a parallax ghost title, a light streak, and staggered text transitions (Web Animations API + CSS transforms). Works with arrows, thumbnails, keyboard `←/→` and touch **swipe**. |
| **Vehicle sheet** | "Découvrir le véhicule" opens an accessible `<dialog>` (Esc / backdrop / ✕ to close) with the photo gallery (when a car has several photos, e.g. i30 Fastback) and the full technical sheet when it is available in `js/vehicles.js`. |
| **Booking form** | Validates name, phone (8–15 digits), vehicle, dates (not in the past, return ≥ pick-up) and pick-up place, then opens `https://wa.me/21624881588?text=…` with a properly URL-encoded French message. It is explicitly a *reservation inquiry*, never a confirmed booking. |
| **Booking by e-mail** | The "Envoyer par e-mail" button opens a **Gmail compose window in a new tab** (`https://mail.google.com/mail/?view=cm&fs=1&to=…&su=…&body=…`), addressed to the agency, with subject `Demande de location – <car name>` and a pre-filled body (car, dates, pick-up place, name, phone, optional customer e-mail, message). Nothing is sent automatically: the visitor reviews it and clicks Send in Gmail. If the browser blocks the new tab, it falls back to a standard `mailto:` link; a status message also offers both links. No backend, no third-party service. |
| **Contact form** | Sends via WhatsApp **or** opens a pre-filled Gmail compose tab (same `mailto:` fallback). |
| **Accessibility** | Semantic HTML, skip link, focus styles, ARIA labels/live regions, keyboard-operable carousel, and `prefers-reduced-motion` support (animations become simple fades). |
| **No-JS fallback** | Content stays readable without JavaScript (animations simply don't run). |

---

## 4. Editing content

- **Phone / WhatsApp / e-mail:** search for `21624881588`, `+216 24 881 588` and `locationvoituresousse@gmail.com` in `index.html`, and for `WHATSAPP_NUMBER` / `AGENCY_EMAIL` at the top of `js/script.js`.
- **Colors:** `:root` variables at the top of `css/style.css` (`--navy`, `--gold`, …).
- **Vehicle information / photos / technical sheets:** everything lives in `js/vehicles.js`. The showroom, thumbnails, counter, booking `<select>`, dialog and WhatsApp messages are all generated from it — nothing else to touch.
- **Add or remove a vehicle:** add/remove one object in the `VEHICLES` array (+ its two images in `assets/images/vehicles/`, named `<slug>.webp` and `<slug>-thumb.webp`). Keep the thumbnail grid in mind: it shows 8 columns on desktop and becomes a swipeable row on smaller screens, so more than 8 cars still works.
- **Add a technical sheet to a car that only has the *"sur demande"* notice:** replace `sheet: null` with a list of `rows('Section title', [['Label','Value'], …])` (key/value tables) and `list('Section title', ['item', …])` (bullet lists), as done for the Hyundai i20. Also fill `gearbox`, `seats` and `availability` so the four summary tiles show the car's data. Use `~` for a non-breaking space in numbers (`4~040 mm`).
- **Add a second photo to a car:** add another `photo('slug-2', 'alt text')` to its `images` array — the gallery appears automatically in the dialog.

### Content that was deliberately *not* invented
- **No prices and no deposit amount** — the site only says that rates are communicated according to rental duration and conditions, and that a mandatory, fully refundable deposit is requested.
- **Technical sheets only where provided.** Full sheets exist for the Hyundai i20 and Renault Clio; the Kia Picanto sheet is partial (general, engine, transmission, dimensions, performance, consumption — no safety/equipment lists). Hyundai Bayon, Volkswagen T-Cross, Hyundai i30 Fastback, Citroën C3 and Dacia Logan only show what their name states (version and engine) plus *"fiche technique communiquée sur demande"* with a WhatsApp button. Nothing was guessed.
- **No unsupported claims** (no "lowest price", no "24/7").

---

## 5. Photos

The 9 supplied photographs are used directly (nothing downloaded or generated): each car is cropped to its own bounding box, fitted on a common 1200×620 transparent canvas (so all cards have identical proportions, original colours untouched) and exported as WebP with a 480×248 thumbnail. Photo ↔ vehicle matching was verified visually (model, colour, plate text): Picanto, i20, Clio, Bayon (blue, black roof), T-Cross (white), C3 (light blue), Logan (black), and **two photos of the i30 Fastback** (light grey = main photo, black = 2nd photo of the gallery).

To replace a photo, keep the same file name and size ratio (≈ 1200×620, transparent background).

---

## 6. Browser support
Latest Chrome, Edge, Firefox and Safari (desktop, iOS, Android). Uses CSS `translate`/`scale` properties, `<dialog>`, `IntersectionObserver` and the Web Animations API (all widely supported).

© Location de Voiture à Sousse.
