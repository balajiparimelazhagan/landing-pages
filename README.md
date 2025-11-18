# Landing Page - Project Management App

A clean, modern landing page with email capture functionality connected to Google Sheets.

## Features

- ✨ Modern, responsive design
- 📱 Animated phone mockup
- 📧 Email capture form
- 📊 Google Sheets integration
- 🚀 Easy deployment

## Quick Start

1. **Configure Google Sheets** (see [SETUP.md](./SETUP.md))
2. **Update config.js** with your Google Apps Script URL
3. **Deploy** to any static hosting service

## Deployment Options

### Option 1: Netlify (Recommended)

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: (leave empty)
   - Publish directory: `/` (root)
6. Click "Deploy site"

**Or use Netlify Drop:**
- Drag and drop the entire folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### Option 2: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

**Or use Vercel Dashboard:**
- Go to [vercel.com](https://vercel.com)
- Import your Git repository
- Deploy

### Option 3: GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select source branch (usually `main` or `master`)
4. Your site will be live at `https://username.github.io/repository-name`

### Option 4: Any Static Host

Upload all files to any static hosting service:
- Cloudflare Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Surge.sh
- etc.

## File Structure

```
landing-page/
├── index.html          # Main HTML file
├── config.js           # Configuration (update with your Google Sheets URL)
├── email-handler.js    # Email form handler
├── assests/
│   └── mobile.svg      # Phone image
├── SETUP.md            # Google Sheets setup instructions
└── README.md           # This file
```

## Configuration

Before deploying, make sure to:

1. Set up Google Sheets integration (see [SETUP.md](./SETUP.md))
2. Update `config.js` with your Google Apps Script Web App URL

## Customization

- **Colors**: Edit the CSS in `index.html` (search for color codes like `#2563eb`)
- **Text**: Edit the content in `index.html`
- **Phone Image**: Replace `assests/mobile.svg` with your own image

## Requirements

- No build process needed
- No dependencies
- Works with any static file server
- Modern browsers only (uses ES6+ JavaScript)

## Support

For Google Sheets setup help, see [SETUP.md](./SETUP.md)

