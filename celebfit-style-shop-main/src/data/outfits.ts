import outfit1 from "@/assets/outfit-1.jpg";
import outfit2 from "@/assets/outfit-2.jpg";
import outfit3 from "@/assets/outfit-3.jpg";
import outfit4 from "@/assets/outfit-4.jpg";
import outfit5 from "@/assets/outfit-5.jpg";
import outfit6 from "@/assets/outfit-6.jpg";
import zendaya1 from "@/assets/celeb-zendaya-1.jpg";
import zendaya2 from "@/assets/celeb-zendaya-2.jpg";
import zendaya3 from "@/assets/celeb-zendaya-3.jpg";
import kylie1 from "@/assets/celeb-kylie-1.jpg";
import kylie2 from "@/assets/celeb-kylie-2.jpg";
import kylie3 from "@/assets/celeb-kylie-3.jpg";

export interface Outfit {
  id: number;
  image: string;
  title: string;
  celebrity: string;
  occasion: string;
  description: string;
  price: string;
  items: {
    name: string;
    price: string;
  }[];
}

export const outfits: Outfit[] = [
  {
    id: 1,
    image: zendaya1,
    title: "Metallic Red Carpet Moment",
    celebrity: "Zendaya",
    occasion: "Red Carpet",
    description: "Show-stopping metallic silver sculptural gown that captures everyone's attention. This iconic Zendaya look combines architectural design with glamorous elegance.",
    price: "$2,890",
    items: [
      { name: "Metallic Silver Gown", price: "$2,250" },
      { name: "Diamond Drop Earrings", price: "$420" },
      { name: "Silver Clutch", price: "$220" },
    ],
  },
  {
    id: 2,
    image: kylie1,
    title: "Sheer Corset Elegance",
    celebrity: "Kylie Jenner",
    occasion: "Met Gala",
    description: "Daring sheer corset dress with tailored elements. This Met Gala-inspired look showcases confidence and high-fashion sophistication.",
    price: "$3,450",
    items: [
      { name: "Sheer Corset Evening Dress", price: "$2,850" },
      { name: "Statement Jewelry Set", price: "$450" },
      { name: "Designer Heels", price: "$150" },
    ],
  },
  {
    id: 3,
    image: zendaya2,
    title: "Boss Girl Blazer Look",
    celebrity: "Zendaya",
    occasion: "Street Style",
    description: "Power dressing meets street style. Oversized blazer paired with fitted pants and statement accessories creates the perfect confident look.",
    price: "$1,240",
    items: [
      { name: "Oversized Camel Blazer", price: "$685" },
      { name: "Tailored Fitted Pants", price: "$325" },
      { name: "Designer Sunglasses", price: "$230" },
    ],
  },
  {
    id: 4,
    image: kylie2,
    title: "Bodycon Street Chic",
    celebrity: "Kylie Jenner",
    occasion: "Street Style",
    description: "Sleek bodycon dress with designer accessories. This signature Kylie look is all about confidence and showing off your curves in style.",
    price: "$890",
    items: [
      { name: "Black Bodycon Dress", price: "$425" },
      { name: "Layered Chain Necklaces", price: "$265" },
      { name: "Designer Belt", price: "$200" },
    ],
  },
  {
    id: 5,
    image: zendaya3,
    title: "Colorful Statement Gown",
    celebrity: "Zendaya",
    occasion: "Fashion Event",
    description: "Bold, vibrant color-blocked gown with dramatic silhouette. Zendaya proves she's not afraid to make a statement with rainbow luxury.",
    price: "$3,850",
    items: [
      { name: "Color-Block Designer Gown", price: "$3,200" },
      { name: "Diamond Statement Necklace", price: "$450" },
      { name: "Crystal Earrings", price: "$200" },
    ],
  },
  {
    id: 6,
    image: kylie3,
    title: "Athleisure Luxury",
    celebrity: "Kylie Jenner",
    occasion: "Off-Duty",
    description: "High-end athleisure that's both comfortable and stylish. Kylie's signature off-duty look with designer hoodie and luxury sneakers.",
    price: "$650",
    items: [
      { name: "Designer Hoodie", price: "$320" },
      { name: "Premium Leggings", price: "$180" },
      { name: "Luxury Sneakers", price: "$150" },
    ],
  },
  {
    id: 7,
    image: outfit1,
    title: "Urban Street Style",
    celebrity: "Timothée Chalamet",
    occasion: "Street Style",
    description: "Effortlessly cool street style featuring an oversized designer coat, distressed denim, and luxury sneakers. Perfect for the modern urban lifestyle.",
    price: "$890",
    items: [
      { name: "Camel Wool Overcoat", price: "$495" },
      { name: "Vintage Distressed Jeans", price: "$185" },
      { name: "Designer Leather Sneakers", price: "$210" },
    ],
  },
  {
    id: 8,
    image: outfit2,
    title: "Red Carpet Elegance",
    celebrity: "Emma Stone",
    occasion: "Red Carpet",
    description: "Stunning red carpet moment with an intricate black lace gown featuring sheer panels and dramatic sleeves. Statement jewelry completes the look.",
    price: "$2,450",
    items: [
      { name: "Black Lace Evening Gown", price: "$1,850" },
      { name: "Gold Drop Earrings", price: "$350" },
      { name: "Satin Clutch", price: "$250" },
    ],
  },
  {
    id: 9,
    image: outfit3,
    title: "Minimalist Chic",
    celebrity: "Hailey Bieber",
    occasion: "Casual",
    description: "Clean lines and neutral tones define this effortlessly chic casual look. White tee paired with tailored trousers and statement sunglasses.",
    price: "$520",
    items: [
      { name: "Premium White T-Shirt", price: "$85" },
      { name: "High-Waisted Trousers", price: "$295" },
      { name: "Designer Sunglasses", price: "$140" },
    ],
  },
  {
    id: 10,
    image: outfit4,
    title: "Bold Statement Suit",
    celebrity: "Harry Styles",
    occasion: "Evening Event",
    description: "Fashion-forward suiting with unique accessories and bold jewelry. Gold-framed sunglasses and chain details make this look unforgettable.",
    price: "$1,680",
    items: [
      { name: "Black Designer Suit", price: "$1,250" },
      { name: "Gold Chain Necklace", price: "$280" },
      { name: "Luxury Sunglasses", price: "$150" },
    ],
  },
  {
    id: 11,
    image: outfit5,
    title: "Evening Glamour",
    celebrity: "Rihanna",
    occasion: "Gala",
    description: "Timeless elegance in a black off-shoulder evening dress paired with show-stopping diamond jewelry. Perfect for formal galas and upscale events.",
    price: "$3,200",
    items: [
      { name: "Black Cocktail Dress", price: "$2,400" },
      { name: "Diamond Statement Necklace", price: "$650" },
      { name: "Crystal Drop Earrings", price: "$150" },
    ],
  },
  {
    id: 12,
    image: outfit6,
    title: "Luxury Athleisure",
    celebrity: "Kendall Jenner",
    occasion: "Off-Duty",
    description: "High-end athleisure meets street style. Designer sportswear with premium sneakers creates the perfect off-duty celebrity look.",
    price: "$720",
    items: [
      { name: "Designer Track Jacket", price: "$385" },
      { name: "Premium Sweat Pants", price: "$195" },
      { name: "High-Top Sneakers", price: "$140" },
    ],
  },
];
