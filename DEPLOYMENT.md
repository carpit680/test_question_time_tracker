<!-- @format -->

# Deployment Guide - Exam Prep Timer

This guide will help you deploy the Exam Prep Timer to Vercel.

## Prerequisites

- A GitHub account
- A Vercel account (free tier available)
- Your code pushed to a GitHub repository

## Step-by-Step Deployment

### 1. Push to GitHub

If you haven't already, push your code to GitHub:

```bash
git add .
git commit -m "Initial commit: Exam Prep Timer with voice recognition"
git push origin main
```

### 2. Deploy to Vercel

1. **Visit Vercel**: Go to [vercel.com](https://vercel.com) and sign in
2. **Import Project**: Click "New Project"
3. **Connect Repository**: Select your GitHub repository
4. **Configure Project**:
   - Framework Preset: `Next.js`
   - Root Directory: `./` (leave as default)
   - Build Command: `npm run build` (should auto-detect)
   - Output Directory: `.next` (should auto-detect)
   - Install Command: `npm install` (should auto-detect)

### 3. Environment Variables

No environment variables are required for this project. The application works entirely client-side.

### 4. Deploy

Click "Deploy" and wait for the build to complete (usually 1-2 minutes).

### 5. Custom Domain (Optional)

After deployment, you can:

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain

## Post-Deployment

### HTTPS Requirements

- Vercel automatically provides HTTPS
- Voice recognition requires HTTPS to work in production
- The app will work perfectly on Vercel's free tier

### Browser Compatibility

The voice recognition feature works best on:

- ✅ Chrome/Chromium (recommended)
- ✅ Safari
- ✅ Edge
- ⚠️ Firefox (may have limited support)

## Troubleshooting

### Voice Recognition Not Working

1. **Check HTTPS**: Ensure you're accessing via HTTPS
2. **Microphone Permissions**: Allow microphone access when prompted
3. **Browser Support**: Try Chrome if having issues
4. **Quiet Environment**: Voice recognition works best in quiet settings

### Build Errors

If you encounter build errors:

1. Check that all dependencies are installed: `npm install`
2. Ensure TypeScript compilation passes: `npm run build`
3. Check the Vercel build logs for specific error messages

### Performance Issues

The app is optimized for:

- Fast loading times
- Minimal bundle size
- Responsive design
- Offline functionality (except voice features)

## Monitoring

Vercel provides:

- Real-time analytics
- Performance monitoring
- Error tracking
- Deployment history

## Updates

To update your deployed app:

1. Make changes to your code
2. Push to GitHub
3. Vercel will automatically redeploy

## Support

If you encounter issues:

1. Check the Vercel documentation
2. Review the build logs
3. Test locally first: `npm run dev`
4. Check browser console for errors
