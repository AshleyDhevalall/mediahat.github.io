# Brightside Social — Responsive Marketing SPA

A complete static single-page marketing website for an affordable small-business social media management service.

**Stack:** HTML5, CSS3 and vanilla JavaScript.  
**Backend:** None required for the current contact flow.  
**Contact:** Contact form creates a pre-filled WhatsApp message; the visitor reviews and sends it.  
**Brand:** “Brightside Social” is a temporary working name and must be replaced when the final business name is selected.

## 1. Project contents

```text
small-business-marketing-spa/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## 2. Run locally

No Node.js, build tools, database or package installation is required.

### Option A — Open directly

1. Extract the ZIP file.
2. Open the `small-business-marketing-spa` folder.
3. Double-click `index.html`.

### Option B — Run a local web server (recommended)

If Python is installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then browse to:

```text
http://localhost:8000
```

On Windows, `py -m http.server 8000` can be used if `python` is not on PATH.

## 3. Configure WhatsApp before publishing

The WhatsApp number is deliberately a placeholder. The floating WhatsApp button and contact form will show a configuration message until a valid number is added.

1. Open `script.js`.
2. Find:

```javascript
const WHATSAPP_NUMBER = "27XXXXXXXXX";
```

3. Replace it with the business WhatsApp number in international format, using digits only.

For example, a South African number such as `082 123 4567` should be entered as:

```javascript
const WHATSAPP_NUMBER = "27821234567";
```

Do not include `+`, spaces, brackets or hyphens.

The contact form does not send data to a server or save it in a database. It validates the required fields and opens WhatsApp with a pre-filled message. The visitor must review and press Send in WhatsApp.

## 4. Change the temporary business name

The working brand is currently **Brightside Social**.

Update these places when the final business name is chosen:

- `index.html`: document title, meta description, Open Graph title/description, visible logo text, footer and structured data.
- `script.js`: `BUSINESS_NAME`.
- `README.md`: project title and description if desired.

Search the project for `Brightside Social` and `brightside` to find the visible brand references.

The temporary name has not been checked for CIPC, domain or trademark availability.

## 5. Update business details

Before going live, review and update:

- WhatsApp number in `script.js`.
- Business name and brand mark.
- Service area and contact details.
- Package inclusions and prices.
- Any claims about service availability.
- Privacy wording and terms relevant to the final business.

The website currently uses the proposed package pricing:

| Package | Monthly fee | Unique posts |
|---|---:|---:|
| Basic | R499 | 4 |
| Standard | R999 | 8 |
| Premium | R1,499 | 12 |

A single creative published to both Facebook and Instagram counts as one unique post. WhatsApp Status creatives are additional deliverables as described on the pricing cards.

## 6. Contact form behaviour

The contact form collects:

- Name
- Business name
- WhatsApp number
- Preferred package
- Platforms used
- Additional information
- Consent to use the details to respond

On submission, JavaScript builds a WhatsApp message and opens `https://wa.me/` with the message encoded in the URL.

**Important:** This is a client-side contact workflow, not a server-side form submission. The website does not store enquiries. If you later need an enquiry database, email notifications, an admin portal or CRM functionality, add a backend/API and database with appropriate privacy and security controls.

## 7. Deployment options

Because this is a static website, it can be deployed to any static web host or ordinary web hosting account that serves HTML, CSS and JavaScript.

Typical deployment:

1. Choose and register your domain.
2. Purchase hosting if required.
3. Upload `index.html`, `styles.css` and `script.js` to the web root (often `public_html` or `wwwroot`).
4. Confirm that the site loads over HTTPS.
5. Test the menu, anchor links, package selection and WhatsApp contact flow on a phone and desktop.

Do not publish until the WhatsApp number and final business details have been configured.

## 8. Design and accessibility notes

- Responsive layout for desktop, tablet and mobile.
- Mobile navigation menu.
- Semantic page sections and form labels.
- Keyboard-visible focus states.
- Reduced-motion preference support.
- FAQ accordion using native `<details>` elements.
- Scroll-reveal animation with a fallback.
- SEO title, description, Open Graph metadata and basic ProfessionalService structured data.

Google Fonts are loaded from Google Fonts when an internet connection is available. A system sans-serif fallback is defined.

## 9. Important service scope notes

- Paid advertising spend is not included in the monthly packages.
- Advertising budgets are paid by the client directly to Meta.
- Website design/development is not included in the current service offering.
- Social media reach and engagement are not guarantees of sales or new customers.
- Client business assets should remain owned by the client; use delegated permissions rather than asking for personal passwords.

## 10. Pre-launch checklist

- [ ] Confirm final business name and check name/domain/trademark availability.
- [ ] Configure the real WhatsApp Business number.
- [ ] Review all prices and deliverables.
- [ ] Review privacy notice and legal terms for South African requirements.
- [ ] Test form validation and WhatsApp message on a real phone.
- [ ] Test all navigation links on desktop and mobile.
- [ ] Check the site on current Chrome, Edge, Safari and Firefox.
- [ ] Add a privacy notice if analytics or other tracking is introduced.
- [ ] Configure domain and HTTPS.
- [ ] Keep a backup of the final website files.

---

**This is a static front-end website starter, not a hosted website.** You control the files and hosting account.


## Latest update

The homepage now includes a responsive **What We Aim to Do** section covering digital presence, standing out, online promotion, specials and promotions, and reaching potential customers. A navigation link takes visitors directly to this section. The copy avoids guaranteeing sales or new customers.

## Search engine files: robots.txt and sitemap.xml

The project includes two files for search-engine discovery:

- `robots.txt` — allows compliant search-engine crawlers to access the public site.
- `sitemap.xml` — lists the website's homepage for search engines.

### Before publishing

1. Replace `https://www.yourdomain.co.za/` in `sitemap.xml` with your actual public website URL.
2. In `robots.txt`, uncomment the `Sitemap:` line and replace the example domain with your actual domain. For example:
   `Sitemap: https://www.example.co.za/sitemap.xml`
3. Upload both files to the website's root folder, alongside `index.html`, so they are available at:
   - `https://www.yourdomain.co.za/robots.txt`
   - `https://www.yourdomain.co.za/sitemap.xml`
4. Submit the sitemap URL in Google Search Console after verifying ownership of your domain.

These files help search engines discover the site. They do not guarantee indexing or higher rankings. `robots.txt` is public guidance for compliant crawlers, not a security feature; do not use it to protect private files or pages.
