# Email Capture Setup Guide - Google Sheets

This landing page captures emails and saves them to Google Sheets.

## Setup Instructions

### Step 1: Create a Google Sheet
1. Create a new Google Sheet
2. Name the first column `Email` (cell A1)
3. Name the second column `Timestamp` (cell B1)
4. Share the sheet (you can keep it private, but make sure you have access)

### Step 2: Create Google Apps Script
1. In your Google Sheet, go to **Extensions** → **Apps Script**
2. Delete the default code and paste this:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Add email and timestamp to the sheet
    sheet.appendRow([
      data.email,
      new Date(data.timestamp)
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Email saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Save** (give it a name like "Email Capture")
4. Click **Deploy** → **New deployment**
5. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
6. Set:
   - Description: "Email capture web app"
   - Execute as: **Me**
   - Who has access: **Anyone** (important!)
7. Click **Deploy**
8. Copy the **Web app URL** (it will look like `https://script.google.com/macros/s/...`)

### Step 3: Update config.js
Open `config.js` and update the `webAppUrl` with your Google Apps Script Web app URL:

```javascript
const CONFIG = {
    sheets: {
        webAppUrl: 'YOUR_GOOGLE_APPS_SCRIPT_URL' // Paste your Web app URL here
    }
};
```

That's it! Your form will now save emails to Google Sheets.

## Testing

1. Open `index.html` in your browser
2. Enter an email address
3. Submit the form
4. Check your Google Sheet to verify the email was saved

## Troubleshooting

### Google Sheets Issues
- **CORS errors**: Make sure "Who has access" is set to **Anyone** in Apps Script deployment
- **No data in sheet**: Check the Apps Script execution logs (View → Execution log)
- **Permission denied**: Make sure the script is deployed as a Web app, not just saved
- **Script not found**: Make sure you copied the correct Web app URL from the deployment

## Security Notes

- The Web app URL is public, but you can add basic validation in the Apps Script if needed
- Consider adding rate limiting or email validation in your Apps Script for production use
