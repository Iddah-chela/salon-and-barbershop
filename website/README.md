# Beauty's Salon & Barbershop - Website

Welcome to your new professional website! This is a fully functional, modern, luxury salon and barbershop website with bilingual support (English & Swahili).

---

## 📋 Quick Start

### Step 1: Open Your Website
1. Navigate to the `website` folder
2. Double-click on `index.html` to open in your browser
3. Your website is now live! 🎉

### Step 2: Add Your Photos
1. Take professional photos of your salon, barbershop, staff, and services (see PHOTO_REQUIREMENTS.md)
2. Place photos in `website/assets/images/` folder
3. Refresh your browser - photos will display automatically

### Step 3: Customize Your Content
1. Open `website/assets/js/site-data.js` with Notepad or VS Code
2. Edit services, prices, staff info, FAQ, products, promotions
3. Save the file (Ctrl+S)
4. Refresh your website - changes appear instantly!

That's it! Your website is ready to use.

---

## 📁 File Structure

```
salon and barbershop/
└── website/
    ├── index.html                 ← Main website file
    ├── data.json                  ← Edit all your content here ⭐
    ├── ADMIN_GUIDE.md            ← How to edit content
    ├── STYLE_GUIDE.md            ← Design & branding info
    ├── PHOTO_REQUIREMENTS.md     ← Photo specifications
    ├── README.md                 ← This file
    └── assets/
        ├── css/
        │   └── styles.css        ← Website styling
        ├── js/
        │   ├── script.js         ← Main functionality
        │   └── translations.js   ← Language support
        └── images/               ← Your photos go here
            ├── hero-salon.jpg
            ├── hero-barber.jpg
            ├── gallery-1.jpg
            ├── gallery-2.jpg
            └── ...
```

---

## ✨ Features Included

### Website Pages
- ✅ **Home** - Hero banner, featured services, testimonials
- ✅ **Services** - Salon & barbershop services with descriptions
- ✅ **Pricing** - Detailed pricing table for all services
- ✅ **Gallery** - Photo gallery of your work
- ✅ **About** - Team bios and profiles
- ✅ **Shop** - Hair products with pricing
- ✅ **FAQ** - Common questions and answers

### Functionality
- ✅ **Bilingual Support** - English & Swahili with easy toggle
- ✅ **WhatsApp Integration** - Book appointments & order products via WhatsApp
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✅ **Easy Admin Editing** - No coding required - edit site-data.js to update everything
- ✅ **Professional Design** - Modern, luxury aesthetic with your custom colors

### Brand Elements
- ✅ **Color Scheme** - Dark purple (salon) & dark blue (barbershop)
- ✅ **Premium Typography** - Luxury serif fonts for headings
- ✅ **Custom Logo** - Scissors & comb design
- ✅ **Professional Layout** - Clean, organized, and user-friendly

---

## 🎨 What's Already Included (Fake Data)

To make this a complete, realistic website, all the following information is already filled in with convincing fake data:

### Content
- ✅ Business name, address, contact info
- ✅ 6 Salon services with prices (KSH)
- ✅ 6 Barbershop services with prices (KSH)
- ✅ 5 Staff members with bios and specialties
- ✅ 5 Client testimonials with ratings
- ✅ 6 Hair products with descriptions
- ✅ 8 FAQ questions & answers
- ✅ 3 Promotional offers
- ✅ Hours, cancellation policy, deposit info
- ✅ Social media links
- ✅ Everything in English & Swahili

### Style & Design
- ✅ Complete CSS styling (don't need to edit)
- ✅ Responsive mobile design
- ✅ Dark purple & blue color scheme
- ✅ Playfair Display & Inter fonts
- ✅ Gold accent color for CTAs
- ✅ Professional logo design

### Functionality
- ✅ Page navigation
- ✅ Language toggle
- ✅ WhatsApp booking buttons
- ✅ Smooth scrolling
- ✅ Hover animations
- ✅ Mobile responsive

---

## 🖼️ Adding Your Photos

### Essential Photos to Take:
1. **Hero Banner** (1200×400px) - Your salon interior
2. **Gallery** (6 photos, 500×500px each) - Your work samples, team, clients
3. **Staff** (5 headshots, 400×400px each) - Your team members
4. **Products** (6 product shots, 400×400px each) - Your hair products

See **PHOTO_REQUIREMENTS.md** for detailed specifications and placement guide.

---

## ✏️ Editing Content

### Quick Edits
All content is in `website/data.json`. Open with Notepad and edit:

- Service names & prices
- Staff names & bios
- FAQ answers
- Product names & prices
- Promotions & offers
- Business hours
- Contact info
- Testimonials

See **ADMIN_GUIDE.md** for detailed editing instructions.

### Changes Apply Immediately
1. Edit `data.json`
2. Save the file (Ctrl+S)
3. Refresh your website (Ctrl+F5)
4. All changes appear instantly!

---

## 🌍 Bilingual Support

The website is **fully bilingual** with both English and Swahili:

- **Language Toggle** - Top-right corner of site
- **All Content** - Services, FAQ, staff bios, testimonials all in both languages
- **Easy to Translate** - Just add Swahili versions in data.json

---

## 📱 WhatsApp Integration

Your WhatsApp number is already integrated:

- **Book Button** - Visitors click to WhatsApp you their booking request
- **Shop Button** - Visitors can order products via WhatsApp
- **Contact Info** - Your WhatsApp is displayed throughout site

**Current WhatsApp:** +254 112 877 755 (you can edit in data.json)

---

## 🎯 Features You Can Use

### Gift Cards & Loyalty Program
- Pre-configured in FAQ
- Explain your gift card offerings
- Edit in ADMIN_GUIDE.md

### Online Booking
- Booking is handled through WhatsApp
- Clients click "Book Now" → WhatsApp opens with pre-filled message
- You respond to booking requests

### Product Sales
- Products page is ready for your hair care products
- Customers can order via WhatsApp
- Edit product list in data.json

### Testimonials & Reviews
- Show off your best client reviews
- Easy to add new testimonials
- Display client ratings (1-5 stars)

---

## 🚀 Deploying to Live Web

Currently, your website is local (only on your computer).

### To Make It Live Online:

**Option 1: Free Hosting (Netlify)**
1. Sign up at netlify.com
2. Drag & drop your `website` folder
3. Your site is live in seconds!
4. You get a free domain

**Option 2: GitHub Pages (Free)**
1. Create GitHub account
2. Upload your website files
3. Enable GitHub Pages
4. Free hosting & domain setup

**Option 3: Paid Hosting**
- Hostinger, Bluehost, GoDaddy, etc.
- Upload your website files via FTP
- Point your custom domain

See deployment guides in provided instructions.

---

## 🛠️ Customization Guide

### Change Colors
Edit `website/assets/css/styles.css`:
```css
--salon-purple: #4A1A5C;      /* Change salon color */
--barbershop-blue: #1A3A52;   /* Change barbershop color */
--accent-gold: #D4AF37;       /* Change accent color */
```

### Change Fonts
Edit `website/assets/css/styles.css`:
```css
--font-heading: 'Playfair Display', serif;  /* Heading font */
--font-body: 'Inter', sans-serif;           /* Body font */
```

### Add More Photos
1. Place photos in `website/assets/images/`
2. Name them according to PHOTO_REQUIREMENTS.md
3. They'll display automatically

### Add New Services
Edit `website/data.json`:
1. Find `salonServices` array
2. Copy an existing service
3. Paste and modify with your new service
4. Save file
5. Refresh - new service appears!

---

## 📞 Your Business Information

Current setup uses this information:
- **Business Name:** Beauty's Salon & Barbershop
- **Owner:** Iddah Chelangat
- **Phone:** +254 112 877 755
- **Email:** iddahchelangat1@gmail.com
- **Location:** Lavington, Nairobi, Kenya
- **Hours:** 9:00 AM - 6:00 PM Daily
- **WhatsApp:** +254 112 877 755

**To Edit:** Open `data.json` → Edit `business` section → Save → Refresh

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| **README.md** | Overview & quick start (this file) |
| **ADMIN_GUIDE.md** | Detailed editing instructions |
| **STYLE_GUIDE.md** | Design, colors, fonts, branding |
| **PHOTO_REQUIREMENTS.md** | Photo specs & placement guide |
| **data.json** | All your content & data |

---

## ❓ FAQ

**Q: Can I use this without knowing code?**
A: Yes! Edit data.json with Notepad. No coding required.

**Q: Can I change the design/colors?**
A: Yes, edit the CSS file or ask a developer. Basic changes are easy.

**Q: How do I add new services?**
A: Copy an existing service in data.json, modify the values, save, refresh.

**Q: How do bookings work?**
A: Customers click "Book Now" → WhatsApp opens → they message you → you respond.

**Q: Can I add my own logo?**
A: Yes! Replace the logo SVG in index.html with your logo image.

**Q: How do I backup my data?**
A: Copy data.json to data-backup.json regularly.

**Q: Can I translate to other languages?**
A: Yes! Add new language objects to translations.js

**Q: How do I track analytics?**
A: Add Google Analytics code to index.html (head section)

---

## 🎁 What You Get

✅ Complete, working website with realistic data  
✅ Professional design with modern & luxury aesthetic  
✅ Bilingual (English & Swahili) support  
✅ Fully responsive (mobile, tablet, desktop)  
✅ WhatsApp integration for bookings & orders  
✅ Easy-to-edit content system (no coding)  
✅ Professional documentation  
✅ All code ready for deployment  

---

## 🚀 Next Steps

1. **View your website** - Double-click index.html
2. **Take photos** - Follow PHOTO_REQUIREMENTS.md
3. **Upload photos** - Place in assets/images/ folder
4. **Edit content** - Follow ADMIN_GUIDE.md to customize data.json
5. **Deploy online** - Use Netlify, GitHub Pages, or web hosting
6. **Share your link** - Tell clients about your new site!

---

## 📖 Support Resources

- **HTML/CSS Help:** W3Schools.com, MDN Web Docs
- **JSON Help:** JSONLint.com (validate your data)
- **Photo Editing:** Canva.com, Pixlr.com, TinyPNG.com
- **Web Hosting:** Netlify.com (free), Vercel.com (free)
- **Domain Names:** Namecheap.com, GoDaddy.com

---

## ✨ Credits

Website created with:
- Modern responsive design
- Premium color scheme
- Bilingual content support
- WhatsApp business integration
- Mobile-first approach
- Professional typography

---

## 📝 License

This website is created for Beauty's Salon & Barbershop. Feel free to modify and use as needed.

---

**Your website is ready! Enjoy your new professional online presence.** 🎉

For detailed instructions on specific tasks, refer to:
- **ADMIN_GUIDE.md** - Content editing
- **PHOTO_REQUIREMENTS.md** - Photo setup
- **STYLE_GUIDE.md** - Design & branding

---

*Website Version 1.0 | Created for Beauty's Salon & Barbershop*
