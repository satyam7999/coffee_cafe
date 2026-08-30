export interface CoffeeProduct {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
  origin: string;
  roastLevel: "Light" | "Medium" | "Medium-Dark" | "Dark";
  body: number; // 1-10
  acidity: number; // 1-10
  notes: string[];
  category: "espresso" | "brewed" | "cold" | "specialty" | "dessert";
  featured?: boolean;
}

export const COFFEE_PRODUCTS: CoffeeProduct[] = [
  {
    id: "espresso-supreme",
    name: "Espresso Supreme",
    subtitle: "Single Origin Arabica",
    description: "A bold, intense shot with a rich golden crema, dark chocolate undertones, and a velvety smooth finish roasted to perfection.",
    price: "₹180",
    image: "/assets/coffee-white.png",
    origin: "Highland Estates, Ethiopia",
    roastLevel: "Dark",
    body: 9,
    acidity: 4,
    notes: ["Dark Chocolate", "Toasted Walnut", "Black Cherry"],
    category: "espresso",
    featured: true,
  },
  {
    id: "signature-cappuccino",
    name: "Velvet Cappuccino",
    subtitle: "Steamed Microfoam & Espresso",
    description: "Harmonious double shot espresso enveloped in silky microfoam with dusted organic dark cocoa and hints of warm cinnamon.",
    price: "₹240",
    image: "/assets/coffee-white1.png",
    origin: "Valle del Cauca, Colombia",
    roastLevel: "Medium-Dark",
    body: 7,
    acidity: 5,
    notes: ["Caramel", "Cocoa Powder", "Sweet Vanilla"],
    category: "specialty",
    featured: true,
  },
  {
    id: "artisanal-americano",
    name: "Artisanal Americano",
    subtitle: "Poured over Hot Spring Water",
    description: "Deep espresso diluted gracefully to highlight delicate floral aromas, subtle citrus acidity, and a crisp, clean aftertaste.",
    price: "₹210",
    image: "/assets/coffee2.png",
    origin: "Antigua, Guatemala",
    roastLevel: "Medium",
    body: 6,
    acidity: 7,
    notes: ["Bright Citrus", "Honey", "Toasted Almond"],
    category: "brewed",
    featured: true,
  },
  {
    id: "nitro-cold-brew",
    name: "Nitro Cold Brew",
    subtitle: "24-Hour Cold Steeped",
    description: "Infused with nitrogen for a cascading waterfall foam texture, ultra-smooth mouthfeel, and naturally sweet cocoa finish without bitterness.",
    price: "₹280",
    image: "/assets/coffee-white.png",
    origin: "Sumatra Mandheling, Indonesia",
    roastLevel: "Medium-Dark",
    body: 10,
    acidity: 2,
    notes: ["Molasses", "Dark Cocoa", "Smoky Cedar"],
    category: "cold",
    featured: true,
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Cloud Macchiato",
    subtitle: "Vanilla Milk & House Caramel",
    description: "Cascading espresso poured over steamed vanilla-infused whole milk, topped with rich house-crafted salted caramel drizzle.",
    price: "₹290",
    image: "/assets/coffee-white1.png",
    origin: "Tarrazu, Costa Rica",
    roastLevel: "Medium",
    body: 8,
    acidity: 4,
    notes: ["Salted Caramel", "Vanilla Bean", "Toffee"],
    category: "specialty",
  },
  {
    id: "affogato-al-caffe",
    name: "Affogato al Caffè",
    subtitle: "Artisanal Gelato & Hot Shot",
    description: "Single scoop of Madagascar vanilla bean gelato drowned in a freshly pulled double shot of piping hot espresso.",
    price: "₹320",
    image: "/assets/coffee2.png",
    origin: "Sidama, Ethiopia",
    roastLevel: "Dark",
    body: 8,
    acidity: 5,
    notes: ["Vanilla Gelato", "Espresso Crema", "Roasted Hazelnut"],
    category: "dessert",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "One of the most extraordinary coffee experiences in the country. The depth of flavor in their nitro brew is unforgettable.",
    author: "Elena Rostova",
    role: "Culinary & Coffee Critic",
    rating: 5,
    avatar: "/assets/website/coffee_logo1.png",
  },
  {
    id: 2,
    quote: "From the aroma when you step inside to the meticulous latte art, Coffee Café elevates slow mornings to an art form.",
    author: "Vikram Malhotra",
    role: "Architect & Specialty Coffee Enthusiast",
    rating: 5,
    avatar: "/assets/website/coffee_logo2.png",
  },
  {
    id: 3,
    quote: "The Velvet Cappuccino paired with their serene ambiance is my daily ritual. Truly world-class craftsmanship in every cup.",
    author: "Sophia Chen",
    role: "Creative Director",
    rating: 5,
    avatar: "/assets/website/coffee_logo.png",
  },
];

export const BRAND_STORY_TIMELINE = [
  {
    year: "2018",
    title: "THE BEGINNING",
    description: "Started with a single hand vintage roaster and a simple dream: to source ethical micro-lot beans directly from high-altitude farmers.",
  },
  {
    year: "2020",
    title: "THE FIRST ROASTERY",
    description: "Opened our flagship artisanal roastery and tasting lab, pioneering precision temperature profiling and slow-roasting techniques.",
  },
  {
    year: "2023",
    title: "THE COMMUNITY",
    description: "Expanded our café space into a sanctuary for coffee lovers, hosting barista masterclasses and seasonal bean releases.",
  },
  {
    year: "2026",
    title: "THE NEXT CHAPTER",
    description: "Introducing our luxury digital brand experience, connecting coffee enthusiasts worldwide to our farm-to-cup ritual.",
  },
];

export const LOCATION_INFO = {
  name: "Coffee Café Flagship",
  address: "12 Anand Nagar, Gwalior, Madhya Pradesh 474002",
  phone: "+91 98765 43210",
  email: "hello@coffeecafe.com",
  hours: {
    weekdays: "07:00 AM – 10:00 PM",
    weekends: "08:00 AM – 11:00 PM",
  },
};
