# Creative Developers — website

Static site: `index.html`, `styles.css`, `script.js`, `assets/`.
No build step — it's ready to upload as-is.

## 1. Connect the enquiry form to Google Sheets (5 minutes)

1. Create a new Google Sheet (any name, e.g. "Creative Developers — Enquiries").
2. In the Sheet, go to **Extensions → Apps Script**.
3. Delete the placeholder code and paste in the contents of `google-apps-script.gs`.
4. Click **Deploy → New deployment**.
   - Click the gear icon next to "Select type" → choose **Web app**.
   - Description: anything, e.g. "Enquiry receiver".
   - Execute as: **Me**.
   - Who has access: **Anyone**.
   - Click **Deploy**, then **Authorize access** and approve the permissions (it's your own script, on your own sheet).
5. Copy the **Web app URL** it gives you (ends in `/exec`).
6. Open `script.js` in this folder and paste that URL into this line near the top:
   ```js
   ```
7. Save. Every form submission will now append a row to a sheet tab named **Enquiries**, with columns: Submitted At, Name, Email, Contact, College Name, Course, Semester, Training Type.

> If you ever edit the form fields, keep the `name="..."` attribute on each input matching a column in `COLUMNS` inside `google-apps-script.gs`, or add a new column there.

## 2. Deploy to Cloudflare Pages

**Option A — drag and drop (fastest, no Git needed)**
1. Go to the Cloudflare dashboard → **Workers & Pages → Create → Pages → Upload assets**.
2. Give the project a name (e.g. `creative-developers`).
3. Drag this whole folder (or a zip of its contents) into the upload area — make sure `index.html` sits at the root, not inside a subfolder.
4. Click **Deploy**. Cloudflare will give you a `*.pages.dev` URL immediately.
5. Optional: **Custom domains** tab → add your own domain (e.g. creativedevelopers.in) and follow the DNS steps shown.

**Option B — via GitHub**
1. Push this folder to a GitHub repo.
2. In Cloudflare Pages, **Create → Pages → Connect to Git**, pick the repo.
3. Build settings: **Framework preset: None**, **Build command: (leave empty)**, **Build output directory: /**.
4. Deploy — future pushes to the repo redeploy automatically.

## 3. Before going live

- [ ] Paste the Apps Script URL into `script.js` (step 1 above) and test-submit the form once.
- [ ] Check the enquiry lands in the Google Sheet.
- [ ] Update the phone number / links in `index.html` if anything changes.
- [ ] If you buy a custom domain, point it at the Pages project from the Custom Domains tab.

## 4. Update website on Github

- git add .
- git commit -m "Updated website"
- git push
