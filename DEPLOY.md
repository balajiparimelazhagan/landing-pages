# Deployment Guide

This guide covers different ways to deploy your landing page.

## Prerequisites

Before deploying, make sure you have:
1. ✅ Set up Google Sheets integration (see [SETUP.md](./SETUP.md))
2. ✅ Updated `config.js` with your Google Apps Script URL

## Deployment Methods

### 1. Netlify (Easiest - Recommended)

#### Method A: Drag & Drop
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire project folder
3. Done! Your site is live

#### Method B: Git Integration
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "New site from Git"
4. Connect your repository
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `/`
6. Click "Deploy site"

**Custom Domain:**
- Go to Site settings → Domain management
- Add your custom domain

---

### 2. Vercel

#### Method A: CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Method B: Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Framework Preset: "Other"
5. Click "Deploy"

---

### 3. GitHub Pages

1. Push your code to GitHub
2. Go to your repository → Settings → Pages
3. Source: Deploy from a branch
4. Branch: `main` (or `master`)
5. Folder: `/ (root)`
6. Click "Save"
7. Your site will be at: `https://username.github.io/repository-name`

**Custom Domain:**
- Add a `CNAME` file in the root with your domain
- Configure DNS as instructed

---

### 4. Cloudflare Pages

1. Push your code to Git (GitHub/GitLab)
2. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
3. Pages → Create a project
4. Connect your repository
5. Build settings:
   - Framework preset: None
   - Build command: (leave empty)
   - Build output directory: `/`
6. Click "Save and Deploy"

---

### 5. Surge.sh

```bash
# Install Surge
npm install -g surge

# Deploy
surge

# Follow prompts:
# - Enter email
# - Enter password
# - Project path: ./
# - Domain: yourname.surge.sh (or custom)
```

---

### 6. Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
firebase deploy
```

---

### 7. AWS S3 + CloudFront

1. Create an S3 bucket
2. Enable static website hosting
3. Upload all files
4. Create CloudFront distribution
5. Point to S3 bucket

---

## Testing Before Deployment

1. Open `index.html` in your browser
2. Test the email form
3. Verify emails appear in your Google Sheet
4. Test on mobile devices (responsive design)

## Post-Deployment Checklist

- [ ] Test email form submission
- [ ] Verify emails are saved to Google Sheets
- [ ] Test on mobile devices
- [ ] Check all images load correctly
- [ ] Verify custom domain (if applicable)
- [ ] Test form validation

## Troubleshooting

### Form not working after deployment
- Check browser console for errors
- Verify `config.js` has correct Google Sheets URL
- Ensure Google Apps Script is deployed with "Anyone" access

### Images not loading
- Check file paths (case-sensitive on some servers)
- Verify `assests/mobile.svg` exists
- Check browser console for 404 errors

### CORS errors
- Google Apps Script must be deployed with "Anyone" access
- Check Apps Script deployment settings

## Need Help?

- Google Sheets setup: See [SETUP.md](./SETUP.md)
- General questions: Check [README.md](./README.md)

