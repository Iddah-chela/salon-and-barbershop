// English translations
const translations = {
    en: {
        // Hero
        'hero-title': "Where Elegance Meets Excellence",
        'hero-subtitle': "Premium Salon & Barbershop Services in Nairobi",
        
        // Features
        'featured-title': "Why Choose Beauty's?",
        'feature1-title': 'Expert Stylists',
        'feature1-text': '12-15+ years of experience in every service',
        'feature2-title': 'Precision Work',
        'feature2-text': 'Attention to detail in every cut and style',
        'feature3-title': 'Premium Products',
        'feature3-text': '100% quality salon-grade materials only',
        'feature4-title': 'Luxury Experience',
        'feature4-text': 'Spa-like ambiance and relaxation',
        
        // Testimonials
        'testimonials-title': 'What Our Clients Say',
        
        // Services
        'services-title': 'Our Services',
        'services-subtitle': 'Explore our premium salon and barbershop offerings',
        'tab-salon': 'Salon Services',
        'tab-barbershop': 'Barbershop Services',
        
        // Pricing
        'pricing-title': 'Pricing',
        'pricing-subtitle': 'Transparent pricing for all our services',
        'price-service': 'Service',
        'price-duration': 'Duration',
        'price-cost': 'Price',
        
        // Gallery
        'gallery-title': 'Gallery',
        'gallery-subtitle': 'See our work and salon ambiance',
        
        // About
        'about-title': 'About Us',
        'about-subtitle': 'Meet Beauty\'s Team',
        
        // Products
        'products-title': 'Our Products',
        'products-subtitle': 'Premium haircare and grooming products',
        'products-order-title': 'Order Now via WhatsApp',
        'products-order-text': 'Browse our products and place your order through WhatsApp for fast delivery within Nairobi!',
        
        // FAQ
        'faq-title': 'Frequently Asked Questions',
        'faq-subtitle': 'Find answers to common questions',
        
        // Footer
        'footer-contact': 'Contact Us',
        'footer-phone': 'Phone:',
        'footer-email': 'Email:',
        'footer-location': 'Location:',
        'footer-hours': 'Business Hours',
        'footer-hours-text': 'Monday - Sunday\n9:00 AM - 6:00 PM',
        'footer-follow': 'Follow Us',
        'footer-policies': 'Policies',
        'footer-cancellation': 'Free cancellation up to 5 hours before appointment',
        'footer-copyright': '© 2024 Beauty\'s Salon & Barbershop. All rights reserved.',
    },
    sw: {
        // Hero
        'hero-title': "Mahali Pa Uangavu Na Ubora",
        'hero-subtitle': "Huduma Bora Za Salon Na Nbrbershop Huko Nairobi",
        
        // Features
        'featured-title': "Kwa Nini Chagua Beauty's?",
        'feature1-title': 'Mtaalamu Mwenye Uzoefu',
        'feature1-text': 'Uzoefu wa miaka 12-15+ katika kila huduma',
        'feature2-title': 'Kazi ya Ujumbe',
        'feature2-text': 'Maelezo ya umakini katika kila kunyoa na kubuni',
        'feature3-title': 'Bidhaa Nzuri',
        'feature3-text': 'Ubora wa asilimia 100 wa salon',
        'feature4-title': 'Uzoefu wa Ajabu',
        'feature4-text': 'Mazingira ya spa na kutulia',
        
        // Testimonials
        'testimonials-title': 'Wageni Wanasema Nini',
        
        // Services
        'services-title': 'Huduma Zetu',
        'services-subtitle': 'Tukubuali huduma bora za salon na barbershop',
        'tab-salon': 'Huduma za Salon',
        'tab-barbershop': 'Huduma za Barbershop',
        
        // Pricing
        'pricing-title': 'Bei',
        'pricing-subtitle': 'Bei safi kwa huduma zote',
        'price-service': 'Huduma',
        'price-duration': 'Muda',
        'price-cost': 'Bei',
        
        // Gallery
        'gallery-title': 'Picha',
        'gallery-subtitle': 'Tazama kazi yetu na salon',
        
        // About
        'about-title': 'Kuhusu Sisi',
        'about-subtitle': 'Kamata Timu Ya Beauty\'s',
        
        // Products
        'products-title': 'Bidhaa Zetu',
        'products-subtitle': 'Bidhaa Bora Za Nchi Na Grooming',
        'products-order-title': 'Agiza Sasa Kupitia WhatsApp',
        'products-order-text': 'Angalia bidhaa yetu na agiza kupitia WhatsApp kwa haraka huko Nairobi!',
        
        // FAQ
        'faq-title': 'Maswali Yanayouliwa Mara Nyingi',
        'faq-subtitle': 'Tafuta majibu ya maswali ya kawaida',
        
        // Footer
        'footer-contact': 'Wasiliana Nasi',
        'footer-phone': 'Simu:',
        'footer-email': 'Barua Pepe:',
        'footer-location': 'Mahali:',
        'footer-hours': 'Saa Za Kazi',
        'footer-hours-text': 'Jumatatu - Jumapili\n9:00 AM - 6:00 PM',
        'footer-follow': 'Ufuate Sisi',
        'footer-policies': 'Sera',
        'footer-cancellation': 'Kugeuza bila malipo saa 5 kabla',
        'footer-copyright': '© 2024 Beauty\'s Salon & Barbershop. Haki zote zimehifadhiwa.',
    }
};

// Current language
let currentLanguage = 'en';

// Update all text elements
function updateTranslations() {
    document.querySelectorAll('[id]').forEach(element => {
        const key = element.id;
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (element.tagName.toLowerCase() === 'input' || element.tagName.toLowerCase() === 'textarea') {
                element.placeholder = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'sw' : 'en';
    document.getElementById('langToggle').textContent = currentLanguage === 'en' ? 'Sw' : 'En';
    updateTranslations();
}
