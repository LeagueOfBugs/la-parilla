export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  image_url: string;
  category: "live_music" | "sports" | "tasting" | "special" | "community";
  featured: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: "apparel" | "accessories" | "drinkware" | "food";
  in_stock: boolean;
}

export interface Reservation {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  party_size: number;
  occasion: string;
  special_requests: string;
  status: "pending" | "confirmed" | "cancelled" | "completed" | "no_show";
  notes: string;
}

export interface Review {
  id: string;
  author_name: string;
  rating: number;
  comment: string;
  featured: boolean;
  approved: boolean;
}

export const events: Event[] = [
  {
    id: "1",
    title: "Live Tango Night",
    description:
      "Enjoy an evening of live tango music and dancing. Featuring renowned Buenos Aires musicians and professional dancers.",
    date: "2026-04-10",
    time: "8:00 PM - 11:00 PM",
    image_url:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800&q=80",
    category: "live_music",
    featured: true,
  },
  {
    id: "2",
    title: "Argentine Wine Tasting",
    description:
      "Sample premium Malbecs and Torrontés from Mendoza's finest vineyards, paired with house-made charcuterie.",
    date: "2026-04-17",
    time: "6:00 PM - 8:00 PM",
    image_url:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    category: "tasting",
    featured: true,
  },
  {
    id: "3",
    title: "Fútbol Watch Party: Boca vs River",
    description:
      "The Superclásico on the big screen! Drink specials, empanada platters, and the best atmosphere in Binghamton.",
    date: "2026-04-25",
    time: "3:00 PM - 6:00 PM",
    image_url:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80",
    category: "sports",
    featured: false,
  },
  {
    id: "4",
    title: "Asado Masterclass",
    description:
      "Learn the art of Argentine grilling from our head chef. Includes all meats, sides, and a bottle of Malbec to take home.",
    date: "2026-05-03",
    time: "12:00 PM - 3:00 PM",
    image_url:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    category: "special",
    featured: true,
  },
  {
    id: "5",
    title: "Sunday Community Brunch",
    description:
      "A family-style Argentine brunch with medialunas, dulce de leche, and live acoustic guitar.",
    date: "2026-05-11",
    time: "11:00 AM - 2:00 PM",
    image_url:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    category: "community",
    featured: false,
  },
  {
    id: "6",
    title: "Acoustic Folk Night",
    description:
      "An intimate evening of Argentine folk music — chacarera, zamba, and milonga by local artists.",
    date: "2026-05-16",
    time: "7:30 PM - 10:00 PM",
    image_url:
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&q=80",
    category: "live_music",
    featured: false,
  },
  {
    id: "7",
    title: "Malbec & Steak Pairing Dinner",
    description: "A five-course dinner showcasing different cuts paired with premium Malbec selections.",
    date: "2026-03-15",
    time: "7:00 PM - 10:00 PM",
    image_url:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
    category: "tasting",
    featured: false,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "La Parrilla Logo Tee",
    description:
      "Premium cotton t-shirt with the La Parrilla logo. Available in black and white.",
    price: 28.0,
    image_url:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    category: "apparel",
    in_stock: true,
  },
  {
    id: "2",
    name: "Asador Apron",
    description:
      "Heavy-duty canvas apron with leather straps. Perfect for your own asado at home.",
    price: 45.0,
    image_url:
      "https://images.unsplash.com/photo-1583394293214-28ez00020aa4?w=800&q=80",
    category: "apparel",
    in_stock: true,
  },
  {
    id: "3",
    name: "Gaucho Hat",
    description:
      "Embroidered baseball cap with the La Parrilla flame logo.",
    price: 24.0,
    image_url:
      "https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=800&q=80",
    category: "accessories",
    in_stock: true,
  },
  {
    id: "4",
    name: "Mate Set",
    description:
      "Traditional mate gourd with bombilla straw. Includes 100g of premium yerba mate.",
    price: 38.0,
    image_url:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
    category: "drinkware",
    in_stock: true,
  },
  {
    id: "5",
    name: "Chimichurri Sauce (12oz)",
    description:
      "Our house-made chimichurri recipe, bottled for you. Fresh herbs, garlic, and red pepper flakes.",
    price: 12.0,
    image_url:
      "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=800&q=80",
    category: "food",
    in_stock: true,
  },
  {
    id: "6",
    name: "Dulce de Leche Jar (16oz)",
    description:
      "Slow-cooked Argentine dulce de leche. Spread it on everything.",
    price: 14.0,
    image_url:
      "https://images.unsplash.com/photo-1631206616824-da865e391386?w=800&q=80",
    category: "food",
    in_stock: true,
  },
  {
    id: "7",
    name: "La Parrilla Coffee Mug",
    description: "Ceramic mug with the La Parrilla branding. 14oz.",
    price: 18.0,
    image_url:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    category: "drinkware",
    in_stock: true,
  },
  {
    id: "8",
    name: "Leather Keychain",
    description: "Hand-stitched leather keychain with branded metal tag.",
    price: 15.0,
    image_url:
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80",
    category: "accessories",
    in_stock: false,
  },
];

export const reservations: Reservation[] = [
  {
    id: "1",
    first_name: "Sofia",
    last_name: "Martinez",
    email: "sofia@email.com",
    phone: "(607) 555-0101",
    date: "2026-04-06",
    time: "7:00 PM",
    party_size: 4,
    occasion: "birthday",
    special_requests: "Window table if possible",
    status: "confirmed",
    notes: "Regular customer",
  },
  {
    id: "2",
    first_name: "James",
    last_name: "Wilson",
    email: "jwilson@email.com",
    phone: "(607) 555-0202",
    date: "2026-04-06",
    time: "8:00 PM",
    party_size: 2,
    occasion: "date_night",
    special_requests: "",
    status: "pending",
    notes: "",
  },
  {
    id: "3",
    first_name: "Maria",
    last_name: "Garcia",
    email: "maria.g@email.com",
    phone: "(607) 555-0303",
    date: "2026-04-07",
    time: "6:30 PM",
    party_size: 6,
    occasion: "anniversary",
    special_requests: "Gluten-free options needed",
    status: "confirmed",
    notes: "Anniversary dinner - maybe complimentary dessert?",
  },
  {
    id: "4",
    first_name: "Robert",
    last_name: "Chen",
    email: "rchen@email.com",
    phone: "(607) 555-0404",
    date: "2026-04-08",
    time: "7:30 PM",
    party_size: 8,
    occasion: "business",
    special_requests: "Need a private area",
    status: "pending",
    notes: "",
  },
  {
    id: "5",
    first_name: "Laura",
    last_name: "Fernandez",
    email: "laura.f@email.com",
    phone: "(607) 555-0505",
    date: "2026-04-05",
    time: "9:00 PM",
    party_size: 3,
    occasion: "none",
    special_requests: "",
    status: "completed",
    notes: "Great guests",
  },
  {
    id: "6",
    first_name: "David",
    last_name: "Kim",
    email: "dkim@email.com",
    phone: "(607) 555-0606",
    date: "2026-04-04",
    time: "5:30 PM",
    party_size: 2,
    occasion: "none",
    special_requests: "Vegetarian options",
    status: "no_show",
    notes: "",
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    author_name: "Carlos Mendoza",
    rating: 5,
    comment:
      "The best Argentine food outside of Buenos Aires. The asado de tira melts in your mouth, and the chimichurri is perfection. Felt like being back in my abuela's kitchen.",
    featured: true,
    approved: true,
  },
  {
    id: "2",
    author_name: "Sarah Thompson",
    rating: 5,
    comment:
      "We celebrated our anniversary here and it was magical. The Patagonian lamb was incredible, and the Malbec selection is outstanding. Can't wait to come back!",
    featured: true,
    approved: true,
  },
  {
    id: "3",
    author_name: "Michael Rivera",
    rating: 4,
    comment:
      "Great atmosphere, amazing food. The empanadas are a must-try — crispy, flavorful, and perfectly seasoned. The flan with dulce de leche is to die for.",
    featured: true,
    approved: true,
  },
  {
    id: "4",
    author_name: "Elena Ruiz",
    rating: 5,
    comment:
      "Authentic flavors and a warm, welcoming ambiance. The provoleta appetizer was incredible, and the staff made us feel right at home. A hidden gem in Binghamton!",
    featured: false,
    approved: true,
  },
];

export const menuItems = [
  // Starters
  {
    name: "Empanadas de Carne (3)",
    price: 14,
    category: "Starters",
    description:
      "Hand-folded beef empanadas with green olives, egg, and cumin",
  },
  {
    name: "Empanadas de Jamon y Queso (3)",
    price: 13,
    category: "Starters",
    description: "Ham and mozzarella in a golden, flaky shell",
  },
  {
    name: "Provoleta",
    price: 12,
    category: "Starters",
    description: "Grilled provolone cheese with oregano and chili flakes",
  },
  {
    name: "Choripan",
    price: 11,
    category: "Starters",
    description: "Grilled chorizo on crusty bread with chimichurri",
  },
  {
    name: "Humita en Chala",
    price: 10,
    category: "Starters",
    description: "Sweet corn tamale wrapped in corn husks",
  },
  // Parrilla
  {
    name: "Bife de Chorizo",
    price: 38,
    category: "Parrilla",
    description: "16oz NY Strip grilled over hardwood — the Argentine classic",
  },
  {
    name: "Asado de Tira",
    price: 34,
    category: "Parrilla",
    description:
      "Short ribs, slow-grilled and served with chimichurri and criolla salad",
  },
  {
    name: "Entrana",
    price: 32,
    category: "Parrilla",
    description: "Skirt steak, perfectly charred, with roasted garlic",
  },
  {
    name: "Parrillada Mixta (for 2)",
    price: 65,
    category: "Parrilla",
    description:
      "A selection of meats: chorizo, morcilla, ribs, and flank steak",
  },
  {
    name: "Pollo a la Parrilla",
    price: 24,
    category: "Parrilla",
    description: "Half chicken, wood-fired with lemon and herbs",
  },
  {
    name: "Cordero Patagonico",
    price: 36,
    category: "Parrilla",
    description: "Patagonian-style lamb rack with rosemary and mint salsa",
  },
  // Pasta & Sides
  {
    name: "Sorrentinos de Calabaza",
    price: 20,
    category: "Pasta & Sides",
    description: "Squash-stuffed pasta in sage brown butter sauce",
  },
  {
    name: "Noquis de Papa",
    price: 18,
    category: "Pasta & Sides",
    description: "Potato gnocchi with bolognese or four-cheese sauce",
  },
  {
    name: "Ensalada Criolla",
    price: 9,
    category: "Pasta & Sides",
    description: "Tomato, onion, and bell pepper with red wine vinaigrette",
  },
  {
    name: "Papas Provenzal",
    price: 10,
    category: "Pasta & Sides",
    description: "Roasted potatoes with garlic and parsley",
  },
  // Desserts
  {
    name: "Flan con Dulce de Leche",
    price: 12,
    category: "Desserts",
    description:
      "Classic caramel custard with house-made dulce de leche",
  },
  {
    name: "Alfajores (3)",
    price: 10,
    category: "Desserts",
    description:
      "Cornstarch cookies filled with dulce de leche, dusted in powdered sugar",
  },
  {
    name: "Panqueques con Dulce de Leche",
    price: 11,
    category: "Desserts",
    description:
      "Thin crepes filled with dulce de leche and topped with meringue",
  },
  // Drinks
  {
    name: "Malbec (Glass)",
    price: 14,
    category: "Drinks",
    description: "Rotating selection from Mendoza",
  },
  {
    name: "Malbec (Bottle)",
    price: 48,
    category: "Drinks",
    description: "Ask your server for our current selection",
  },
  {
    name: "Fernet con Coca",
    price: 12,
    category: "Drinks",
    description: "Argentina's favorite — Fernet-Branca with Coca-Cola",
  },
  {
    name: "Quilmes Lager",
    price: 7,
    category: "Drinks",
    description: "Classic Argentine beer, ice cold",
  },
  {
    name: "Mate (Hot)",
    price: 5,
    category: "Drinks",
    description: "Traditional yerba mate, served with bombilla",
  },
];
