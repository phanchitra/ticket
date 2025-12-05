# ❓ FAQ & Troubleshooting

## 🔧 Common Issues & Solutions

### 1. "Script authorization required"

**Problem:** When you first run the script, Google asks for permissions.

**Solution:**
1. Click "Review Permissions"
2. Choose your Google account
3. Click "Advanced" (if you see a warning)
4. Click "Go to [Project Name] (unsafe)"
5. Click "Allow"

**Why this happens:** Google wants to confirm you trust the script to send emails and access your sheets.

---

### 2. Emails not being sent

**Possible Causes:**

#### A. Gmail Daily Limit Reached
- **Free Gmail:** 100 emails/day
- **Google Workspace:** 1,500 emails/day

**Solution:** Wait 24 hours or upgrade to Google Workspace

#### B. Trigger Not Set Up
**Check:**
1. Apps Script → Triggers (clock icon)
2. Should see: `onFormSubmit` → From spreadsheet → On form submit

**Fix:** Delete and recreate the trigger

#### C. Script Error
**Check:**
1. Apps Script → Executions (list icon)
2. Look for red error messages

**Fix:** Check the error message and fix the code

---

### 3. QR Code not generating

**Problem:** QR Code URL column is empty or shows error.

**Solutions:**

#### Option 1: Check Internet Connection
The script needs internet to generate QR codes.

#### Option 2: Use Alternative QR API
Replace in script:
```javascript
// Current
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${qrData}`;

// Alternative 1
const qrCodeUrl = `https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=${qrData}`;

// Alternative 2
const qrCodeUrl = `https://quickchart.io/qr?text=${qrData}&size=300`;
```

---

### 4. Duplicate Ticket IDs

**Problem:** Two people get the same Ticket ID.

**Cause:** Multiple form submissions at exact same time.

**Solution:** Add random component:
```javascript
function generateTicketId(rowNumber) {
  const now = new Date();
  const dateStr = now.getFullYear() + 
                  String(now.getMonth() + 1).padStart(2, '0') + 
                  String(now.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000);
  return "TKT-" + dateStr + "-" + String(rowNumber).padStart(4, '0') + "-" + random;
}
```

---

### 5. Email goes to spam

**Problem:** Ticket emails land in spam folder.

**Solutions:**

#### A. Add to Contacts
Ask recipients to add your email to contacts.

#### B. Improve Email Content
- Remove excessive links
- Don't use ALL CAPS in subject
- Include unsubscribe option
- Use proper HTML structure

#### C. Use Custom Domain
If you have Google Workspace, send from your domain (e.g., tickets@yourdomain.com)

---

### 6. Form not linking to Sheet

**Problem:** Responses not appearing in Google Sheet.

**Solution:**
1. In form, click "Responses" tab
2. Click the 3 dots (⋮)
3. Click "Select response destination"
4. Choose existing sheet or create new one

---

### 7. Script runs but nothing happens

**Problem:** Script executes but no Ticket ID or email.

**Check:**

#### A. Column Numbers Match
Make sure your form questions are in the same order as the script expects:
```javascript
const fullName = e.values[1];  // Column B
const email = e.values[4];     // Column E
// etc.
```

**Fix:** Adjust column numbers in script to match your form.

#### B. Sheet Name
Script works on the active sheet. Make sure you're on the correct sheet.

---

### 8. QR Code doesn't scan

**Problem:** QR code image appears but won't scan.

**Solutions:**

#### A. Increase Size
```javascript
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${qrData}`;
```

#### B. Reduce Data
Too much data makes QR code complex:
```javascript
// Simpler version
const qrData = encodeURIComponent(`${ticketId}|${fullName}`);
```

#### C. Test with Different Apps
Try multiple QR scanner apps.

---

## 💡 Frequently Asked Questions

### Q: Can I use this for paid events?

**A:** Yes! But you'll need to:
1. Add payment integration (Stripe, PayPal)
2. Only send ticket after payment confirmed
3. Add payment status column to sheet

**Simple Payment Flow:**
1. Form → Payment page
2. Payment success → Webhook → Apps Script
3. Script sends ticket

---

### Q: How do I limit registrations?

**A:** Two methods:

#### Method 1: Form Settings
1. Form → Settings (gear icon)
2. Responses → "Limit to X responses"

#### Method 2: Script Check
```javascript
function onFormSubmit(e) {
  const sheet = e.source.getActiveSheet();
  const totalRows = sheet.getLastRow();
  
  if (totalRows > 100) { // Max 100 tickets
    // Send "sold out" email instead
    MailApp.sendEmail(email, "Event Sold Out", "Sorry, all tickets are sold.");
    return;
  }
  
  // Continue with normal ticket generation...
}
```

---

### Q: Can I edit ticket after sending?

**A:** Yes!

1. Edit the row in Google Sheet
2. Delete the "Email Status" cell
3. Manually run the script or re-submit form
4. New ticket will be sent

---

### Q: How do I resend a ticket?

**A:** Three methods:

#### Method 1: Clear Status
1. Find the row in Sheet
2. Delete "✅ Sent" from Email Status column
3. Script will auto-res on next form submit

#### Method 2: Manual Function
Add this to script:
```javascript
function resendTicket(row) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getRange(row, 1, 1, 17).getValues()[0];
  
  // Extract data and send email
  // (copy logic from onFormSubmit)
}
```

#### Method 3: Test Function
Use the `testTicketGeneration()` function with real data.

---

### Q: Can I add multiple events to one form?

**A:** Yes! Use the "Event Selection" dropdown:
- Main Event
- Workshop A
- Workshop B
- VIP Dinner
- etc.

Each gets a unique ticket with event name included.

---

### Q: How do I check in attendees?

**A:** Three options:

#### Option 1: Manual Check
1. Scan QR code with phone
2. Check Ticket ID against Sheet
3. Mark as "Checked In" in new column

#### Option 2: Google Form for Check-in
1. Create second form: "Check-in"
2. Field: Ticket ID
3. Links to same Sheet
4. Apps Script marks as checked in

#### Option 3: Third-party App
Use QR scanner apps that can:
- Scan QR
- Send to webhook
- Update Google Sheet

---

### Q: Can I customize email per ticket type?

**A:** Yes! Add conditional logic:

```javascript
function sendTicketEmail(data) {
  let emailTemplate;
  
  if (data.ticketType === "VIP") {
    emailTemplate = getVIPTemplate(data);
  } else if (data.ticketType === "Regular") {
    emailTemplate = getRegularTemplate(data);
  } else {
    emailTemplate = getDefaultTemplate(data);
  }
  
  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    htmlBody: emailTemplate
  });
}
```

---

### Q: How do I export all tickets as PDF?

**A:** 

#### Method 1: Google Sheets
1. File → Download → PDF
2. Choose "Current sheet"
3. Orientation: Landscape

#### Method 2: Apps Script
```javascript
function exportToPDF() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getActiveSheet();
  const url = ss.getUrl();
  
  const exportUrl = url.replace(/\/edit.*$/, '') + 
    '/export?exportFormat=pdf&format=pdf' +
    '&size=A4&portrait=false&fitw=true' +
    '&sheetnames=false&printtitle=false' +
    '&pagenumbers=false&gridlines=false' +
    '&fzr=false&gid=' + sheet.getSheetId();
  
  Logger.log(exportUrl);
  // Open this URL to download PDF
}
```

---

### Q: Can I send tickets in other languages?

**A:** Yes! Just translate the email template:

```javascript
// Spanish example
const subject = `🎟️ Tu Boleto de Evento - ${data.ticketId}`;
const htmlBody = `
  <h1>🎉 BOLETO DE EVENTO</h1>
  <div class="ticket-id">${data.ticketId}</div>
  <!-- Rest of template in Spanish -->
`;
```

---

### Q: How do I handle refunds/cancellations?

**A:** Add a status column:

1. Add "Status" column to Sheet
2. Values: Active, Cancelled, Refunded
3. Script checks status before sending:

```javascript
function onFormSubmit(e) {
  // ... existing code ...
  
  const status = "Active"; // Default
  sheet.getRange(row, 18).setValue(status);
  
  // Only send if Active
  if (status === "Active") {
    sendTicketEmail(data);
  }
}
```

---

### Q: Can I integrate with my website?

**A:** Yes! Embed the form:

```html
<iframe src="YOUR_FORM_URL" 
        width="640" 
        height="800" 
        frameborder="0" 
        marginheight="0" 
        marginwidth="0">
  Loading…
</iframe>
```

Or use Google Forms API for custom integration.

---

### Q: How do I backup my data?

**A:** Three methods:

#### Method 1: Auto-backup
```javascript
function backupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getActiveSheet();
  const backup = ss.copy("Backup - " + new Date().toDateString());
  Logger.log("Backup created: " + backup.getUrl());
}

// Set up daily trigger for this function
```

#### Method 2: Manual Download
File → Download → Excel (.xlsx)

#### Method 3: Google Drive Sync
Sheet automatically saves to Google Drive.

---

### Q: What's the maximum number of tickets?

**A:** Limits:

- **Google Forms:** Unlimited responses
- **Google Sheets:** 10 million cells (about 100,000 rows with 100 columns)
- **Apps Script:** 6 min execution time per run
- **Email:** 100/day (free) or 1,500/day (Workspace)

**For large events (1000+ attendees):**
- Use Google Workspace
- Consider batch email sending
- Use external email service (SendGrid, Mailgun)

---

### Q: Can I sell tickets through this?

**A:** Not directly, but you can integrate:

1. **Stripe:** Add payment link in form
2. **PayPal:** Use PayPal buttons
3. **Razorpay:** For India
4. **Square:** For US

**Flow:**
Form → Payment → Webhook → Apps Script → Send Ticket

---

### Q: How do I prevent duplicate registrations?

**A:** Form Settings:

1. Settings → Responses
2. ✅ "Limit to 1 response"
3. ✅ "Collect email addresses"

This prevents same email from registering twice.

---

### Q: Can I add a waitlist?

**A:** Yes! Add logic:

```javascript
function onFormSubmit(e) {
  const sheet = e.source.getActiveSheet();
  const totalRows = sheet.getLastRow();
  const maxTickets = 100;
  
  if (totalRows <= maxTickets) {
    // Send ticket
    sendTicketEmail(data);
    sheet.getRange(row, 18).setValue("Confirmed");
  } else {
    // Add to waitlist
    sendWaitlistEmail(data);
    sheet.getRange(row, 18).setValue("Waitlist");
  }
}
```

---

## 🆘 Still Need Help?

### Debug Checklist

- [ ] Form is linked to Sheet
- [ ] Script is saved in Apps Script
- [ ] Trigger is set up correctly
- [ ] Script is authorized
- [ ] Column numbers match form order
- [ ] Email address is valid
- [ ] Internet connection is working
- [ ] No Gmail quota exceeded
- [ ] QR API is accessible

### Get Support

1. **Check Logs:** Apps Script → View → Logs
2. **Check Executions:** Apps Script → Executions
3. **Test Function:** Run `testTicketGeneration()`
4. **Google Support:** [Apps Script Help](https://support.google.com/apps-script)

---

## 📚 Additional Resources

- [Google Forms Help](https://support.google.com/docs/topic/9055404)
- [Apps Script Documentation](https://developers.google.com/apps-script)
- [QR Code API Docs](https://goqr.me/api/)
- [HTML Email Best Practices](https://www.campaignmonitor.com/dev-resources/)