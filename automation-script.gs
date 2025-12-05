/**
 * 🎟️ AUTOMATED TICKET SYSTEM
 * 
 * This script automatically:
 * 1. Generates unique Ticket ID
 * 2. Creates QR code
 * 3. Sends ticket email
 * 
 * Setup: Extensions → Apps Script → Paste this code → Save → Set up trigger
 */

// ========================================
// MAIN FUNCTION - Runs on form submission
// ========================================

function onFormSubmit(e) {
  try {
    const sheet = e.source.getActiveSheet();
    const row = e.range.getRow();
    
    // Get form data
    const timestamp = e.values[0];
    const fullName = e.values[1];
    const gender = e.values[2];
    const phone = e.values[3];
    const email = e.values[4];
    const dob = e.values[5];
    const eventSelection = e.values[6];
    const ticketType = e.values[7];
    const role = e.values[8];
    const entryDay = e.values[9];
    const tshirtSize = e.values[10] || "Not specified";
    const foodPref = e.values[11] || "No preference";
    const transportation = e.values[12] || "No";
    const accommodation = e.values[13] || "No";
    
    // Generate Ticket ID
    const ticketId = generateTicketId(row);
    
    // Generate QR Code
    const qrCodeUrl = generateQRCode(ticketId, fullName, email);
    
    // Write to sheet
    sheet.getRange(row, 15).setValue(ticketId); // Column O
    sheet.getRange(row, 16).setValue(qrCodeUrl); // Column P
    sheet.getRange(row, 17).setValue("Processing..."); // Column Q
    
    // Send email
    const emailSent = sendTicketEmail({
      email: email,
      fullName: fullName,
      ticketId: ticketId,
      qrCodeUrl: qrCodeUrl,
      eventSelection: eventSelection,
      ticketType: ticketType,
      role: role,
      entryDay: entryDay,
      tshirtSize: tshirtSize,
      foodPref: foodPref,
      transportation: transportation,
      accommodation: accommodation,
      timestamp: timestamp
    });
    
    // Update status
    if (emailSent) {
      sheet.getRange(row, 17).setValue("✅ Sent");
    } else {
      sheet.getRange(row, 17).setValue("❌ Failed");
    }
    
  } catch (error) {
    Logger.log("Error: " + error.toString());
    // Mark as failed
    e.source.getActiveSheet().getRange(e.range.getRow(), 17).setValue("❌ Error: " + error.message);
  }
}

// ========================================
// GENERATE UNIQUE TICKET ID
// ========================================

function generateTicketId(rowNumber) {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateStr = year + month + day;
  
  // Format: TKT-20250105-001
  const ticketId = "TKT-" + dateStr + "-" + String(rowNumber).padStart(4, '0');
  return ticketId;
}

// ========================================
// GENERATE QR CODE
// ========================================

function generateQRCode(ticketId, fullName, email) {
  // Using free QR code API
  const qrData = encodeURIComponent(
    `Ticket ID: ${ticketId}\nName: ${fullName}\nEmail: ${email}`
  );
  
  // QR Code API (free, no registration needed)
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${qrData}`;
  
  return qrCodeUrl;
}

// ========================================
// SEND TICKET EMAIL
// ========================================

function sendTicketEmail(data) {
  try {
    const subject = `🎟️ Your Event Ticket - ${data.ticketId}`;
    
    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .ticket-container {
      border: 3px solid #4F46E5;
      border-radius: 15px;
      padding: 30px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      margin: 20px 0;
    }
    .ticket-header {
      text-align: center;
      margin-bottom: 30px;
    }
    .ticket-id {
      font-size: 32px;
      font-weight: bold;
      letter-spacing: 2px;
      margin: 10px 0;
    }
    .qr-code {
      text-align: center;
      background: white;
      padding: 20px;
      border-radius: 10px;
      margin: 20px 0;
    }
    .qr-code img {
      max-width: 250px;
      height: auto;
    }
    .ticket-details {
      background: rgba(255, 255, 255, 0.1);
      padding: 20px;
      border-radius: 10px;
      margin: 20px 0;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }
    .detail-label {
      font-weight: bold;
      opacity: 0.9;
    }
    .detail-value {
      text-align: right;
    }
    .footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 2px solid #eee;
      color: #666;
    }
    .important-note {
      background: #FEF3C7;
      color: #92400E;
      padding: 15px;
      border-radius: 8px;
      margin: 20px 0;
      border-left: 4px solid #F59E0B;
    }
  </style>
</head>
<body>
  <div class="ticket-container">
    <div class="ticket-header">
      <h1 style="margin: 0;">🎉 EVENT TICKET</h1>
      <div class="ticket-id">${data.ticketId}</div>
    </div>
    
    <div class="qr-code">
      <img src="${data.qrCodeUrl}" alt="QR Code">
      <p style="color: #666; margin: 10px 0 0 0; font-size: 14px;">Scan this code at the venue</p>
    </div>
    
    <div class="ticket-details">
      <div class="detail-row">
        <span class="detail-label">👤 Name:</span>
        <span class="detail-value">${data.fullName}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">🎫 Ticket Type:</span>
        <span class="detail-value">${data.ticketType}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">🎭 Role:</span>
        <span class="detail-value">${data.role}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">📅 Entry:</span>
        <span class="detail-value">${data.entryDay}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">🎪 Event:</span>
        <span class="detail-value">${data.eventSelection}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">👕 T-Shirt:</span>
        <span class="detail-value">${data.tshirtSize}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">🍽️ Food:</span>
        <span class="detail-value">${data.foodPref}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">🚗 Transport:</span>
        <span class="detail-value">${data.transportation}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">🏨 Accommodation:</span>
        <span class="detail-value">${data.accommodation}</span>
      </div>
    </div>
  </div>
  
  <div class="important-note">
    <strong>⚠️ Important:</strong>
    <ul style="margin: 10px 0 0 0; padding-left: 20px;">
      <li>Save this email or take a screenshot</li>
      <li>Bring a printed copy or show on your phone</li>
      <li>Arrive 30 minutes before the event</li>
      <li>Valid ID required for entry</li>
    </ul>
  </div>
  
  <div class="footer">
    <p><strong>Registration Time:</strong> ${data.timestamp}</p>
    <p>Questions? Contact us at support@yourevent.com</p>
    <p style="font-size: 12px; color: #999;">This is an automated email. Please do not reply.</p>
  </div>
</body>
</html>
    `;
    
    // Plain text version
    const plainBody = `
🎟️ YOUR EVENT TICKET

Ticket ID: ${data.ticketId}
Name: ${data.fullName}
Ticket Type: ${data.ticketType}
Role: ${data.role}
Entry: ${data.entryDay}
Event: ${data.eventSelection}

QR Code: ${data.qrCodeUrl}

IMPORTANT:
- Save this email or take a screenshot
- Bring printed copy or show on phone
- Arrive 30 minutes early
- Valid ID required

Registration Time: ${data.timestamp}
    `;
    
    // Send email
    MailApp.sendEmail({
      to: data.email,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody
    });
    
    return true;
    
  } catch (error) {
    Logger.log("Email error: " + error.toString());
    return false;
  }
}

// ========================================
// SETUP FUNCTION (Run once manually)
// ========================================

function setupSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Add headers if not exist
  const lastCol = sheet.getLastColumn();
  if (lastCol < 17) {
    sheet.getRange(1, 15).setValue("Ticket ID");
    sheet.getRange(1, 16).setValue("QR Code URL");
    sheet.getRange(1, 17).setValue("Email Status");
    
    // Format headers
    sheet.getRange(1, 15, 1, 3).setFontWeight("bold").setBackground("#4F46E5").setFontColor("white");
  }
  
  Logger.log("Sheet setup complete!");
}

// ========================================
// TEST FUNCTION (Optional - for testing)
// ========================================

function testTicketGeneration() {
  const testData = {
    email: "test@example.com",
    fullName: "John Doe",
    ticketId: "TKT-20250105-TEST",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=TEST",
    eventSelection: "Main Event",
    ticketType: "VIP",
    role: "Participant",
    entryDay: "Full Event",
    tshirtSize: "L",
    foodPref: "Vegetarian",
    transportation: "Yes",
    accommodation: "No",
    timestamp: new Date().toString()
  };
  
  const result = sendTicketEmail(testData);
  Logger.log("Test email sent: " + result);
}