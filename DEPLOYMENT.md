# WashAI Deployment Guide

## 🚀 Quick Vercel Deployment

Since your Vercel dashboard shows the Git repository is connected, you can deploy immediately:

### Step 1: Push to Git Repository
```bash
cd washai
git add .
git commit -m "Complete WashAI POS system with all features"
git push origin main
```

### Step 2: Deploy on Vercel
1. Go to your Vercel dashboard (https://vercel.com/dashboard)
2. Click on your "washai-pos" project
3. Click "Deployments" tab
4. Click "Redeploy" or "Deploy" if it's the first time
5. Wait for deployment to complete

### Step 3: Configure Environment Variables
In Vercel dashboard:
1. Go to Settings → Environment Variables
2. Add these variables:
```
ANTHROPIC_API_KEY=your_claude_api_key_here
BUSINESS_NAME=WashAI Laundry
BUSINESS_ADDRESS=Your Address, India
BUSINESS_PHONE=+91 XXXXX XXXXX
GST_NUMBER=29AAAPL1234C1ZV
DEFAULT_CURRENCY=INR
GST_RATE=18
```

### Step 4: Test the Application
Once deployed, your app will be available at:
- Primary URL: `https://washai-pos.vercel.app`
- Or your custom domain if configured

## 🔧 Manual Deployment (Alternative)

### Build the Application
```bash
cd washai
npm run build
```

### Deploy to Static Hosting
Upload the `dist/` folder to any static hosting service:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

### API Server Deployment
For the API proxy server, you can:
1. Deploy `server.js` to Vercel Serverless Functions
2. Use Railway, Render, or Heroku for the Express server
3. Use AWS Lambda

## 🛠️ Troubleshooting

### Build Issues
If you encounter build errors:
1. Check Node.js version (18+ recommended)
2. Clear cache: `rm -rf node_modules package-lock.json && npm install`
3. Check environment variables

### API Issues
If AI features don't work:
1. Verify ANTHROPIC_API_KEY is set correctly
2. Check API key has proper permissions
3. Monitor Vercel function logs

### Styling Issues
If TailwindCSS doesn't load:
1. Verify build completed successfully
2. Check browser console for CSS errors
3. Ensure PostCSS configuration is correct

## 📱 Mobile Optimization

The application is fully responsive and works on:
- Desktop (1920x1080+)
- Tablet (768x1024)
- Mobile (375x667+)

## 🔒 Security Notes

- API keys are stored in environment variables
- CORS is configured for API endpoints
- All Claude API calls go through proxy server
- No sensitive data in client-side code

## 📊 Monitoring

After deployment, monitor:
- Vercel Analytics for performance
- Function logs for API errors
- User feedback for AI features

## 🆘 Support

If you need help:
1. Check Vercel deployment logs
2. Verify environment variables
3. Test API endpoints individually
4. Review browser console for errors

---

Your WashAI application is now ready for production deployment! 🎉
