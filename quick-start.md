# ⚡ QUICK START - 5 Minutes Setup

## 🎯 What You'll Get

✅ Professional registration form  
✅ Auto-generated unique Ticket IDs  
✅ QR codes for each ticket  
✅ Beautiful email tickets  
✅ All data in Google Sheets  
✅ 100% FREE (no paid tools)

---

## 📋 Step-by-Step (Copy & Paste)

### 1️⃣ Create Form (2 min)
```
1. Go to: https://forms.google.com
2. Click "+ Blank"
3. Copy questions from "form-structure.txt"
4. Click "Send" → Copy link
```

### 2️⃣ Link to Sheet (30 sec)
```
1. In form → Click "Responses" tab
2. Click green Sheets icon
3. Name it "Ticket Registrations"
```

### 3️⃣ Add Automation (2 min)
```
1. Open the Sheet
2. Extensions → Apps Script
3. Delete existing code
4. Paste code from "automation-script.gs"
5. Click Save (💾 icon)
6. Click Run → Authorize
```

### 4️⃣ Set Trigger (1 min)
```
1. In Apps Script → Click ⏰ Triggers (left sidebar)
2. Click "+ Add Trigger"
3. Choose:
   - Function: onFormSubmit
   - Event: From spreadsheet
   - Type: On form submit
4. Save
```

### 5️⃣ Test! (30 sec)
```
1. Fill out your form
2. Check Sheet for Ticket ID
3. Check email for ticket
```

---

## 🎨 Customize Your Ticket

### Change Colors
Open `automation-script.gs` → Find this line:
```javascript
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Popular Color Schemes:**
- 🔵 Blue: `#667eea 0%, #764ba2 100%`
- 🟢 Green: `#11998e 0%, #38ef7d 100%`
- 🔴 Red: `#eb3349 0%, #f45c43 100%`
- 🟡 Gold: `#f2994a 0%, #f2c94c 100%`
- 🟣 Purple: `#a8edea 0%, #fed6e3 100%`

### Change Ticket ID Format
```javascript
// Current: TKT-20250105-001
// Change to: EVENT-20250105-0001
const ticketId = "EVENT-" + dateStr + "-" + String(rowNumber).padStart(4, '0');
```

### Add Your Logo
In the email HTML, add after `<div class="ticket-header">`:
```html
<img src="YOUR_LOGO_URL" style="max-width: 200px; margin-bottom: 20px;">
```

---

## 📊 What Gets Collected

| Column | Auto-Generated? | Description |
|--------|----------------|-------------|
| Timestamp | ✅ Auto | When form submitted |
| Name, Email, etc. | ❌ User fills | Personal info |
| **Ticket ID** | ✅ Auto | Unique ID (TKT-DATE-###) |
| **QR Code URL** | ✅ Auto | Scannable QR code |
| **Email Status** | ✅ Auto | ✅ Sent or ❌ Failed |

---

## 🔥 Pro Tips

### Limit Responses
```
Form Settings → Limit to 1 response per email
```

### Close Registration
```
Form Settings → Toggle "Accepting responses"
```

### Download All Tickets
```
Sheet → File → Download → PDF
```

### Resend Failed Emails
1. Find rows with "❌ Failed"
2. Delete the status cell
3. Re-submit the form (or manually trigger script)

---

## 🆘 Troubleshooting

### "Script not authorized"
→ Click "Review Permissions" → Choose your account → Allow

### "Emails not sending"
→ Check Gmail quota (100/day free)  
→ Wait 24 hours or upgrade to Google Workspace

### "QR code not showing"
→ Check internet connection  
→ Try different QR API if needed

### "Trigger not working"
→ Delete trigger and create new one  
→ Make sure function name is exact: `onFormSubmit`

---

## 📱 Mobile-Friendly

The ticket email looks great on:
- ✅ iPhone/Android
- ✅ Gmail app
- ✅ Outlook mobile
- ✅ Any email client

---

## 🎯 Next Steps

1. **Test with 3-5 people** before going live
2. **Customize colors** to match your brand
3. **Add your logo** to the email
4. **Share form link** on social media
5. **Monitor responses** in real-time

---

## 💰 Cost Breakdown

| Item | Cost |
|------|------|
| Google Forms | FREE |
| Google Sheets | FREE |
| Apps Script | FREE |
| QR Code API | FREE |
| Email Sending | FREE (100/day) |
| **TOTAL** | **$0.00** |

---

## 🚀 Ready to Launch?

1. ✅ Form created
2. ✅ Sheet linked
3. ✅ Script added
4. ✅ Trigger set
5. ✅ Tested successfully

**Share your form link and start collecting registrations!**

---

## 📞 Need Help?

Check these files:
- `setup-guide.md` - Detailed instructions
- `form-structure.txt` - Exact form questions
- `automation-script.gs` - Complete code
- `customization-examples.md` - Design ideas