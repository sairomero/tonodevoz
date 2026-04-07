# Tono de Voz Website

Bilingual (EN/ES) website for tone of voice and brand communication consultancy.

## Structure

- `index.html` - Homepage with service packages
- `samples.html` - Sample work page with PDF download placeholders
- `about.html` - About and contact page
- `blog.html` - Blog/insights page (ready for content)
- `styles.css` - All styling
- `script.js` - Language toggle and form handling

## Features

### Implemented
- ✅ Fully responsive design
- ✅ Bilingual toggle (EN/ES) with localStorage persistence
- ✅ Clean, minimalistic design
- ✅ SEO-optimized meta tags
- ✅ Contact form (ready for backend integration)
- ✅ Newsletter signup placeholder
- ✅ Smooth animations and transitions
- ✅ Mobile-friendly navigation

### To Implement (Production)
- 📧 Contact form backend (suggestions: Formspree, EmailJS, or custom PHP)
- 📧 Newsletter integration (suggestions: Mailchimp, ConvertKit)
- 📄 Actual PDF files for sample work
- 📊 Analytics integration (Google Analytics, Plausible)
- 🔍 Additional SEO optimization (sitemap.xml, robots.txt)

## Deployment Instructions

### Option 1: Upload to Web Server
1. Upload all files to your web server via FTP/SFTP
2. Ensure the domain points to the directory containing these files
3. Set up SSL certificate (Let's Encrypt recommended)

### Option 2: Deploy with Nginx (Digital Ocean/VPS)
1. Create directory: `/var/www/tonodevoz`
2. Upload all files to this directory
3. Set ownership: `chown -R www-data:www-data /var/www/tonodevoz`
4. Create nginx config (see below)
5. Enable site and reload nginx

### Sample Nginx Configuration
```nginx
server {
    server_name tonodevoz.com www.tonodevoz.com;
    root /var/www/tonodevoz;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location ~* \.(jpg|jpeg|png|gif|ico|css|js|pdf)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    gzip on;
    gzip_vary on;
    gzip_types text/plain text/css text/javascript application/javascript;

    listen 443 ssl;
    ssl_certificate /etc/letsencrypt/live/tonodevoz.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tonodevoz.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
}

server {
    listen 80;
    server_name tonodevoz.com www.tonodevoz.com;
    return 301 https://$host$request_uri;
}
```

## Contact Form Integration Options

### Option 1: Formspree (Easiest)
1. Sign up at https://formspree.io
2. Update form action in about.html: `<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">`

### Option 2: EmailJS
1. Sign up at https://www.emailjs.com
2. Follow their integration guide
3. Update script.js with EmailJS credentials

### Option 3: Custom PHP Script
Create `contact.php` and update form to post to it.

## SEO Keywords Integrated

**English**: Tone of voice, Communication, Branding, Brand personality, Verbal identity, Content strategy, Copywriting, Marketing, Advertising, Social media

**Spanish**: Tono de voz, Comunicación, Branding, Personalidad de marca, Identidad verbal, Estrategia de contenido, Copywriting, Marketing, Publicidad, Redes sociales

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Fonts

- **Headings**: Cormorant Garamond (Google Fonts)
- **Body**: Inter (Google Fonts)

Both fonts are loaded from Google Fonts CDN.

## Color Palette

- Primary: #1a1a1a (dark charcoal)
- Secondary: #4a4a4a (medium gray)
- Accent: #8b7355 (warm taupe)
- Background: #ffffff (white)
- Alt Background: #fafafa (off-white)
- Border: #e0e0e0 (light gray)

## Support

For questions or issues, contact: [your contact info here]
