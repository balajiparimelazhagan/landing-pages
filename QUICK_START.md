# Quick Start Guide

Get your landing page deployed in 5 minutes!

## Step 1: Set Up Google Sheets (2 minutes)

1. Create a Google Sheet with columns: `Email` and `Timestamp`
2. Go to **Extensions** → **Apps Script**
3. Paste the code from [SETUP.md](./SETUP.md)
4. Deploy as Web App (set access to "Anyone")
5. Copy the Web App URL

## Step 2: Configure (30 seconds)

Open `config.js` and paste your Google Apps Script URL:

```javascript
const CONFIG = {
    sheets: {
        webAppUrl: 'YOUR_URL_HERE'
    }
};
```

## Step 3: Deploy (2 minutes)

### Easiest Option: Netlify Drop
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire project folder
3. Done! 🎉

### Or Use Git:
1. Push to GitHub
2. Connect to Netlify/Vercel
3. Deploy

## Step 4: Test

1. Visit your deployed site
2. Submit a test email
3. Check your Google Sheet - email should appear!

## That's It!

Your landing page is now live and capturing emails! 🚀

For detailed instructions, see:
- [SETUP.md](./SETUP.md) - Google Sheets setup
- [DEPLOY.md](./DEPLOY.md) - Deployment options
- [README.md](./README.md) - Full documentation

