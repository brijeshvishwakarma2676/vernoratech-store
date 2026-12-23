// PRICES ARE DRAFTS: change `price` (in rupees) here. Set it to null to show "Ask for price".
// mobile: false = no phone screenshot. liveUrl: null = no "Open live site" button.
const list = [
  {
    slug: 'salman-malik-unisex-salon', name: 'Salman Malik Salon & Academy', category: 'Salon & Beauty', price: 24999, featured: true,
    summary: 'A multi-page site for a Mumbai salon and beauty academy, with services, student work and quick booking.',
    features: ['Service pages', 'Student showcase', 'Booking buttons that stay on screen', 'Local Google search setup'],
    keywords: 'hair makeup bridal nails tattoo parlour', liveUrl: 'https://salman-malik-unisex-salon.vercel.app/',
  },
  {
    slug: 'elite-hair-and-spa', name: 'Elite Hair & Spa', category: 'Salon & Beauty', price: 19999, mobile: false,
    summary: 'A rich, photo-led landing page for a premium salon and spa.',
    features: ['Service menu', 'Before and after slider', 'Photo sliders', 'WhatsApp button'],
    keywords: 'massage stylist parlour', liveUrl: 'https://elite-hair-and-spa.vercel.app/',
  },
  {
    slug: 'harmony-studio', name: 'Harmony Studio', category: 'Fitness', price: 24999, featured: true,
    summary: 'A website for a Mumbai dance, yoga and Zumba studio.',
    features: ['Class pages', 'Photo gallery', 'Join now form', 'Smooth page motion'],
    keywords: 'zumba dance classes gym', liveUrl: 'https://www.harmonystudio.co.in/',
  },
  {
    slug: 'eg-earth-fitness-gym', name: 'EG Earth Fitness Gym', category: 'Fitness', price: 14999, featured: true,
    summary: 'A bold, dark gym website with schedules and training options.',
    features: ['Class schedule', 'Training options', 'Strong full-screen photos'],
    keywords: 'workout trainer yoga', liveUrl: 'https://eg-earth-fitness-gym-portfolio.vercel.app/',
  },
  {
    slug: 'premium-fitness-portfolio', name: 'Iron Forge Fitness', category: 'Fitness', price: 19999, mobile: false,
    summary: 'A high-energy gym site with memberships, coaching and a free trial button.',
    features: ['Membership section', 'Class schedule', 'Free trial enquiry'],
    keywords: 'gym workout trainer', liveUrl: 'https://premium-fitness-portfolio.vercel.app/',
  },
  {
    slug: 'healthcare-landing-page', name: 'Amar Healthcare', category: 'Health', price: 14999, featured: true,
    summary: 'A calm, reassuring website for a family clinic, with doctors and appointments.',
    features: ['Doctor profiles', 'Services list', 'Appointment request'],
    keywords: 'clinic hospital doctor medical', liveUrl: 'https://healthcare-landing-page-directions.vercel.app/',
  },
  {
    slug: 'premium-healthcare-portfolio', name: 'CarePoint Clinic', category: 'Health', price: 24999,
    summary: 'A clean multi-page clinic website where patients can find a service and book.',
    features: ['Doctor profiles', 'Find a time search', 'Patient services', 'Appointment booking flow'],
    keywords: 'hospital doctor medical', liveUrl: 'https://premium-healthcare-portfolio.vercel.app/',
  },
  {
    slug: 'premium-dining-restaurant', name: 'The Gourmet Table', category: 'Restaurant', price: 24999, featured: true, mobile: false,
    summary: 'A fine-dining website with a full menu, chef profiles and table reservations.',
    features: ['Menu with filters', 'Table reservation form', 'Chef profiles', 'Photo-led pages'],
    keywords: 'food cafe hotel menu dining', liveUrl: 'https://premium-dining-restaurant.vercel.app/',
  },
  {
    slug: 'royal-wedding-studios', name: 'Majestic Weddings', category: 'Art & Weddings', price: 24999, featured: true, mobile: false,
    summary: 'A cinematic website for a wedding photography and film studio.',
    features: ['Photo galleries', 'Wedding films', 'Couple stories', 'Check availability form'],
    keywords: 'photographer photography video events', liveUrl: 'https://royal-wedding-studios.vercel.app/',
  },
  {
    slug: 'artsify-gallery', name: 'Artsify Gallery', category: 'Art & Weddings', price: 14999, mobile: false,
    summary: 'An online gallery for a custom portrait artist who takes commissions.',
    features: ['Artwork gallery', 'Commission requests', 'Smooth image loading'],
    keywords: 'portrait sketch painting artist gift', liveUrl: null,
  },
  {
    slug: 'invent-fine-art-v4', name: 'Invent Fine Art: Industrial', category: 'Manufacturing & Export', price: 34999,
    summary: 'A searchable catalogue of 105 designs for a Mumbai maker of sculptures, planters and GRC products.',
    features: ['Product catalogue with design codes', 'Quote form with file upload', 'Project galleries', 'Pages built for Google search'],
    keywords: 'factory manufacturer sculpture planter b2b', liveUrl: 'https://inventfineart-landing-page-v4.vercel.app/',
  },
  {
    slug: 'invent-fine-art-v2', name: 'Invent Fine Art: Editorial', category: 'Manufacturing & Export', price: 34999,
    summary: 'The same catalogue in a softer gallery style, with serif headlines and bronze details.',
    features: ['Product catalogue', 'Quote form', 'Project galleries', 'Line drawings'],
    keywords: 'factory manufacturer sculpture planter b2b', liveUrl: 'https://inventfineart-landing-page-v2.vercel.app/',
  },
  {
    slug: 'tanisi-impex', name: 'Tanisi Impex', category: 'Manufacturing & Export', price: 39999, mobile: false,
    summary: 'A wholesale export website with a product catalogue, quotation requests and an admin panel.',
    features: ['Export catalogue', 'Quotation requests', 'Admin panel to edit products', 'Automatic emails'],
    keywords: 'import wholesale b2b trading rice spices', liveUrl: 'https://tanisiimpex.com/',
  },
  {
    slug: 'shopcanvas-ecommerce', name: 'ShopCanvas Store', category: 'Shop & Showroom', price: 34999,
    summary: 'An online shop with a cart, checkout and several colour themes to choose from.',
    features: ['Product pages', 'Cart and checkout', 'Theme switcher', 'App-style menu on phones'],
    keywords: 'ecommerce online shop retail fashion', liveUrl: 'https://shopcanvas-multi-theme-ecommerce.vercel.app/',
  },
  {
    slug: 'sr-motors-portfolio', name: 'SR Motors', category: 'Shop & Showroom', price: 19999,
    summary: 'A showroom website for an electric motorcycle dealer, with specs and test rides.',
    features: ['Bike specifications', 'Colour selector', 'Test ride booking', 'Call button'],
    keywords: 'bike car ev dealer automobile', liveUrl: 'https://sr-motors-oben-portfolio.vercel.app/',
  },
  {
    slug: 'baba-properties', name: 'Baba Properties', category: 'Property & Finance', price: 19999,
    summary: 'A website for a redevelopment and property consultant, built to bring in enquiries.',
    features: ['Project cards', 'Consultation form', 'WhatsApp button'],
    keywords: 'real estate builder flats broker', liveUrl: 'https://babaproperties.vercel.app/',
  },
  {
    slug: 'smart-file-solutions', name: 'Smart File Solutions', category: 'Property & Finance', price: 14999,
    summary: 'A clear, easy-to-read website for a tax and business registration consultant.',
    features: ['Service pages', 'Enquiry form', 'Simple layout for every age'],
    keywords: 'gst tax ca accountant legal', liveUrl: 'https://smartfilesolutions.in/',
  },
  {
    slug: 'premium-course-portal', name: 'SkillForge Academy', category: 'Education & NGO', price: 59999,
    summary: 'An online learning platform with courses, video lessons and a student dashboard.',
    features: ['Course catalogue', 'Video lessons', 'Progress tracking', 'Student dashboard'],
    keywords: 'coaching classes school lms course', liveUrl: 'https://premium-course-portal.vercel.app/',
  },
  {
    slug: 'veeru-social-welfare', name: 'Veeru Social Welfare', category: 'Education & NGO', price: 14999, mobile: false,
    summary: 'A warm website for an NGO, showing its programmes and inviting volunteers.',
    features: ['Programme pages', 'Volunteer sign-up', 'Donate button'],
    keywords: 'charity trust donation volunteer', liveUrl: 'https://veeru-social-welfare-website.vercel.app/',
  },
  {
    slug: 'pointnest-saas', name: 'PointNest Rewards', category: 'Software', price: 99999,
    summary: 'A customer loyalty app where shops give and track reward points.',
    features: ['Secure login', 'Points and rewards', 'Merchant dashboard'],
    keywords: 'saas loyalty crm app', liveUrl: 'https://point-nest.vercel.app/',
  },
  {
    slug: 'generic-email-service', name: 'PointNest Email System', category: 'Software', price: 49999, mobile: false,
    summary: 'A system that sends customer emails, alerts and newsletters automatically.',
    features: ['Automatic emails', 'Personalised templates', 'Newsletters and alerts'],
    keywords: 'newsletter automation smtp notification', liveUrl: null,
  },
]

export const products = list.map((p) => ({
  ...p,
  image: `/shots/${p.slug}.webp`,
  mobileImage: p.mobile === false ? null : `/shots/${p.slug}-mobile.webp`,
}))

export const categories = [...new Set(products.map((p) => p.category))]
export const getProduct = (slug) => products.find((p) => p.slug === slug)

// Home page picker: "I run ..."
export const businesses = [
  ['a salon', 'salman-malik-unisex-salon'],
  ['a gym', 'eg-earth-fitness-gym'],
  ['a dance studio', 'harmony-studio'],
  ['a clinic', 'healthcare-landing-page'],
  ['a restaurant', 'premium-dining-restaurant'],
  ['a wedding studio', 'royal-wedding-studios'],
  ['a factory', 'invent-fine-art-v4'],
  ['an export business', 'tanisi-impex'],
  ['an online shop', 'shopcanvas-ecommerce'],
  ['a bike showroom', 'sr-motors-portfolio'],
  ['a property firm', 'baba-properties'],
  ['a tax consultancy', 'smart-file-solutions'],
  ['a coaching academy', 'premium-course-portal'],
  ['an NGO', 'veeru-social-welfare'],
]
