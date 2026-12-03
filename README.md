# Kollam 2028 – interest website

- `index.html` – landing page (about Kollam, activities, budget, share QR code)
- `register.html` – registration form (group size → name, email, phone for each person)
- `styles.css`, `qrcode.js` – styling and QR generator (no outside services)
- `config.js` – the two settings you edit
- `apps-script.gs` – saves sign-ups into your Google Sheet

## 1. Host it free on GitHub Pages
1. Create a public repo `kollam-2027` and upload all files (or push this folder).
2. Repo **Settings → Pages → Source: Deploy from a branch → main / (root)** → Save.
3. After about a minute the site is live at `https://<your-username>.github.io/kollam-2027/`.

(Alternative: drag the folder onto https://app.netlify.com/drop and sign in to keep it.)

## 2. Collect sign-ups in a Google Sheet
1. Create a Google Sheet. **Extensions → Apps Script**, paste `apps-script.gs`, save.
2. **Deploy → New deployment → Web app** · Execute as **Me** · Who has access **Anyone** → Deploy, authorise.
3. Copy the web-app URL (ends in `/exec`) into `FORM_ENDPOINT` in `config.js` and upload again.

## 3. QR code
The QR code at the bottom of the home page points at `register.html` on whatever address the site
is served from. Screenshot or print it. Set `SITE_URL` in `config.js` only if you use a custom domain.
