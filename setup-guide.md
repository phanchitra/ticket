# 🎟️ Automated Ticket Registration System

## 📋 What This System Does

1. **Collects attendee information** via Google Form
2. **Auto-generates** unique Ticket ID
3. **Creates QR code** for each ticket
4. **Assigns** Role and Entry Type
5. **Sends email** with ticket PDF/image

---

## 🚀 Quick Setup (15 minutes)

### Step 1: Create Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Click **"+ Blank"** to create new form
3. Copy the form structure from `form-structure.txt`

### Step 2: Link to Google Sheets

1. In your form, click **"Responses"** tab
2. Click the **Google Sheets icon** (green)
3. Create new spreadsheet named "Ticket Registrations"

### Step 3: Add Automation Script

1. Open the Google Sheet
2. Click **Extensions → Apps Script**
3. Delete any existing code
4. Copy-paste code from `automation-script.gs`
5. Click **Save** (disk icon)
6. Click **Run** → Select `onFormSubmit`
7. **Authorize** the script (click "Review Permissions")

### Step 4: Set Up Trigger

1. In Apps Script, click **Triggers** (clock icon on left)
2. Click **"+ Add Trigger"**
3. Settings:
   - Function: `onFormSubmit`
   - Event source: `From spreadsheet`
   - Event type: `On form submit`
4. Click **Save**

### Step 5: Test It!

1. Fill out your form with test data
2. Check the Google Sheet - new columns should appear:
   - Ticket ID
   - QR Code URL
   - Status
3. Check your email for the ticket!

---

## 📧 Email Configuration

The script sends emails from your Gmail account. To customize:

1. Open `automation-script.gs`
2. Find the `sendTicketEmail()` function
3. Edit the email template (HTML section)
4. Change colors, logo, text as needed

---

## 🎨 Customization Options

### Change Ticket ID Format
```javascript
// Current: TKT-20250105-001
// Change prefix in generateTicketId() function
const ticketId = "EVENT-" + dateStr + "-" + String(rowNum).padStart(4, '0');
```

### Add More Roles
Edit the form dropdown options:
- Participant
- Staff
- Media
- Volunteer
- Performer
- Speaker
- Sponsor

### Modify Entry Types
- Day 1 Only
- Day 2 Only
- Full Event Pass
- VIP All Access

---

## 🔧 Troubleshooting

**Emails not sending?**
- Check script authorization
- Verify trigger is active
- Check Gmail quota (100 emails/day for free accounts)

**QR codes not generating?**
- Check internet connection
- API might be rate-limited (wait a few minutes)

**Ticket ID not unique?**
- Script uses row number + timestamp
- Should never duplicate

---

## 📊 Data Management

Your Google Sheet will have these columns:
1. Timestamp
2. Full Name
3. Gender
4. Phone Number
5. Email Address
6. Date of Birth
7. Event Selection
8. Ticket Type
9. Role
10. Entry Day
11. T-Shirt Size
12. Food Preference
13. Transportation
14. Accommodation
15. **Ticket ID** (auto-generated)
16. **QR Code URL** (auto-generated)
17. **Email Status** (auto-generated)

---

## 🎯 Next Steps

1. **Customize the form** with your event branding
2. **Test thoroughly** with multiple submissions
3. **Share the form link** with attendees
4. **Monitor responses** in Google Sheets
5. **Download QR codes** for on-site scanning

---

## 💡 Pro Tips

- **Backup your data**: File → Download → Excel
- **Limit responses**: Settings → Limit to 1 response per email
- **Close registration**: Settings → Accepting responses toggle
- **View analytics**: Responses tab → Summary view

---

## 📞 Support

If you need help:
1. Check the troubleshooting section
2. Review the Apps Script logs (View → Logs)
3. Test with a simple form first