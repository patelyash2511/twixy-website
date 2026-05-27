export interface Product {
  id: string;
  name: string;
  productName: string;
  tagline: string;
  description: string;
  longDescription: string;
  tasteProfile: string[];
  keyFeatures: string[];
  volume: string;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
    gradient: string;
    splashGradient: string;
  };
  bottleImage: string;
  nutritionImage: string;
  ingredients: string[];
  facts: { label: string; value: string }[];
  flavorStory: string;
  slug: string;
}

export const products: Product[] = [
  {
    id: "black-currant",
    slug: "black-currant",
    name: "Black Currant",
    productName: "Twixy Black Currant Drink Mix",
    tagline: "Sip. Chill. Repeat.",
    description:
      "A bold and refreshing black currant flavored beverage with a rich fruity taste and vibrant aroma for cool, juicy refreshment anytime.",
    longDescription:
      "Experience the bold and juicy taste of Black Currant with TWIXY Beverage Mix Powder. Specially crafted for a refreshing daily drink, this instant beverage mix delivers a fruity flavor with added Vitamin C and very low sugar content. Just mix with water and enjoy a tasty, cooling drink anytime.",
    tasteProfile: [
      "Sweet and tangy black currant flavor",
      "Smooth fruity finish",
      "Refreshing chilled experience",
    ],
    keyFeatures: [
      "Instant drink mix",
      "Refreshing fruity taste",
      "Easy to prepare",
      "Perfect for summer and parties",
      "Attractive flavor and color",
      "Suitable for all age groups",
    ],
    volume: "200ml",
    theme: {
      primary: "#4B1D95",
      secondary: "#2D0A4E",
      accent: "#35BDF5",
      bg: "#1A0535",
      gradient: "from-[#2D0A4E] via-[#4B1D95] to-[#6B21A8]",
      splashGradient: "from-purple-900 via-purple-700 to-purple-500",
    },
    bottleImage: "/images/black-currant-bottle.jpeg",
    nutritionImage: "/images/aam-panna-detail.jpeg",
    ingredients: [
      "Purified Water",
      "Black Currant Essence",
      "Natural Flavours",
      "Citric Acid",
      "Vitamin C (Ascorbic Acid)",
      "Permitted Preservatives",
    ],
    facts: [
      { label: "Serving Size", value: "200ml" },
      { label: "Energy", value: "24 kcal" },
      { label: "Total Carbohydrates", value: "5.8g" },
      { label: "Sugars", value: "Very Low" },
      { label: "Sodium", value: "10mg" },
      { label: "Vitamin C", value: "Added" },
    ],
    flavorStory:
      "Twixy Black Currant is made for fun moments, summer refreshment, party vibes, and anytime cooling with juicy fruity flavor.",
  },
  {
    id: "aam-panna",
    slug: "aam-panna",
    name: "Aam Panna",
    productName: "Twixy Aam Panna Drink Mix",
    tagline: "Refreshment Ka New Twist!",
    description:
      "A traditional Indian-style refreshing aam panna beverage with the perfect balance of raw mango taste, sweetness, and tangy flavor.",
    longDescription:
      "Experience the authentic taste of traditional Indian summer refreshment with TWIXY Aam Panna, a tangy, sweet, and refreshing raw mango drink packed with desi flavors. Made with the delicious blend of raw mango taste, minty freshness, and Indian spices, it gives an instant cooling and energizing feel in every sip.",
    tasteProfile: [
      "Raw mango flavor",
      "Sweet, tangy and refreshing",
      "Authentic desi taste",
    ],
    keyFeatures: [
      "Instant drink mix",
      "Summer cooling refreshment",
      "Desi traditional flavor",
      "Easy to prepare",
      "Refreshing and flavorful",
      "Suitable for all age groups",
    ],
    volume: "200ml",
    theme: {
      primary: "#F28C28",
      secondary: "#F5B84B",
      accent: "#FFF4D8",
      bg: "#7A3B00",
      gradient: "from-[#7A3B00] via-[#F28C28] to-[#F5B84B]",
      splashGradient: "from-orange-900 via-orange-500 to-yellow-400",
    },
    bottleImage: "/images/aam-panna-bottle.jpeg",
    nutritionImage: "/images/aam-panna-detail.jpeg",
    ingredients: [
      "Purified Water",
      "Raw Mango Concentrate",
      "Cumin Extract",
      "Natural Flavours",
      "Black Salt",
      "Citric Acid",
      "Vitamin C (Ascorbic Acid)",
    ],
    facts: [
      { label: "Serving Size", value: "200ml" },
      { label: "Energy", value: "29 kcal" },
      { label: "Total Carbohydrates", value: "6.9g" },
      { label: "Sugars", value: "Balanced" },
      { label: "Sodium", value: "15mg" },
      { label: "Vitamin C", value: "Added" },
    ],
    flavorStory:
      "Twixy Aam Panna brings desi plus modern flavor together with raw mango character and instant refreshment in every sip.",
  },
];

export const howItWorksSteps = [
  {
    step: 1,
    title: "The Magic Begins",
    description: "The flavor is packed inside the lid, ready to release.",
    icon: "Sparkles",
    color: "#35BDF5",
  },
  {
    step: 2,
    title: "Twist To Release",
    description: "Twist the cap and watch the essence dive in.",
    icon: "RotateCw",
    color: "#4B1D95",
  },
  {
    step: 3,
    title: "Swirl & Mix",
    description: "Give it a swirl until the flavor blends perfectly.",
    icon: "RefreshCw",
    color: "#F28C28",
  },
  {
    step: 4,
    title: "Ready To Sip",
    description: "Refresh your day with every chilled sip.",
    icon: "Droplets",
    color: "#35BDF5",
  },
];
