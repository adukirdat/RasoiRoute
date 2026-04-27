export type FoodType = "Veg" | "Non-Veg" | "Both";
export type Availability = "Available" | "Busy" | "Full";

export interface Mess {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  pricePerMeal: number;
  monthlyPrice: number;
  weeklyPrice: number;
  foodType: FoodType;
  distanceKm: number;
  availability: Availability;
  area: string;
  cuisine: string;
  imageColor: string;
  emojiPlaceholder: string;
  weeklyMenu: { day: string; items: string }[];
  reviewTags: { label: string; score: number }[];
  pin: { x: number; y: number };
}

export const MESS_LIST: Mess[] = [
  {
    id: "1",
    name: "Annapurna Mess",
    rating: 4.7,
    reviewCount: 312,
    pricePerMeal: 80,
    monthlyPrice: 3200,
    weeklyPrice: 850,
    foodType: "Veg",
    distanceKm: 0.4,
    availability: "Available",
    area: "Kothrud",
    cuisine: "Maharashtrian Thali",
    imageColor: "#FFE2C2",
    emojiPlaceholder: "AM",
    weeklyMenu: [
      { day: "Mon", items: "Dal, Rice, Bhindi, Roti, Salad" },
      { day: "Tue", items: "Rajma, Jeera Rice, Paneer, Roti" },
      { day: "Wed", items: "Chole, Pulao, Mix Veg, Roti" },
      { day: "Thu", items: "Kadhi, Rice, Aloo Gobi, Roti" },
      { day: "Fri", items: "Dal Tadka, Rice, Bhaji, Puri" },
      { day: "Sat", items: "Sambar, Rice, Veg Kurma, Roti" },
      { day: "Sun", items: "Special Thali, Sweet, Salad" },
    ],
    reviewTags: [
      { label: "Taste", score: 92 },
      { label: "Hygiene", score: 88 },
      { label: "Quantity", score: 95 },
    ],
    pin: { x: 0.32, y: 0.28 },
  },
  {
    id: "2",
    name: "Maa Ka Tiffin",
    rating: 4.5,
    reviewCount: 198,
    pricePerMeal: 90,
    monthlyPrice: 3600,
    weeklyPrice: 950,
    foodType: "Both",
    distanceKm: 0.9,
    availability: "Busy",
    area: "Aundh",
    cuisine: "Homemade North Indian",
    imageColor: "#D7F4E1",
    emojiPlaceholder: "MT",
    weeklyMenu: [
      { day: "Mon", items: "Egg Curry, Rice, Roti, Salad" },
      { day: "Tue", items: "Paneer Butter Masala, Rice, Roti" },
      { day: "Wed", items: "Chicken Curry, Rice, Roti" },
      { day: "Thu", items: "Veg Biryani, Raita, Papad" },
      { day: "Fri", items: "Mutton Curry, Rice, Roti" },
      { day: "Sat", items: "Dal Makhani, Naan, Sabzi" },
      { day: "Sun", items: "Special Thali, Kheer" },
    ],
    reviewTags: [
      { label: "Taste", score: 95 },
      { label: "Hygiene", score: 90 },
      { label: "Quantity", score: 82 },
    ],
    pin: { x: 0.62, y: 0.42 },
  },
  {
    id: "3",
    name: "Sai Hostel Mess",
    rating: 4.3,
    reviewCount: 421,
    pricePerMeal: 70,
    monthlyPrice: 2800,
    weeklyPrice: 750,
    foodType: "Veg",
    distanceKm: 1.2,
    availability: "Available",
    area: "Wakad",
    cuisine: "South Indian & Thali",
    imageColor: "#FFF1B8",
    emojiPlaceholder: "SH",
    weeklyMenu: [
      { day: "Mon", items: "Idli, Sambar, Chutney" },
      { day: "Tue", items: "Dosa, Sambar, Coconut Chutney" },
      { day: "Wed", items: "Upma, Tea, Banana" },
      { day: "Thu", items: "Pongal, Vada, Sambar" },
      { day: "Fri", items: "Rasam Rice, Sabzi, Curd" },
      { day: "Sat", items: "Bisi Bele Bath, Raita" },
      { day: "Sun", items: "Special Mini Thali" },
    ],
    reviewTags: [
      { label: "Taste", score: 85 },
      { label: "Hygiene", score: 80 },
      { label: "Quantity", score: 90 },
    ],
    pin: { x: 0.45, y: 0.65 },
  },
  {
    id: "4",
    name: "Punjabi Tadka",
    rating: 4.6,
    reviewCount: 267,
    pricePerMeal: 110,
    monthlyPrice: 4200,
    weeklyPrice: 1100,
    foodType: "Both",
    distanceKm: 1.8,
    availability: "Full",
    area: "Baner",
    cuisine: "Authentic Punjabi",
    imageColor: "#FFD1D1",
    emojiPlaceholder: "PT",
    weeklyMenu: [
      { day: "Mon", items: "Butter Chicken, Naan, Rice" },
      { day: "Tue", items: "Paneer Tikka, Roti, Dal" },
      { day: "Wed", items: "Chole Bhature, Lassi" },
      { day: "Thu", items: "Sarson Da Saag, Makki Roti" },
      { day: "Fri", items: "Amritsari Kulcha, Chana" },
      { day: "Sat", items: "Tandoori Chicken, Naan" },
      { day: "Sun", items: "Rajma Chawal, Kheer" },
    ],
    reviewTags: [
      { label: "Taste", score: 96 },
      { label: "Hygiene", score: 92 },
      { label: "Quantity", score: 88 },
    ],
    pin: { x: 0.18, y: 0.55 },
  },
  {
    id: "5",
    name: "Green Bowl Tiffin",
    rating: 4.4,
    reviewCount: 156,
    pricePerMeal: 95,
    monthlyPrice: 3500,
    weeklyPrice: 900,
    foodType: "Veg",
    distanceKm: 2.1,
    availability: "Available",
    area: "Hinjewadi",
    cuisine: "Healthy Homemade",
    imageColor: "#D7E4FB",
    emojiPlaceholder: "GB",
    weeklyMenu: [
      { day: "Mon", items: "Quinoa Bowl, Salad, Soup" },
      { day: "Tue", items: "Brown Rice, Dal, Sabzi" },
      { day: "Wed", items: "Multigrain Roti, Paneer" },
      { day: "Thu", items: "Khichdi, Curd, Pickle" },
      { day: "Fri", items: "Veg Wrap, Smoothie" },
      { day: "Sat", items: "Stuffed Paratha, Curd" },
      { day: "Sun", items: "Special Detox Thali" },
    ],
    reviewTags: [
      { label: "Taste", score: 88 },
      { label: "Hygiene", score: 95 },
      { label: "Quantity", score: 85 },
    ],
    pin: { x: 0.72, y: 0.72 },
  },
  {
    id: "6",
    name: "Krishna Bhojnalay",
    rating: 4.2,
    reviewCount: 289,
    pricePerMeal: 65,
    monthlyPrice: 2500,
    weeklyPrice: 700,
    foodType: "Veg",
    distanceKm: 2.6,
    availability: "Available",
    area: "Karve Nagar",
    cuisine: "Budget Maharashtrian",
    imageColor: "#FFE2C2",
    emojiPlaceholder: "KB",
    weeklyMenu: [
      { day: "Mon", items: "Varan Bhaat, Bhaji, Roti" },
      { day: "Tue", items: "Misal Pav, Rice" },
      { day: "Wed", items: "Pithla Bhakri, Salad" },
      { day: "Thu", items: "Amti Rice, Sabzi" },
      { day: "Fri", items: "Puran Poli, Aamti" },
      { day: "Sat", items: "Vada Pav, Misal" },
      { day: "Sun", items: "Special Marathi Thali" },
    ],
    reviewTags: [
      { label: "Taste", score: 82 },
      { label: "Hygiene", score: 78 },
      { label: "Quantity", score: 92 },
    ],
    pin: { x: 0.28, y: 0.82 },
  },
];

export const AI_PLAN_SUGGESTIONS = [
  {
    id: "p1",
    title: "Annapurna Mess",
    badge: "Best Value",
    badgeColor: "#2ECC71",
    price: 3200,
    reason:
      "Pure veg homestyle thali within walking distance. Fits your ₹3500 monthly budget with ₹300 to spare.",
    matchPercent: 96,
  },
  {
    id: "p2",
    title: "Sai Hostel Mess",
    badge: "Lowest Price",
    badgeColor: "#FF7A00",
    price: 2800,
    reason:
      "South Indian variety, lots of breakfast options. Great for early classes — opens at 7 AM.",
    matchPercent: 88,
  },
  {
    id: "p3",
    title: "Green Bowl Tiffin",
    badge: "Healthy Pick",
    badgeColor: "#3B82F6",
    price: 3500,
    reason:
      "Multigrain, quinoa, and detox options. Perfect if you want lighter meals during exams.",
    matchPercent: 84,
  },
];
