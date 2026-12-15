# Deployment Notes

**Status:** Not configured

## Before deployment

- [ ] Confirm production domain and ownership
- [ ] Confirm hosting provider and account owner
- [ ] Configure production build
- [ ] Add required environment variables through hosting dashboard
- [ ] Configure HTTPS
- [ ] Configure redirects and canonical domain
- [ ] Add favicon and social sharing image
- [ ] Add sitemap and robots.txt
- [ ] Configure analytics only if approved
- [ ] Test mobile, tablet and desktop layouts
- [ ] Test all contact links and forms
- [ ] Check page titles, descriptions and social metadata
- [ ] Run accessibility and performance checks
- [ ] Obtain SCM approval before launch

## Build commands

```bash
npm install
npm run build
npm run preview
```

## Security

- Never commit API keys, passwords, access tokens or private customer data.
- Use the hosting provider's environment-variable manager for secrets.
- Do not request or store client passwords in project documentation.