# Lead capture: website -> Google Sheets

Every enquiry from the website (home page form and all 10 property page forms) is saved as one row
in a Google Sheet. Duplicate submissions and bot traffic are filtered automatically.

## One-time setup (about 5 minutes)

1. Create a new Google Sheet (e.g. "SNN Realty Leads").
2. **Extensions > Apps Script**. Delete the sample code and paste the contents of `Code.gs`.
3. Optional: put your email in `NOTIFY_EMAIL` at the top to get an alert for every lead.
4. Pick the function **setup** in the toolbar and click **Run**. Approve the permissions.
   This creates the **Leads** tab with headers, a Status dropdown and formatting.
5. **Deploy > New deployment > Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click Deploy and copy the **Web app URL** (ends with `/exec`).
6. Open the URL in a browser: you should see `{"ok":true,"service":"SNN Realty leads"}`.
7. In the website folder open `assets/config.js` and paste the URL into `leadsEndpoint`. Upload the site.

After editing `Code.gs` later, use **Deploy > Manage deployments > Edit > New version** so the change goes live.

## What is stored

Ref, Received (IST), Name, Phone, Interest, Budget, Property, Message, Source (Home page - contact form / Property page / Brochure download),
Page URL, Referrer, UTM source/medium/campaign, Device, **Status** (New / Contacted / Site visit /
Negotiation / Closed / Not interested) and Notes. Status and Notes are for your team to fill in.

## How it behaves

- **Brochures:** the "Download brochure" button on each property page first asks for name and mobile number, saves the lead (Source = Brochure download, Property = that listing), then starts the PDF download. Returning visitors see their details prefilled and download in one click, and each download is still logged.

- The visitor sees a success card with their reference number and a "Send on WhatsApp for a quick response" button.
- If the visitor's connection fails, the lead is kept in their browser and re-sent automatically on their next page load.
  Retries reuse the same Ref, so the sheet never gets duplicates.
- If `leadsEndpoint` is empty, nothing is saved: the form shows a WhatsApp-only message instead of claiming success.
