window.BEAUTYS_SITE_DATA = {
  business: {
    name: "Beauty's Salon & Barbershop",
    tagline: "Where Elegance Meets Excellence",
    owner: "Iddah Chelangat",
    phone: "+254 112 877 755",
    email: "iddahchelangat1@gmail.com",
    whatsapp: "+254112877755",
    address: "Lavington, Nairobi",
    city: "Nairobi, Kenya",
    hours: "Monday - Sunday: 9:00 AM - 6:00 PM",
    cancellationPolicy: "Free cancellation up to 5 hours before appointment",
    depositRequired: true,
    social: {
      instagram: "https://instagram.com/beautys_salon_barbershop",
      facebook: "https://facebook.com/beautys-salon-barbershop",
      tiktok: "https://tiktok.com/@beautys_salon"
    }
  },
  modeCopy: {
    salon: {
      heroImage: "../images/hero-salon.png",
      badge: "Luxury Salon Mode",
      en: {
        eyebrow: "Salon Experience",
        title: "Luxury Hair, Color, and Beauty Care",
        subtitle: "Beautiful elegance, premium service, and a calm space designed for women who want polished results.",
        description: "From silk presses to braids, color, nails, and deep conditioning, every detail is tuned for a soft, premium salon experience.",
        highlights: ["Color specialists", "Protective styling", "Nail care", "Deep treatment"],
        ctaPrimary: "Explore Salon Services",
        ctaSecondary: "Book Salon on WhatsApp"
      },
      sw: {
        eyebrow: "Uzoefu wa Salon",
        title: "Huduma za Nchi, Rangi na Urembo za Kifahari",
        subtitle: "Urembo wa zambarau nyeusi, huduma za ubora, na nafasi tulivu kwa wanawake wanaotaka matokeo safi.",
        description: "Kuanzia silk press hadi braids, rangi, kucha na deep conditioning, kila kitu kimepangwa kwa uzoefu wa salon laini na wa kifahari.",
        highlights: ["Wataalamu wa rangi", "Mitindo ya kinga", "Huduma ya kucha", "Matibabu ya kina"],
        ctaPrimary: "Angalia Huduma za Salon",
        ctaSecondary: "Book Salon kupitia WhatsApp"
      },
      stats: [
        { value: "12+", label: "premium services" },
        { value: "5h", label: "free cancellation window" },
        { value: "30%", label: "deposit to confirm" }
      ]
    },
    barber: {
      heroImage: "../images/hero-barber.jpg",
      badge: "Precision Barber Mode",
      en: {
        eyebrow: "Barbershop Experience",
        title: "Sharp Fades, Clean Lines, and Confident Style",
        subtitle: "Deep luxury, crisp detailing, and a barbershop atmosphere built for precision and speed.",
        description: "From classic cuts to beard shaping, fades, hot towel shaves, and line-ups, the barber side keeps every client looking sharp.",
        highlights: ["Fades & tapers", "Beard sculpting", "Hot shaves", "Line-ups"],
        ctaPrimary: "Explore Barber Services",
        ctaSecondary: "Book Barber on WhatsApp"
      },
      sw: {
        eyebrow: "Uzoefu wa Barber",
        title: "Fade Kali, Mistari Safi na Mtindo wa Kujiamini",
        subtitle: "Anasa ya bluu ya kina, maelezo safi, na mazingira ya barber yaliyojengwa kwa usahihi na kasi.",
        description: "Kuanzia classic cuts hadi beard shaping, fades, hot towel shaves, na line-ups, upande wa barber humfanya kila mteja aonekane safi.",
        highlights: ["Fades na taper", "Umbo la ndevu", "Shave ya joto", "Line-ups"],
        ctaPrimary: "Angalia Huduma za Barber",
        ctaSecondary: "Book Barber kupitia WhatsApp"
      },
      stats: [
        { value: "10+", label: "barber services" },
        { value: "5h", label: "free cancellation window" },
        { value: "30%", label: "deposit to confirm" }
      ]
    }
  },
  salonServices: [
    {
      id: "s1",
      icon: "scissors",
      image: "assets/images/service-s1.jpg",
      imageAlt: "Classic haircut and style",
      name_en: "Classic Haircut & Style",
      name_sw: "Kunyoa na Kubuni",
      price: 1500,
      duration: "45 min",
      description_en: "Clean cut, soft finish, and styling tailored to your face shape.",
      description_sw: "Kunyoa safi, umaliziaji laini, na kubuni kulingana na uso wako."
    },
    {
      id: "s2",
      icon: "palette",
      image: "assets/images/service-s2.jpg",
      imageAlt: "Hair color treatment",
      name_en: "Hair Color Treatment",
      name_sw: "Matibabu ya Rangi ya Nchi",
      price: 3500,
      duration: "2 hours",
      description_en: "Rich color application with glossy, salon-grade treatment.",
      description_sw: "Rangi yenye mwanga na matibabu ya kiwango cha juu."
    },
    {
      id: "s3",
      icon: "braid",
      image: "assets/images/service-s3.jpg",
      imageAlt: "Braiding and weaving service",
      name_en: "Braiding & Weaving",
      name_sw: "Kusuka na Kununa",
      price: 2500,
      duration: "1.5 - 3 hours",
      description_en: "Protective braids, cornrows, and neat weaving work.",
      description_sw: "Mitindo ya kinga, cornrows, na kununa kwa usafi."
    },
    {
      id: "s4",
      icon: "droplet",
      image: "assets/images/service-s4.jpg",
      imageAlt: "Hair wash and deep conditioning",
      name_en: "Hair Wash & Deep Conditioning",
      name_sw: "Kuosha na Kuimarisha Nchi",
      price: 1000,
      duration: "45 min",
      description_en: "A relaxing wash, nourishing mask, and soft finish.",
      description_sw: "Kuosha kwa utulivu, mask ya kulisha, na mwisho laini."
    },
    {
      id: "s5",
      icon: "sparkles",
      image: "assets/images/service-s5.jpg",
      imageAlt: "Spa pedicure service",
      name_en: "Spa Pedicure",
      name_sw: "Pedicure ya Spa",
      price: 1800,
      duration: "1 hour",
      description_en: "Soak, shape, massage, and premium polish in one session.",
      description_sw: "Kuloweka, kuchonga, massage, na polish ya ubora."
    },
    {
      id: "s6",
      icon: "hand-sparkles",
      image: "assets/images/service-s6.jpg",
      imageAlt: "Manicure service",
      name_en: "Manicure Service",
      name_sw: "Huduma ya Mikono",
      price: 1500,
      duration: "50 min",
      description_en: "Elegant manicure with gel or classic polish options.",
      description_sw: "Manicure ya kifahari kwa gel au polish ya kawaida."
    }
  ],
  barbershopServices: [
    {
      id: "b1",
      icon: "clipper",
      image: "assets/images/service-b1.jpg",
      imageAlt: "Classic barbershop cut",
      name_en: "Classic Barbershop Cut",
      name_sw: "Kunyoa Kawaida",
      price: 800,
      duration: "30 min",
      description_en: "Clean traditional cut with sharp finish and quick turnaround.",
      description_sw: "Kunyoa safi ya jadi yenye umaliziaji mkali."
    },
    {
      id: "b2",
      icon: "fade",
      image: "assets/images/service-b2.jpg",
      imageAlt: "Premium fade and design",
      name_en: "Premium Fade & Design",
      name_sw: "Fade na Muundo",
      price: 1200,
      duration: "40 min",
      description_en: "Custom fade, pattern work, and crisp detailing.",
      description_sw: "Fade maalum, michoro, na maelezo ya usahihi."
    },
    {
      id: "b3",
      icon: "beard",
      image: "assets/images/service-b3.jpg",
      imageAlt: "Beard grooming and shape",
      name_en: "Beard Grooming & Shape",
      name_sw: "Kutunza Ndevu",
      price: 700,
      duration: "30 min",
      description_en: "Trim, shape, and conditioning for a defined beard line.",
      description_sw: "Kupunguza, kuchora, na kutia mafuta kwa ndevu."
    },
    {
      id: "b4",
      icon: "razor",
      image: "assets/images/service-b4.jpg",
      imageAlt: "Hot towel shave",
      name_en: "Hot Towel Shave",
      name_sw: "Kunyolewa kwa Taulo ya Joto",
      price: 1500,
      duration: "45 min",
      description_en: "Luxury shave with warm towel prep and soothing finish.",
      description_sw: "Kunyolewa kwa anasa na taulo ya joto na mwisho wa utulivu."
    },
    {
      id: "b5",
      icon: "ruler-horizontal",
      image: "assets/images/service-b5.jpg",
      imageAlt: "Line up and detailing",
      name_en: "Line-Up & Detailing",
      name_sw: "Line-up na Maelezo",
      price: 600,
      duration: "20 min",
      description_en: "Sharp hairline work and careful edge cleanup.",
      description_sw: "Maelezo ya mstari wa nywele na usafishaji makini."
    },
    {
      id: "b6",
      icon: "head-side-medical",
      image: "assets/images/service-b6.jpg",
      imageAlt: "Scalp treatment",
      name_en: "Scalp Treatment",
      name_sw: "Matibabu ya Kichwa",
      price: 1000,
      duration: "45 min",
      description_en: "Therapeutic scalp massage with premium oils and care.",
      description_sw: "Massage ya kichwa kwa mafuta bora na utunzaji."
    }
  ],
  staff: [
    {
      id: 1,
      name: "Grace Kamau",
      role_en: "Senior Stylist & Creative Director",
      role_sw: "Mtaalamu Mkuu wa Mitindo",
      bio_en: "Grace specializes in color transformations and polished salon finishes. Her eye for detail and calm approach make her a client favorite.",
      bio_sw: "Grace hufanya mabadiliko ya rangi na mwisho wa salon wenye ustadi. Umakini wake na utulivu humpa nafasi ya kwanza kwa wateja.",
      specialty: "Color, Styling, Finish Work"
    },
    {
      id: 2,
      name: "Amara Kipchoge",
      role_en: "Braiding Specialist",
      role_sw: "Mtaalamu wa Kusuka",
      bio_en: "Amara is known for neat braids, fast hands, and beautiful protective styles that last.",
      bio_sw: "Amara anajulikana kwa usafi wa usokaji, kasi, na mitindo ya kinga inayodumu.",
      specialty: "Braids, Cornrows, Weaves"
    },
    {
      id: 3,
      name: "James Omondi",
      role_en: "Head Barber & Fade Master",
      role_sw: "Fundi Mkuu wa Nywele",
      bio_en: "James delivers precise fades and clean classic cuts that keep clients coming back.",
      bio_sw: "James huleta fades za usahihi na kunyoa safi kwa mtindo wa kisasa na wa jadi.",
      specialty: "Fades, Cuts, Barber Detailing"
    },
    {
      id: 4,
      name: "Zainab Hassan",
      role_en: "Nail Technician",
      role_sw: "Mtaalamu wa Kuchora Kucha",
      bio_en: "Zainab balances speed with care, creating elegant nail looks in a relaxed setting.",
      bio_sw: "Zainab huleta kasi na uangalifu, akitengeneza kucha za kifahari kwa utulivu.",
      specialty: "Manicure, Pedicure, Nail Art"
    },
    {
      id: 5,
      name: "Marcus Kiplagat",
      role_en: "Master Barber & Beard Specialist",
      role_sw: "Fundi wa Ndevu",
      bio_en: "Marcus is the go-to barber for sharp beard lines, hot towel shaves, and premium grooming.",
      bio_sw: "Marcus ndiye fundi wa ndevu, shaving ya joto, na grooming yenye ubora wa juu.",
      specialty: "Beards, Shaves, Line-Ups"
    }
  ],
  testimonials: [
    {
      name: "Priya Singh",
      text_en: "The team understood exactly what I wanted. My color came out rich, glossy, and very elegant.",
      text_sw: "Timu ilielewa kabisa nilichotaka. Rangi yangu ilitoka nzuri, yenye mwanga, na ya kifahari.",
      rating: 5,
      service: "Hair Color Treatment"
    },
    {
      name: "David Kariuki",
      text_en: "James gives the sharpest fade I have had in Nairobi. The finish is always clean.",
      text_sw: "James hunipa fade kali zaidi Nairobi. Mwisho huwa safi kila wakati.",
      rating: 5,
      service: "Premium Fade & Design"
    },
    {
      name: "Sophie Mwangi",
      text_en: "Beautiful braids, neat parting, and no rush. The whole appointment felt premium.",
      text_sw: "Braids nzuri, mistari safi, na hakuna haraka. Uzoefu mzima ulikuwa wa kifahari.",
      rating: 5,
      service: "Braiding & Weaving"
    },
    {
      name: "Ahmed Hassan",
      text_en: "The hot towel shave and beard trim were top quality. I left looking sharp.",
      text_sw: "Kunyolewa kwa taulo ya joto na trimming ya ndevu vilikuwa vya kiwango cha juu. Nilitoka nikiwa nadhifu.",
      rating: 5,
      service: "Hot Towel Shave"
    },
    {
      name: "Natalie Okonkwo",
      text_en: "Finally a salon that feels luxurious from the welcome to the final styling.",
      text_sw: "Hatimaye salon yenye hisia ya anasa kuanzia mapokezi hadi mwisho wa staili.",
      rating: 5,
      service: "Hair Wash & Deep Conditioning"
    }
  ],
  products: [
    {
      id: "p1",
      icon: "bottle-droplet",
      image: "assets/images/product-oil.jpg",
      imageAlt: "Premium hair growth oil",
      name_en: "Premium Hair Growth Oil",
      name_sw: "Mafuta ya Kukua kwa Nchi",
      price: 2200,
      description_en: "A natural blend with argan and coconut oil for shine and growth.",
      description_sw: "Mchanganyiko wa asili wa argan na nazi kwa mwanga na ukuaji."
    },
    {
      id: "p2",
      icon: "mask",
      image: "assets/images/product-mask.jpg",
      imageAlt: "Deep conditioning mask",
      name_en: "Deep Conditioning Mask",
      name_sw: "Mask ya Kuimarisha Nchi",
      price: 1800,
      description_en: "Repair dryness and soften hair with a salon-grade treatment mask.",
      description_sw: "Hurekebisha ukavu na kulainisha nchi kwa mask ya salon."
    },
    {
      id: "p3",
      icon: "soap",
      image: "assets/images/product-shampoo.jpg",
      imageAlt: "Luxury shampoo bar",
      name_en: "Luxury Shampoo Bar",
      name_sw: "Sabuni ya Kuosha ya Kifahari",
      price: 1200,
      description_en: "Eco-friendly shampoo bar that lasts longer and lathers beautifully.",
      description_sw: "Sabuni ya kuosha rafiki kwa mazingira inayodumu zaidi na kutoa povu nzuri."
    },
    {
      id: "p4",
      icon: "spray-can",
      image: "assets/images/product-leavein.jpg",
      imageAlt: "Leave-in conditioner",
      name_en: "Leave-In Conditioner",
      name_sw: "Conditioner ya Kuachwa Ndani",
      price: 1500,
      description_en: "Lightweight daily care that detangles and protects your hair.",
      description_sw: "Utunzaji wa kila siku unaosaidia kuchana na kulinda nchi."
    },
    {
      id: "p5",
      icon: "beard",
      image: "assets/images/product-beard.jpg",
      imageAlt: "Beard oil and balm duo",
      name_en: "Beard Oil & Balm Duo",
      name_sw: "Mafuta na Balm ya Ndevu",
      price: 2500,
      description_en: "Premium grooming set for beard softness, shape, and shine.",
      description_sw: "Seti ya grooming kwa ulaini, umbo, na mwanga wa ndevu."
    },
    {
      id: "p6",
      icon: "sparkles",
      image: "assets/images/product-spray.jpg",
      imageAlt: "Volumizing hair spray",
      name_en: "Volumizing Hair Spray",
      name_sw: "Spray ya Kuongeza Volumu",
      price: 1000,
      description_en: "A lightweight finishing spray for lift, hold, and body.",
      description_sw: "Spray nyepesi ya kuongeza volumu, hold, na muonekano."
    }
  ],
  faq: [
    {
      question_en: "How do I book an appointment?",
      question_sw: "Ninawekaje nafasi?",
      answer_en: "Book by WhatsApp, phone call, or by visiting us. For best availability, please book at least 24 hours ahead.",
      answer_sw: "Unaweza ku-book kupitia WhatsApp, simu, au kwa kutembelea duka. Bora u-book angalau saa 24 kabla."
    },
    {
      question_en: "What is your cancellation policy?",
      question_sw: "Sera ya kughairi ni ipi?",
      answer_en: "Cancellations are free up to 5 hours before the appointment time. After that, a 50% fee may apply.",
      answer_sw: "Kughairi ni bure hadi saa 5 kabla ya muda wa huduma. Baada ya hapo, ada ya 50% inaweza kutozwa."
    },
    {
      question_en: "Do you accept walk-ins?",
      question_sw: "Mnabali wateja wa bila booking?",
      answer_en: "Yes, walk-ins are welcome depending on availability. Booking is still recommended for faster service.",
      answer_sw: "Ndiyo, wageni wa bila booking wanakaribishwa kulingana na nafasi. Booking inapendekezwa kwa huduma ya haraka."
    },
    {
      question_en: "Do you offer gift cards?",
      question_sw: "Mnatoa gift cards?",
      answer_en: "Yes. Gift cards are available in 2,000, 5,000, and 10,000 KSH values.",
      answer_sw: "Ndiyo. Gift cards zinapatikana kwa 2,000, 5,000, na 10,000 KSH."
    },
    {
      question_en: "Is a deposit required?",
      question_sw: "Kuna deposit?",
      answer_en: "Yes, we require a 30% deposit to confirm the booking. The remaining balance is paid after service.",
      answer_sw: "Ndiyo, tunahitaji deposit ya 30% kuthibitisha booking. Bakia hulipwa baada ya huduma."
    },
    {
      question_en: "Do you have a loyalty program?",
      question_sw: "Kuna loyalty program?",
      answer_en: "Yes. Every 5th visit gets 15% off the next service, and regular customers earn extra perks.",
      answer_sw: "Ndiyo. Ziara ya 5 hupata punguzo la 15% kwenye huduma inayofuata, na wateja wa mara kwa mara hupata zawadi zaidi."
    },
    {
      question_en: "Can I buy products online?",
      question_sw: "Naweza kununua bidhaa mtandaoni?",
      answer_en: "Yes. Browse the products section and place orders through WhatsApp for Nairobi delivery.",
      answer_sw: "Ndiyo. Angalia sehemu ya bidhaa na uagize kupitia WhatsApp kwa usafirishaji ndani ya Nairobi."
    },
    {
      question_en: "What languages do you speak?",
      question_sw: "Mnanena lugha gani?",
      answer_en: "Our team speaks English and Swahili, so clients can choose the language they are most comfortable with.",
      answer_sw: "Timu yetu inazungumza Kiingereza na Kiswahili, hivyo mteja anaweza kuchagua lugha anayoipenda."
    }
  ],
  promotions: [
    {
      title_en: "New Client Welcome Offer",
      title_sw: "Ofa ya Karibu Wateja Wapya",
      description_en: "First-time clients get 20% off any single service when they book through WhatsApp.",
      description_sw: "Wateja wapya hupata punguzo la 20% kwa huduma moja wanapo-book kupitia WhatsApp."
    },
    {
      title_en: "Style Combo Deal",
      title_sw: "Deal ya Huduma Pamoja",
      description_en: "Book two services in one visit and save 15% on the lower-priced service.",
      description_sw: "Uki-book huduma mbili kwa ziara moja, pata punguzo la 15% kwenye huduma ya bei ya chini."
    },
    {
      title_en: "Refer a Friend Bonus",
      title_sw: "Bonasi ya Kumleta Rafiki",
      description_en: "Refer a friend and both of you receive 1,000 KSH credit toward your next visit.",
      description_sw: "Mletee rafiki na nyote wawili mnapata credit ya 1,000 KSH kwa ziara inayofuata."
    }
  ]
};
