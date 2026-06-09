# Deploy to Vercel Guide

## Prerequisites
- Vercel account (sign up at [vercel.com](https://vercel.com))
- GitHub account (recommended)
- Groq API key

## Step 1: Prepare Environment Variables

Your project needs the Groq API key. Set this in Vercel:

1. Go to your Vercel dashboard
2. Create a new project or select existing one
3. Go to **Settings** → **Environment Variables**
4. Add: `GROQ_API_KEY` with your Groq API key value

## Step 2: Deploy via Vercel CLI (Recommended)

### Install Vercel CLI
```bash
npm i -g vercel
```

### Deploy
```bash
# In your project directory
vercel
```

Follow the prompts:
- Link to existing Vercel project or create new
- Confirm settings
- Deploy!

## Step 3: Deploy via GitHub (Alternative)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Add environment variables:
   - `GROQ_API_KEY`: Your Groq API key
5. Click **Deploy**

## Step 4: Verify Deployment

After deployment:
1. Visit your deployed URL
2. Test the chatbot functionality
3. Verify dark/light mode works
4. Test copy functionality and toast notifications

## Environment Variables Required

| Variable | Description | Where to get |
|----------|-------------|--------------|
| `GROQ_API_KEY` | Groq API key for AI responses | [console.groq.com](https://console.groq.com) |

## Build Configuration

The project includes `vercel.json` with optimal settings:
- Next.js framework detection
- Proper build commands
- Environment variable handling

## Troubleshooting

### Build Issues
- Ensure all dependencies are in `package.json`
- Check TypeScript errors: `npm run lint`
- Verify build locally: `npm run build`

### Runtime Issues
- Check environment variables in Vercel dashboard
- Verify API key is valid and has credits
- Check Vercel function logs

### Common Issues
- **API timeouts**: Check Groq API status
- **CORS issues**: Verify API routes are correct
- **Missing styles**: Ensure Tailwind CSS builds correctly

## Post-Deployment Checklist

- [ ] Chatbot responds to messages
- [ ] Model selection works
- [ ] Dark/light mode toggles
- [ ] Copy functionality shows toast
- [ ] Responsive design on mobile
- [ ] Export conversation works
- [ ] Animations play correctly

## Custom Domain (Optional)

1. Go to Vercel project settings
2. Add custom domain
3. Configure DNS records
4. Enable HTTPS (automatic)

## Performance Optimization

The build is already optimized with:
- Next.js production build
- Tailwind CSS purging
- Component code splitting
- Static generation where possible

Your AI chatbot is now live on Vercel! 🚀
