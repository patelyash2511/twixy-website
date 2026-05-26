export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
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
    tagline: "Bold Berry. Deep Energy.",
    description:
      "Intense wild berry flavor that hits you like a wave. Deep, bold, and refreshingly purple.",
    longDescription:
      "Experience the wild side of refreshment. Our Black Currant blend captures the deep, tangy essence of ripe blackcurrants—packed with natural antioxidants and a vibrant purple hue that turns every sip into a statement. Perfect for those who want bold flavor with zero compromise.",
    volume: "200ml",
    theme: {
      primary: "#4B1D95",
      secondary: "#2D0A4E",
      accent: "#35BDF5",
      bg: "#1A0535",
      gradient: "from-[#2D0A4E] via-[#4B1D95] to-[#6B21A8]",
      splashGradient: "from-purple-900 via-purple-700 to-purple-500",
    },
    bottleImage: "/images/black-currant-bottle.svg",
    nutritionImage: "/images/aam-panna-nutrition.svg",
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
      { label: "Energy", value: "25 kcal" },
      { label: "Total Carbohydrates", value: "6g" },
      { label: "Sugars", value: "4g" },
      { label: "Sodium", value: "10mg" },
      { label: "Vitamin C", value: "15mg (25% DV)" },
    ],
    flavorStory:
      "Sourced from the finest black currant estates, our flavor essence is cold-pressed and sealed inside the twist cap—preserving every ounce of its bold, tangy character until the moment you twist open your Twixy.",
  },
  {
    id: "aam-panna",
    slug: "aam-panna",
    name: "Aam Panna",
    tagline: "Desi Summer. Pure Magic.",
    description:
      "Classic raw mango goodness with a tangy, sweet twist. The taste of an Indian summer in a bottle.",
    longDescription:
      "Nothing beats the nostalgia of a chilled Aam Panna on a blazing summer afternoon. We've captured that timeless desi flavor—raw mango, a hint of cumin, and a burst of tang—and sealed it right inside the cap. One twist and summer comes rushing back.",
    volume: "200ml",
    theme: {
      primary: "#F28C28",
      secondary: "#F5B84B",
      accent: "#FFF4D8",
      bg: "#7A3B00",
      gradient: "from-[#7A3B00] via-[#F28C28] to-[#F5B84B]",
      splashGradient: "from-orange-900 via-orange-500 to-yellow-400",
    },
    bottleImage: "/images/aam-panna-bottle.svg",
    nutritionImage: "/images/aam-panna-nutrition.svg",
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
      { label: "Energy", value: "30 kcal" },
      { label: "Total Carbohydrates", value: "7g" },
      { label: "Sugars", value: "5g" },
      { label: "Sodium", value: "15mg" },
      { label: "Vitamin C", value: "20mg (33% DV)" },
    ],
    flavorStory:
      "From the orchards of Maharashtra to your Twixy cap—our raw mango extract is slow-pressed during peak season, blended with traditional spices, and hermetically sealed to lock in that iconic summer taste until you're ready for it.",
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
