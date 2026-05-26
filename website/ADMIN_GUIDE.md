# Beauty's Salon & Barbershop - Admin Editing Guide

## Quick Start

This guide shows you how to edit all content on your website without touching code. All the data is stored in a single `assets/js/site-data.js` file that you can easily edit.

---

## File Structure

```
website/
├── index.html              (Main website - don't edit)
├── assets/js/site-data.js  (EDIT THIS - all your content)
├── assets/
│   ├── css/
│   │   └── styles.css      (Styling - don't edit unless you know CSS)
│   ├── js/
│   │   ├── script.js       (Functionality - don't edit)
│   │   └── translations.js (Language - don't edit)
│   └── images/             (Add your photos here)
├── STYLE_GUIDE.md
├── PHOTO_REQUIREMENTS.md
└── ADMIN_GUIDE.md          (This file)
```

---

## EDITING THE SITE-DATA.JS FILE

### Step 1: Open the File
1. Navigate to `website/` folder
2. Right-click on `site-data.js`
3. Open with → Notepad or Visual Studio Code

### Step 2: Understanding the Structure

The `site-data.js` file contains all your content organized by sections:

```json
{
  "business": { ... },
  "salonServices": [ ... ],
  "barbershopServices": [ ... ],
  "staff": [ ... ],
  "testimonials": [ ... ],
  "products": [ ... ],
  "faq": [ ... ],
  "promotions": [ ... ]
}
```

---

## EDITING SECTIONS

### 1. BUSINESS INFORMATION

**Location in site-data.js:** Top section, "business" object

```json
"business": {
  "name": "Beauty's Salon & Barbershop",
  "tagline": "Where Elegance Meets Excellence",
  "owner": "Iddah Chelangat",
  "phone": "+254 112 877 755",
  "email": "iddahchelangat1@gmail.com",
  "whatsapp": "+254112877755",
  "address": "Lavington, Nairobi",
  "city": "Nairobi, Kenya",
  "hours": "Monday - Sunday: 9:00 AM - 6:00 PM",
  "cancellationPolicy": "Free cancellation up to 5 hours before appointment"
}
```

**What You Can Edit:**
- `name` - Your business name
- `tagline` - Your business tagline
- `owner` - Owner name
- `phone` - Contact phone number (keeps current value)
- `email` - Contact email
- `whatsapp` - WhatsApp number (same as phone for your case)
- `address` - Physical address
- `city` - City location
- `hours` - Business hours
- `cancellationPolicy` - Your cancellation rules
- `social` - Instagram, Facebook, TikTok links

**Example Change:**
```json
// BEFORE
"tagline": "Where Elegance Meets Excellence",

// AFTER
"tagline": "Your New Tagline Here",
```

---

### 2. SALON SERVICES

**Location in site-data.js:** "salonServices" array

```json
"salonServices": [
  {
    "id": "s1",
    "name_en": "Classic Haircut & Style",
    "name_sw": "Kunyoa Nchi na Kubuni",
    "price": 1500,
    "duration": "45 min",
    "description_en": "Professional cut and style with premium finishing.",
    "description_sw": "Kunyoa na kubuni kwa gharama"
  },
  ...
]
```

**What You Can Edit:**
- `name_en` - Service name in English
- `name_sw` - Service name in Swahili
- `price` - Price in KSH (number only, no currency symbol)
- `duration` - How long the service takes
- `description_en` - Description in English
- `description_sw` - Description in Swahili

**To Add a New Service:**
1. Copy one service object completely
2. Paste it after an existing service (before the closing `]`)
3. Add a comma after the previous service
4. Change all the values
5. Give it a unique `id` (like "s7", "s8", etc.)

**Example:**
```json
{
  "id": "s7",
  "name_en": "Facial Treatment",
  "name_sw": "Matibabu ya Uso",
  "price": 2000,
  "duration": "1 hour",
  "description_en": "Relaxing facial with premium skincare products.",
  "description_sw": "Matibabu ya uso na bidhaa nzuri."
}
```

---

### 3. BARBERSHOP SERVICES

**Location in site-data.js:** "barbershopServices" array

Same structure as salon services. Edit the same way:

```json
"barbershopServices": [
  {
    "id": "b1",
    "name_en": "Classic Barbershop Cut",
    "name_sw": "Kunyoa Kitamaduni",
    "price": 800,
    "duration": "30 min",
    "description_en": "Traditional sharp barbershop cut with precision fade.",
    "description_sw": "Kunyoa kwa njia ya kitamaduni"
  },
  ...
]
```

**Important:** Always keep both English and Swahili versions for bilingual support.

---

### 4. STAFF MEMBERS

**Location in data.json:** "staff" array

```json
"staff": [
  {
    "id": 1,
    "name": "Grace Kamau",
    "role_en": "Senior Stylist & Creative Director",
    "role_sw": "Mtaalamu wa Juu na Mkurugenzi wa Sanaa",
    "bio_en": "With 12 years of experience...",
    "bio_sw": "Na miaka 12 ya uzoefu...",
    "specialty": "Hair Color & Advanced Styling"
  },
  ...
]
```

**What You Can Edit:**
- `name` - Staff member name
- `role_en` / `role_sw` - Job title in English & Swahili
- `bio_en` / `bio_sw` - Biography in English & Swahili
- `specialty` - Their specialty/expertise

**To Remove a Staff Member:**
- Delete the entire object (including commas)

**To Add a Staff Member:**
1. Copy a complete staff object
2. Paste it before the closing `]`
3. Change all values including `id` (use next number: 6, 7, etc.)

---

### 5. TESTIMONIALS

**Location in data.json:** "testimonials" array

```json
"testimonials": [
  {
    "name": "Priya Singh",
    "text_en": "The team at Beauty's truly delivered on their promise of elegance. My hair transformation was absolutely stunning!",
    "text_sw": "Timu ya Beauty's ilijifanya vizuri sana. Nchi yangu ilibadilika kwa ajabu!",
    "rating": 5,
    "service": "Hair Color Treatment"
  },
  ...
]
```

**What You Can Edit:**
- `name` - Client name
- `text_en` / `text_sw` - Testimonial text in English & Swahili
- `rating` - Number of stars (1-5)
- `service` - Which service they got

**To Add a Review:**
1. Copy a testimonial object
2. Paste before closing `]`
3. Fill in all details
4. Both English and Swahili versions needed

---

### 6. PRODUCTS

**Location in data.json:** "products" array

```json
"products": [
  {
    "id": "p1",
    "name_en": "Premium Hair Growth Oil",
    "name_sw": "Taili ya Kukua kwa Nchi",
    "price": 2200,
    "description_en": "100% natural blend with argan and coconut oil. Promotes growth and shine.",
    "description_sw": "Taili asili kamili. Inasaidia nchi kukua na kuangazia."
  },
  ...
]
```

**What You Can Edit:**
- `name_en` / `name_sw` - Product name
- `price` - Price in KSH
- `description_en` / `description_sw` - Product description

**To Add a Product:**
1. Copy an entire product object
2. Paste before closing `]`
3. Give it a new unique `id` (p7, p8, etc.)
4. Update name, price, and description

---

### 7. FAQ (Frequently Asked Questions)

**Location in data.json:** "faq" array

```json
"faq": [
  {
    "question_en": "How do I book an appointment?",
    "question_sw": "Ninataka kuagiza wakati?",
    "answer_en": "You can book via WhatsApp (+254 112 877 755)...",
    "answer_sw": "Unaweza kuagiza kupitia WhatsApp..."
  },
  ...
]
```

**What You Can Edit:**
- `question_en` / `question_sw` - The question
- `answer_en` / `answer_sw` - Your answer

**To Add an FAQ:**
1. Copy an FAQ item
2. Paste before closing `]`
3. Add your question and answer in both languages

---

### 8. PROMOTIONS

**Location in data.json:** "promotions" array

```json
"promotions": [
  {
    "title_en": "Summer Glow Special",
    "title_sw": "Hadidhi ya Joto",
    "description_en": "Get 25% off any color treatment when booked with a haircut...",
    "description_sw": "Pata discount 25% kwa kuonja rangi..."
  },
  ...
]
```

**What You Can Edit:**
- `title_en` / `title_sw` - Promotion name
- `description_en` / `description_sw` - Full promotion details

**To Add a Promotion:**
1. Copy a promotion item
2. Paste before closing `]`
3. Add your promotion details

---

## IMPORTANT RULES WHEN EDITING

### ✅ DO THIS:
- Keep the same structure and format
- Always use quotation marks around text: `"text here"`
- Always use commas between items: `{ item1 }, { item2 }`
- Use double quotes, not single quotes
- Keep underscores in field names: `name_en`, `name_sw`
- Update both English and Swahili versions
- Use proper numbers for prices and ratings (no quotes around numbers)

### ❌ DON'T DO THIS:
- ✗ Remove or add extra quotation marks
- ✗ Add/remove commas randomly
- ✗ Use single quotes: `'text'` (use `"text"`)
- ✗ Edit the `id` fields (unless replacing entire item)
- ✗ Skip the Swahili versions
- ✗ Use quotes around numbers: `"1500"` should be `1500`

---

## EXAMPLE: COMPLETE EDIT

Let's say you want to change a service price and add a new promotion.

### Step 1: Open data.json in Notepad

### Step 2: Find the service (search for "Classic Haircut")

```json
{
  "id": "s1",
  "name_en": "Classic Haircut & Style",
  "name_sw": "Kunyoa Nchi na Kubuni",
  "price": 1500,
  "duration": "45 min",
  "description_en": "Professional cut and style with premium finishing.",
  "description_sw": "Kunyoa na kubuni kwa gharama"
},
```

### Step 3: Change the price

```json
"price": 1800,  // Changed from 1500 to 1800
```

### Step 4: Find promotions array at the bottom

```json
"promotions": [
  { ... existing promotions ... },
  {
    "title_en": "Refer a Friend Program",
    "title_sw": "Kamatia Rafiki",
    "description_en": "Refer a friend and both of you get 1000 KSH credit toward your next visit!",
    "description_sw": "Kamatia rafiki na mpaka 1000 KSH kwa wageni wote."
  }
]
```

### Step 5: Add new promotion before the closing `]`

```json
"promotions": [
  { ... existing promotions ... },
  {
    "title_en": "Refer a Friend Program",
    "title_sw": "Kamatia Rafiki",
    "description_en": "Refer a friend and both of you get 1000 KSH credit toward your next visit!",
    "description_sw": "Kamatia rafiki na mpaka 1000 KSH kwa wageni wote."
  },
  {
    "title_en": "Father's Day Special",
    "title_sw": "Soko Linalounguza",
    "description_en": "All barbershop services 20% off this Father's Day! Perfect gift for dad.",
    "description_sw": "Soko la Babana - discount 20% kwa huduma za barbershop!"
  }
]
```

### Step 6: Save the file (Ctrl+S)

### Step 7: Refresh your website in browser (Ctrl+F5)

Done! Your changes will appear immediately.

---

## VALIDATION & ERROR CHECKING

### How to Check if Your JSON is Valid

Option 1: Use an online JSON validator
- Go to **jsonlint.com**
- Copy and paste your entire data.json content
- Click Validate
- It will show if there are any errors with specific line numbers

Option 2: Check website directly
- If your website stops working or shows errors, something is wrong
- Check for missing commas, extra quotes, mismatched brackets

### Common Errors

**Error:** "Unexpected token" or blank page
- Usually missing comma or quotation mark
- Check the line number shown in browser console (F12)

**Error:** Service/item doesn't show up
- Check the structure matches the example
- Verify all required fields are present
- Make sure it's inside the correct array

**Error:** Text shows weird characters or symbols
- Make sure you're saving the file as UTF-8
- In Notepad: Save As → Encoding: UTF-8

---

## SWAHILI TRANSLATIONS HELP

If you need to add Swahili translations, here are some common phrases:

| English | Swahili |
|---------|---------|
| Haircut | Kunyoa |
| Hair Color | Rangi |
| Styling | Kubuni |
| Treatment | Matibabu |
| Professional | Kwa Ujumbe |
| Expert | Mtaalamu |
| Premium | Bora |
| Service | Huduma |
| Price | Bei |
| Discount | Discount / Ghali |
| Special Offer | Hadidhi |
| Free | Bila Malipo |
| Book Now | Agiza Sasa |
| Contact Us | Wasiliana Nasi |

Or use Google Translate for longer phrases (though review for accuracy).

---

## LIVE WEBSITE UPDATES

### Once You Edit data.json:

1. **Save the file** (Ctrl+S in Notepad)
2. **Refresh your website** in browser
3. **Hard refresh** if needed (Ctrl+F5 or Cmd+Shift+R)
4. **Changes appear immediately** - no restart needed!

### The Update Process
```
You edit data.json 
    ↓
Save the file
    ↓
Refresh browser
    ↓
Website loads your new data
    ↓
Changes appear live
```

---

## BACKUP & SAFETY

### Before Making Big Changes:
1. Make a copy of `data.json` and save it as `data-backup.json`
2. If something goes wrong, you can restore from the backup
3. Keep backups for different time periods (weekly, monthly)

### How to Restore from Backup:
1. If website breaks after edits, replace data.json with your backup copy
2. Rename the broken version to `data-broken.json`
3. Rename your backup to `data.json`
4. Refresh website - should work again

---

## ADVANCED: CUSTOM DATA FIELDS

If you want to add new sections or fields:

1. **For new services:** Follow the existing service format, add new fields consistently
2. **For new staff:** Follow staff format
3. **For new content:** Add a new array at bottom of JSON, then update script.js to render it

**Note:** Changing HTML structure requires technical knowledge. Stick to editing values in data.json for safety.

---

## CONTACTING SUPPORT

If you get stuck:
1. Check this guide again for your specific question
2. Use jsonlint.com to validate your data.json
3. Compare your edit with the examples in this guide
4. Make sure all commas, quotes, and brackets are correct

---

## QUICK REFERENCE: FIELDS TO EDIT

| What to Change | Where | Field | Example |
|---|---|---|---|
| Service Name | data.json > salonServices | `name_en` | "Hair Wash" |
| Service Price | data.json > salonServices | `price` | 1000 |
| Staff Name | data.json > staff | `name` | "John Smith" |
| FAQ Question | data.json > faq | `question_en` | "How to book?" |
| FAQ Answer | data.json > faq | `answer_en` | "Call us at..." |
| Testimonial | data.json > testimonials | `text_en` | "Great service!" |
| Product Name | data.json > products | `name_en` | "Hair Oil" |
| Promotion | data.json > promotions | `title_en` | "Summer Sale" |
| Business Hours | data.json > business | `hours` | "9AM-6PM Daily" |
| Phone Number | data.json > business | `phone` | "+254..." |

---

*Admin Guide Version 1.0 | Created for Beauty's Salon & Barbershop*
