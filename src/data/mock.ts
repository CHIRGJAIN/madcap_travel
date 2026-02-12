export interface Destination {
  id: string;
  name: string;
  image: string;
  tourCount: number;
  description: string;
}

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  duration: { nights: number; days: number };
  priceRange: string;
  image: string;
  highlights: string[];
  description: string;
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[];
  exclusions: string[];
  tags: string[];
  rating: number;
  bestSeason: string;
  type: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  destination: string;
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  image: string;
  date: string;
  content: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const destinations: Destination[] = [
  { id: "japan", name: "Japan", image: "/images/japan.jpg", tourCount: 24, description: "Land of the Rising Sun" },
  { id: "vietnam", name: "Vietnam", image: "/images/vietnam.jpg", tourCount: 18, description: "Hidden Gems of Southeast Asia" },
  { id: "europe", name: "Europe", image: "/images/europe.jpg", tourCount: 45, description: "Classic European Adventures" },
  { id: "india", name: "India & Subcontinents", image: "/images/india.jpg", tourCount: 32, description: "Incredible India" },
  { id: "switzerland", name: "Switzerland", image: "/images/switzerland.jpg", tourCount: 15, description: "Alpine Paradise" },
  { id: "indonesia", name: "Indonesia", image: "/images/indonesia.jpg", tourCount: 20, description: "Tropical Wonders" },
  { id: "australia", name: "Australia", image: "/images/australia.jpg", tourCount: 22, description: "Down Under Magic" },
];

export const packages: TourPackage[] = [
  {
    id: "japan-cherry-blossom",
    title: "Cherry Blossom Express",
    destination: "japan",
    duration: { nights: 9, days: 10 },
    priceRange: "$3,200 – $4,800",
    image: "/images/japan.jpg",
    highlights: ["Tokyo Skyline Tour", "Kyoto Temples", "Mount Fuji Day Trip", "Bullet Train Experience"],
    description: "Experience the ethereal beauty of Japan during cherry blossom season. From the neon-lit streets of Tokyo to the serene temples of Kyoto, this curated journey blends ancient tradition with modern wonder.",
    itinerary: [
      { day: 1, title: "Arrival in Tokyo", description: "Private airport transfer to your luxury hotel in Shinjuku. Evening welcome dinner at a Michelin-starred kaiseki restaurant." },
      { day: 2, title: "Tokyo Exploration", description: "Guided tour of Senso-ji Temple, Meiji Shrine, and Harajuku. Afternoon shopping in Ginza." },
      { day: 3, title: "Tsukiji & TeamLab", description: "Morning at Tsukiji Outer Market. Afternoon at teamLab Borderless digital art museum." },
      { day: 4, title: "Mount Fuji Day Trip", description: "Full-day excursion to Mount Fuji with stops at Lake Kawaguchi and Oshino Hakkai." },
      { day: 5, title: "Bullet Train to Kyoto", description: "Shinkansen to Kyoto. Afternoon visit to Fushimi Inari and Kiyomizu-dera." },
      { day: 6, title: "Kyoto Temples & Gardens", description: "Full day exploring Arashiyama Bamboo Grove, Golden Pavilion, and tea ceremony." },
      { day: 7, title: "Nara Day Trip", description: "Visit Todai-ji Temple, Nara Park, and Kasuga Grand Shrine." },
      { day: 8, title: "Osaka Adventure", description: "Day trip to Osaka for street food tour in Dotonbori and Osaka Castle." },
      { day: 9, title: "Free Day", description: "Leisure day for personal exploration or optional activities." },
      { day: 10, title: "Departure", description: "Private transfer to Kansai International Airport." },
    ],
    inclusions: ["Luxury hotel accommodation", "Daily breakfast", "Bullet train passes", "Private guided tours", "Airport transfers", "Welcome dinner"],
    exclusions: ["International flights", "Travel insurance", "Personal expenses", "Lunch and dinner (except welcome dinner)"],
    tags: ["Cultural", "City", "Nature"],
    rating: 4.9,
    bestSeason: "Mar – May",
    type: "Cultural",
  },
  {
    id: "swiss-alpine-escape",
    title: "Alpine Escape",
    destination: "switzerland",
    duration: { nights: 7, days: 8 },
    priceRange: "$4,500 – $6,200",
    image: "/images/switzerland.jpg",
    highlights: ["Matterhorn Views", "Glacier Express", "Lake Geneva Cruise", "Swiss Chocolate Tour"],
    description: "Discover the breathtaking beauty of the Swiss Alps with this luxury alpine journey featuring panoramic train rides, lakeside towns, and world-class cuisine.",
    itinerary: [
      { day: 1, title: "Zurich Arrival", description: "Welcome to Switzerland. Private transfer to your lakeside hotel." },
      { day: 2, title: "Lucerne & Mount Pilatus", description: "Cable car to Mount Pilatus summit with panoramic views." },
      { day: 3, title: "Interlaken", description: "Transfer to Interlaken. Afternoon paragliding or lake cruise." },
      { day: 4, title: "Jungfraujoch", description: "Train to the Top of Europe at 3,454m altitude." },
      { day: 5, title: "Glacier Express", description: "Iconic panoramic rail journey through the Alps." },
      { day: 6, title: "Zermatt & Matterhorn", description: "Free day to explore Zermatt with Matterhorn views." },
      { day: 7, title: "Lake Geneva", description: "Transfer to Montreux. Château de Chillon and vineyard tour." },
      { day: 8, title: "Departure", description: "Transfer to Geneva airport." },
    ],
    inclusions: ["5-star hotel stays", "Glacier Express tickets", "Daily breakfast & 3 dinners", "All transfers", "Guided excursions"],
    exclusions: ["International flights", "Travel insurance", "Personal shopping"],
    tags: ["Adventure", "Nature", "Luxury"],
    rating: 4.8,
    bestSeason: "Jun – Sep",
    type: "Adventure",
  },
  {
    id: "bali-tropical-bliss",
    title: "Tropical Bliss Retreat",
    destination: "indonesia",
    duration: { nights: 6, days: 7 },
    priceRange: "$2,100 – $3,400",
    image: "/images/indonesia.jpg",
    highlights: ["Ubud Rice Terraces", "Private Villa Stay", "Temple Ceremonies", "Sunset Sailing"],
    description: "Immerse yourself in Bali's spiritual beauty with luxury villa stays, ancient temple visits, and wellness experiences set against stunning tropical landscapes.",
    itinerary: [
      { day: 1, title: "Arrival in Bali", description: "Welcome flower lei and private transfer to Ubud villa." },
      { day: 2, title: "Ubud Exploration", description: "Tegallalang Rice Terraces, Monkey Forest, and art galleries." },
      { day: 3, title: "Spiritual Journey", description: "Tirta Empul water purification and Gunung Kawi temple." },
      { day: 4, title: "Transfer to Seminyak", description: "Move to beachside luxury resort. Afternoon spa treatment." },
      { day: 5, title: "Island Hopping", description: "Full-day tour to Nusa Penida with snorkeling." },
      { day: 6, title: "Sunset Sailing", description: "Morning at leisure. Evening sunset catamaran cruise." },
      { day: 7, title: "Departure", description: "Farewell breakfast and airport transfer." },
    ],
    inclusions: ["Private villa & resort stay", "Daily breakfast", "Spa treatments", "Sunset cruise", "All transfers"],
    exclusions: ["Flights", "Visa fees", "Travel insurance"],
    tags: ["Wellness", "Cultural", "Beach"],
    rating: 4.7,
    bestSeason: "Apr – Oct",
    type: "Cultural",
  },
  {
    id: "europe-grand-tour",
    title: "Grand European Tour",
    destination: "europe",
    duration: { nights: 13, days: 14 },
    priceRange: "$5,800 – $8,500",
    image: "/images/europe.jpg",
    highlights: ["Paris Eiffel Tower", "Swiss Alps", "Venice Gondola", "Santorini Sunset"],
    description: "The ultimate European experience spanning France, Switzerland, Italy, and Greece. From Parisian elegance to Aegean island magic.",
    itinerary: [
      { day: 1, title: "Paris Arrival", description: "Welcome to the City of Light. Evening Seine river cruise." },
      { day: 2, title: "Paris Highlights", description: "Louvre, Eiffel Tower, Montmartre guided tour." },
      { day: 3, title: "Versailles", description: "Full-day excursion to Palace of Versailles." },
      { day: 4, title: "TGV to Geneva", description: "High-speed train to Switzerland. Lake Geneva evening." },
      { day: 5, title: "Swiss Alps", description: "Day trip to Chamonix and Mont Blanc." },
      { day: 6, title: "Milan", description: "Train to Milan. Duomo and Last Supper viewing." },
      { day: 7, title: "Venice", description: "Gondola ride, St. Mark's Basilica, Murano glass." },
      { day: 8, title: "Florence", description: "Uffizi Gallery, Ponte Vecchio, Tuscan dinner." },
      { day: 9, title: "Rome", description: "Colosseum, Vatican Museums, Trevi Fountain." },
      { day: 10, title: "Rome Free Day", description: "Explore at your own pace or join optional food tour." },
      { day: 11, title: "Flight to Athens", description: "Acropolis and Plaka neighborhood exploration." },
      { day: 12, title: "Santorini", description: "Ferry to Santorini. Oia sunset viewing." },
      { day: 13, title: "Santorini Leisure", description: "Beach day, wine tasting, caldera cruise." },
      { day: 14, title: "Departure", description: "Transfer to Santorini airport." },
    ],
    inclusions: ["4-5 star hotels", "Train passes", "Daily breakfast", "Selected guided tours", "Airport transfers"],
    exclusions: ["International flights", "Most meals", "Travel insurance", "Optional activities"],
    tags: ["Cultural", "City", "Historical"],
    rating: 4.9,
    bestSeason: "Apr – Oct",
    type: "Historical",
  },
  {
    id: "vietnam-heritage",
    title: "Heritage & Flavours",
    destination: "vietnam",
    duration: { nights: 10, days: 11 },
    priceRange: "$2,400 – $3,600",
    image: "/images/vietnam.jpg",
    highlights: ["Ha Long Bay Cruise", "Hoi An Old Town", "Cu Chi Tunnels", "Street Food Tour"],
    description: "From the emerald waters of Ha Long Bay to the vibrant streets of Ho Chi Minh City, discover Vietnam's rich heritage and extraordinary cuisine.",
    itinerary: [
      { day: 1, title: "Hanoi Arrival", description: "Old Quarter walking tour and water puppet show." },
      { day: 2, title: "Hanoi Deep Dive", description: "Ho Chi Minh Mausoleum, Temple of Literature, street food tour." },
      { day: 3, title: "Ha Long Bay", description: "Luxury junk boat cruise through limestone karsts." },
      { day: 4, title: "Ha Long Bay", description: "Kayaking, cave exploration, sunrise tai chi." },
      { day: 5, title: "Fly to Hue", description: "Imperial Citadel and royal tombs." },
      { day: 6, title: "Hoi An", description: "Ancient town, lantern making, cooking class." },
      { day: 7, title: "Hoi An Free Day", description: "Beach, tailor shopping, or bike ride." },
      { day: 8, title: "Ho Chi Minh City", description: "Flight south. War Remnants Museum, Ben Thanh Market." },
      { day: 9, title: "Mekong Delta", description: "Full-day Mekong Delta floating markets tour." },
      { day: 10, title: "Cu Chi Tunnels", description: "Morning tunnel tour. Afternoon spa." },
      { day: 11, title: "Departure", description: "Airport transfer." },
    ],
    inclusions: ["Boutique hotels", "Ha Long Bay cruise", "Domestic flights", "Daily breakfast", "Cooking class"],
    exclusions: ["International flights", "Visa", "Travel insurance"],
    tags: ["Cultural", "Adventure", "Food"],
    rating: 4.8,
    bestSeason: "Oct – Apr",
    type: "Cultural",
  },
  {
    id: "india-golden-triangle",
    title: "Golden Triangle & Beyond",
    destination: "india",
    duration: { nights: 8, days: 9 },
    priceRange: "$2,800 – $4,200",
    image: "/images/india.jpg",
    highlights: ["Taj Mahal Sunrise", "Jaipur Palaces", "Delhi Heritage Walk", "Tiger Safari"],
    description: "Experience India's iconic Golden Triangle — Delhi, Agra, and Jaipur — with an extension to Ranthambore for wildlife encounters.",
    itinerary: [
      { day: 1, title: "Delhi Arrival", description: "Private transfer to heritage hotel. Welcome dinner." },
      { day: 2, title: "Old & New Delhi", description: "Red Fort, Jama Masjid, India Gate, Humayun's Tomb." },
      { day: 3, title: "Agra", description: "Drive to Agra. Afternoon Agra Fort visit." },
      { day: 4, title: "Taj Mahal", description: "Sunrise Taj Mahal visit. Drive to Ranthambore." },
      { day: 5, title: "Tiger Safari", description: "Morning and afternoon jungle safaris." },
      { day: 6, title: "Jaipur", description: "Drive to Jaipur. Evening Nahargarh Fort sunset." },
      { day: 7, title: "Jaipur Exploration", description: "Amber Fort, City Palace, Jantar Mantar, Hawa Mahal." },
      { day: 8, title: "Jaipur Leisure", description: "Shopping, cooking class, or spa day." },
      { day: 9, title: "Departure", description: "Transfer to Jaipur airport." },
    ],
    inclusions: ["Heritage hotel stays", "All transfers", "Safari permits", "Daily breakfast & 3 dinners", "Guided tours"],
    exclusions: ["International flights", "Visa", "Travel insurance", "Camera fees"],
    tags: ["Cultural", "Wildlife", "Historical"],
    rating: 4.7,
    bestSeason: "Oct – Mar",
    type: "Historical",
  },
  {
    id: "australia-outback-coast",
    title: "Outback to Coast",
    destination: "australia",
    duration: { nights: 11, days: 12 },
    priceRange: "$5,200 – $7,800",
    image: "/images/australia.jpg",
    highlights: ["Sydney Opera House", "Great Barrier Reef", "Uluru Sunset", "Melbourne Laneways"],
    description: "Journey from the red heart of Australia to its turquoise coast. Snorkel the Great Barrier Reef, witness Uluru at sunset, and explore vibrant cities.",
    itinerary: [
      { day: 1, title: "Sydney Arrival", description: "Harbour Bridge climb or ferry to Manly Beach." },
      { day: 2, title: "Sydney Icons", description: "Opera House tour, Bondi to Coogee walk, Rocks market." },
      { day: 3, title: "Blue Mountains", description: "Day trip to Blue Mountains and Jenolan Caves." },
      { day: 4, title: "Fly to Uluru", description: "Afternoon Uluru base walk and sunset viewing." },
      { day: 5, title: "Kata Tjuta", description: "Valley of the Winds walk. Evening stargazing dinner." },
      { day: 6, title: "Cairns", description: "Fly to Cairns. Afternoon at leisure." },
      { day: 7, title: "Great Barrier Reef", description: "Full-day reef snorkeling and diving excursion." },
      { day: 8, title: "Daintree Rainforest", description: "Guided rainforest tour and crocodile cruise." },
      { day: 9, title: "Melbourne", description: "Fly to Melbourne. Laneways and street art tour." },
      { day: 10, title: "Great Ocean Road", description: "Full-day Great Ocean Road and 12 Apostles." },
      { day: 11, title: "Melbourne Leisure", description: "Food markets, galleries, or Yarra Valley wine tour." },
      { day: 12, title: "Departure", description: "Airport transfer." },
    ],
    inclusions: ["Premium hotels", "Domestic flights", "Reef excursion", "Daily breakfast", "Guided tours"],
    exclusions: ["International flights", "Visa", "Travel insurance", "Diving certification fees"],
    tags: ["Adventure", "Nature", "City"],
    rating: 4.8,
    bestSeason: "Sep – Nov",
    type: "Adventure",
  },
];

export const testimonials: Testimonial[] = [
  { id: "1", name: "Sarah Mitchell", quote: "Absolutely phenomenal experience! Every detail was meticulously planned. The Taj Mahal at sunrise was a moment I'll treasure forever.", rating: 5, destination: "India" },
  { id: "2", name: "James & Emily Watson", quote: "Our honeymoon in Bali was pure magic. The private villa, sunset cruises, and temple ceremonies exceeded every expectation.", rating: 5, destination: "Indonesia" },
  { id: "3", name: "Michael Chen", quote: "The Switzerland tour was breathtaking. The Glacier Express alone was worth the trip. Impeccable organization throughout.", rating: 5, destination: "Switzerland" },
  { id: "4", name: "Priya Sharma", quote: "As a solo traveler, I felt completely safe and cared for. Japan during cherry blossom season was a dream come true.", rating: 5, destination: "Japan" },
  { id: "5", name: "David & Lisa Thompson", quote: "Third time booking with Vacations Madcap. The Grand European Tour was our best trip yet. Already planning our next adventure!", rating: 5, destination: "Europe" },
];

export const blogs: Blog[] = [
  {
    id: "1", slug: "top-10-destinations-2024",
    title: "Top 10 Must-Visit Destinations for 2024",
    excerpt: "From hidden gems in Southeast Asia to classic European escapes, discover the destinations that should be on every traveler's radar this year.",
    category: "Travel Guide", readTime: 8, image: "/images/europe.jpg", date: "2024-12-15",
    content: "Travel in 2024 promises to be extraordinary. With emerging destinations gaining popularity and classic favorites reinventing themselves, there's never been a better time to explore the world. Here are our top picks for the year ahead.\n\n## 1. Japan\nWith the yen at favorable exchange rates, Japan offers incredible value for luxury travelers. Cherry blossom season remains the peak, but autumn foliage in November is equally stunning.\n\n## 2. Vietnam\nVietnam continues to rise as a must-visit destination. The combination of rich history, extraordinary cuisine, and stunning landscapes makes it irresistible.\n\n## 3. Switzerland\nThe Swiss Alps never go out of style. New luxury lodges and sustainable tourism initiatives make 2024 the perfect year to visit.",
  },
  {
    id: "2", slug: "luxury-honeymoon-guide",
    title: "The Ultimate Luxury Honeymoon Planning Guide",
    excerpt: "Planning the perfect honeymoon? Our comprehensive guide covers everything from choosing the right destination to budgeting for once-in-a-lifetime experiences.",
    category: "Honeymoon", readTime: 12, image: "/images/indonesia.jpg", date: "2024-11-28",
    content: "Your honeymoon should be as special as the love you're celebrating. Here's our expert guide to planning the ultimate romantic getaway.\n\n## Choosing Your Destination\nConsider what you both enjoy: beach relaxation, cultural exploration, adventure activities, or a blend of everything.\n\n## Budget Planning\nAllocate 10-15% of your wedding budget for the honeymoon. Luxury doesn't always mean expensive — Southeast Asia offers incredible value.",
  },
  {
    id: "3", slug: "solo-travel-safety-tips",
    title: "Solo Travel: Safety Tips for the Modern Explorer",
    excerpt: "Solo travel is one of life's most rewarding experiences. Here are essential safety tips to ensure your journey is as smooth as it is memorable.",
    category: "Tips", readTime: 6, image: "/images/japan.jpg", date: "2024-11-10",
    content: "Solo travel transforms you. It builds confidence, fosters independence, and creates stories you'll tell for years. Here's how to do it safely.\n\n## Before You Go\nShare your itinerary with trusted contacts. Register with your country's embassy. Research local customs and emergency numbers.\n\n## On the Ground\nTrust your instincts. Keep digital copies of important documents. Stay in well-reviewed accommodations.",
  },
  {
    id: "4", slug: "sustainable-luxury-travel",
    title: "How to Travel Luxuriously and Sustainably",
    excerpt: "Luxury and sustainability aren't mutually exclusive. Discover how conscious choices can make your travels both indulgent and responsible.",
    category: "Sustainability", readTime: 7, image: "/images/switzerland.jpg", date: "2024-10-22",
    content: "The luxury travel industry is undergoing a green revolution. Here's how you can enjoy premium experiences while minimizing your environmental impact.",
  },
];

export const services: ServiceItem[] = [
  { id: "1", title: "Flights & Accommodations", description: "Premium bookings with exclusive rates at the world's finest airlines and hotels.", icon: "Plane" },
  { id: "2", title: "Worldwide Destination Experts", description: "In-depth knowledge of 69+ countries with local insider connections.", icon: "Globe" },
  { id: "3", title: "Dedicated CRM Support", description: "Your personal travel consultant available 24/7 throughout your journey.", icon: "Headphones" },
  { id: "4", title: "Visa Assistance", description: "Complete visa processing and documentation support for hassle-free travel.", icon: "FileCheck" },
  { id: "5", title: "Customised Travel Itineraries", description: "Bespoke trip planning tailored to your preferences, pace, and interests.", icon: "Map" },
  { id: "6", title: "Corporate Travel Solutions", description: "End-to-end business travel management for companies of all sizes.", icon: "Briefcase" },
];

export const offers = [
  { id: "1", title: "Honeymoon Tour", discount: "25% OFF", description: "Celebrate love with our curated romantic escapes to the world's most enchanting destinations.", image: "/images/indonesia.jpg", cta: "Book a Trip" },
  { id: "2", title: "Refreshment Tour", discount: "35% OFF", description: "Recharge your soul with wellness retreats, spa getaways, and serene nature escapes.", image: "/images/switzerland.jpg", cta: "Book a Trip" },
  { id: "3", title: "Family Tour", discount: "35% OFF", description: "Create lasting memories with kid-friendly adventures and family bonding experiences.", image: "/images/australia.jpg", cta: "Book a Trip" },
];
