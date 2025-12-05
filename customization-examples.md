# 🎨 Customization Examples

## 🌈 Email Design Variations

### 1. Corporate Professional
```css
.ticket-container {
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  border: 3px solid #1e3c72;
}
```

### 2. Festival Vibes
```css
.ticket-container {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border: 3px solid #f5576c;
}
```

### 3. Tech Conference
```css
.ticket-container {
  background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
  border: 3px solid #2c5364;
}
```

### 4. Eco/Green Event
```css
.ticket-container {
  background: linear-gradient(135deg, #56ab2f 0%, #a8e063 100%);
  border: 3px solid #56ab2f;
}
```

### 5. Luxury/VIP
```css
.ticket-container {
  background: linear-gradient(135deg, #000000 0%, #434343 100%);
  border: 3px solid #FFD700;
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
}
```

---

## 🎫 Ticket ID Formats

### Standard Format
```javascript
// TKT-20250105-0001
const ticketId = "TKT-" + dateStr + "-" + String(rowNumber).padStart(4, '0');
```

### Event-Specific
```javascript
// CONF2025-0001
const ticketId = "CONF2025-" + String(rowNumber).padStart(4, '0');
```

### Category-Based
```javascript
// VIP-001 or REG-001
const prefix = ticketType.substring(0, 3).toUpperCase();
const ticketId = prefix + "-" + String(rowNumber).padStart(3, '0');
```

### Date + Time
```javascript
// TKT-20250105-1430-001 (includes time)
const hours = String(now.getHours()).padStart(2, '0');
const minutes = String(now.getMinutes()).padStart(2, '0');
const ticketId = "TKT-" + dateStr + "-" + hours + minutes + "-" + String(rowNumber).padStart(3, '0');
```

### Random Hash
```javascript
// TKT-A7B9C2D4
const hash = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, email + timestamp)
  .map(byte => ('0' + (byte & 0xFF).toString(16)).slice(-2))
  .join('')
  .substring(0, 8)
  .toUpperCase();
const ticketId = "TKT-" + hash;
```

---

## 📧 Email Subject Lines

### Standard
```javascript
const subject = `🎟️ Your Event Ticket - ${data.ticketId}`;
```

### Personalized
```javascript
const subject = `🎉 ${data.fullName}, Your ${data.eventSelection} Ticket is Ready!`;
```

### Urgent/Important
```javascript
const subject = `⚡ ACTION REQUIRED: Confirm Your ${data.ticketType} Ticket`;
```

### VIP Treatment
```javascript
const subject = `✨ VIP Access Confirmed - ${data.fullName}`;
```

---

## 🖼️ Adding Logo to Email

### Method 1: Direct URL
```html
<div class="ticket-header">
  <img src="https://your-domain.com/logo.png" 
       alt="Event Logo" 
       style="max-width: 200px; margin-bottom: 20px;">
  <h1 style="margin: 0;">🎉 EVENT TICKET</h1>
</div>
```

### Method 2: Base64 Embedded
```html
<img src="data:image/png;base64,iVBORw0KGgoAAAANS..." 
     alt="Logo" 
     style="max-width: 200px;">
```

### Method 3: Google Drive
```html
<img src="https://drive.google.com/uc?export=view&id=YOUR_FILE_ID" 
     alt="Logo">
```

---

## 🎨 QR Code Customization

### Larger QR Code
```javascript
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${qrData}`;
```

### Colored QR Code
```javascript
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=4F46E5&bgcolor=FFFFFF&data=${qrData}`;
```

### QR Code with Logo
```javascript
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${qrData}&logo=YOUR_LOGO_URL`;
```

---

## 📱 Additional QR Data

### Include More Info
```javascript
const qrData = encodeURIComponent(`
Ticket ID: ${ticketId}
Name: ${fullName}
Email: ${email}
Type: ${ticketType}
Entry: ${entryDay}
Event: ${eventSelection}
Verified: ${new Date().toISOString()}
`);
```

### JSON Format
```javascript
const qrData = encodeURIComponent(JSON.stringify({
  id: ticketId,
  name: fullName,
  email: email,
  type: ticketType,
  entry: entryDay,
  timestamp: new Date().toISOString()
}));
```

### URL Format (for web verification)
```javascript
const verifyUrl = `https://your-domain.com/verify?ticket=${ticketId}`;
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(verifyUrl)}`;
```

---

## 🎭 Role-Based Ticket Colors

```javascript
function getTicketColor(role) {
  const colors = {
    'VIP': 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
    'Staff': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'Media': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'Participant': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'Sponsor': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  };
  return colors[role] || colors['Participant'];
}

// Use in email:
const ticketColor = getTicketColor(data.role);
// Then replace the background style with: background: ${ticketColor};
```

---

## 📊 Advanced Features

### Add Barcode (Alternative to QR)
```javascript
const barcodeUrl = `https://barcode.tec-it.com/barcode.ashx?data=${ticketId}&code=Code128&translate-esc=on`;
```

### Multiple QR Codes
```javascript
// One for ticket, one for contact
const ticketQR = generateQRCode(ticketId, fullName, email);
const contactQR = generateQRCode(`BEGIN:VCARD\nFN:${fullName}\nEMAIL:${email}\nTEL:${phone}\nEND:VCARD`);
```

### Expiry Date
```javascript
const expiryDate = new Date();
expiryDate.setDate(expiryDate.getDate() + 30); // 30 days validity

// Add to email:
<div class="detail-row">
  <span class="detail-label">⏰ Valid Until:</span>
  <span class="detail-value">${expiryDate.toLocaleDateString()}</span>
</div>
```

---

## 🔔 Reminder Emails

### Send Reminder 1 Day Before Event
```javascript
function sendReminders() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  const eventDate = new Date('2025-01-15'); // Your event date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (tomorrow.toDateString() === eventDate.toDateString()) {
    // Send reminders to all attendees
    for (let i = 1; i < data.length; i++) {
      const email = data[i][4]; // Email column
      const name = data[i][1]; // Name column
      const ticketId = data[i][14]; // Ticket ID column
      
      MailApp.sendEmail({
        to: email,
        subject: "🔔 Reminder: Event Tomorrow!",
        body: `Hi ${name},\n\nThis is a reminder that your event is tomorrow!\n\nTicket ID: ${ticketId}\n\nSee you there!`
      });
    }
  }
}

// Set up daily trigger for this function
```

---

## 💡 Pro Customizations

### Add Social Media Links
```html
<div style="text-align: center; margin: 20px 0;">
  <a href="https://facebook.com/yourevent" style="margin: 0 10px;">📘 Facebook</a>
  <a href="https://twitter.com/yourevent" style="margin: 0 10px;">🐦 Twitter</a>
  <a href="https://instagram.com/yourevent" style="margin: 0 10px;">📷 Instagram</a>
</div>
```

### Add Map/Directions
```html
<div style="margin: 20px 0;">
  <a href="https://maps.google.com/?q=YOUR_VENUE_ADDRESS" 
     style="display: inline-block; padding: 10px 20px; background: #4F46E5; color: white; text-decoration: none; border-radius: 5px;">
    📍 Get Directions
  </a>
</div>
```

### Add Calendar Link
```javascript
// Generate .ics file link
const calendarLink = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Event+Name&dates=20250115T100000Z/20250115T180000Z&details=Your+ticket+${ticketId}`;
```

---

## 🎯 Testing Checklist

- [ ] Test with your own email
- [ ] Test with Gmail, Outlook, Yahoo
- [ ] Test on mobile devices
- [ ] Verify QR code scans correctly
- [ ] Check all links work
- [ ] Verify ticket ID is unique
- [ ] Test with different ticket types
- [ ] Check spam folder
- [ ] Verify all data appears correctly
- [ ] Test with special characters in names

---

## 📈 Analytics Ideas

### Track Opens (Add tracking pixel)
```html
<img src="https://your-analytics.com/track?ticket=${ticketId}" 
     width="1" height="1" style="display:none;">
```

### Count Registrations by Type
```javascript
function getStats() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  const stats = {};
  for (let i = 1; i < data.length; i++) {
    const ticketType = data[i][7]; // Ticket Type column
    stats[ticketType] = (stats[ticketType] || 0) + 1;
  }
  
  Logger.log(stats);
  return stats;
}
```