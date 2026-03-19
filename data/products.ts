import type { Product, ProductCategory } from "@/types";

export const categoryLabels: Record<ProductCategory, string> = {
  lab: "Laboratory Equipment",
  stationery: "School Stationery",
  sports: "Playfield & Sports",
};

export const baseProducts: Product[] = [
  {
    id: "microscope",
    name: "Microscope",
    priceKes: 12000,
    category: "lab",
    imageUrl: "/images/products/microscope.svg",
    shortDescription: "Student & lab-ready optical microscope.",
    description:
      "A durable optical microscope suitable for school and laboratory use. Clear magnification, stable base, and easy focusing for practical lessons and routine observation.",
    inStock: true,
  },
  {
    id: "test-tubes-pack",
    name: "Test Tubes Pack",
    priceKes: 2000,
    category: "lab",
    imageUrl: "/images/products/test-tubes.svg",
    shortDescription: "Pack of quality test tubes for experiments.",
    description:
      "A reliable pack of test tubes for chemistry and biology experiments. Ideal for schools, labs, and institutions running frequent practical sessions.",
    inStock: true,
  },
  {
    id: "lab-coats",
    name: "Lab Coats",
    priceKes: 1500,
    category: "lab",
    imageUrl: "/images/products/lab-coat.svg",
    shortDescription: "Comfortable protective lab coats.",
    description:
      "Professional lab coats designed for comfort and protection. Suitable for students, technicians, and staff in laboratories and practical classrooms.",
    inStock: true,
  },
  {
    id: "bunsen-burner",
    name: "Bunsen Burner",
    priceKes: 3500,
    category: "lab",
    imageUrl: "/images/products/bunsen-burner.svg",
    shortDescription: "Controlled flame for lab heating needs.",
    description:
      "A dependable Bunsen burner for controlled heating. Built for stability and consistent flame output during practical lessons and lab work.",
    inStock: true,
  },
  {
    id: "beakers-set",
    name: "Beakers Set",
    priceKes: 2200,
    category: "lab",
    imageUrl: "/images/products/beakers.svg",
    shortDescription: "Assorted beakers for measurements and mixing.",
    description:
      "A versatile beakers set for measuring, mixing, and pouring liquids. Great for school labs and institutional laboratories.",
    inStock: true,
  },
  {
    id: "measuring-cylinder",
    name: "Measuring Cylinder",
    priceKes: 1200,
    category: "lab",
    imageUrl: "/images/products/measuring-cylinder.svg",
    shortDescription: "Accurate volume measurement for labs.",
    description:
      "A clear, easy-to-read measuring cylinder designed for accurate liquid volume measurement in school and laboratory environments.",
    inStock: true,
  },
  {
    id: "exercise-books",
    name: "Exercise Books",
    priceKes: 120,
    category: "stationery",
    imageUrl: "/images/products/exercise-books.svg",
    shortDescription: "Quality exercise books for students.",
    description:
      "Durable exercise books with neat ruling for everyday school work. A classroom staple for all subjects.",
    inStock: true,
  },
  {
    id: "pens-pack",
    name: "Pens Pack",
    priceKes: 350,
    category: "stationery",
    imageUrl: "/images/products/pens.svg",
    shortDescription: "Smooth-writing pens for school and office.",
    description:
      "A value pack of smooth-writing pens suitable for students, teachers, and office use. Reliable ink flow and comfortable grip.",
    inStock: true,
  },
  {
    id: "football",
    name: "Football",
    priceKes: 2000,
    category: "sports",
    imageUrl: "/images/products/football.svg",
    shortDescription: "Durable football for school matches.",
    description:
      "A durable football designed for regular training and school matches. Suitable for playground and field use.",
    inStock: true,
  },
  {
    id: "netball",
    name: "Netball",
    priceKes: 1800,
    category: "sports",
    imageUrl: "/images/products/netball.svg",
    shortDescription: "Reliable grip netball for training.",
    description:
      "A quality netball with good grip and durability for school sports programs and training sessions.",
    inStock: true,
  },
  {
    id: "basketball",
    name: "Basketball",
    priceKes: 2500,
    category: "sports",
    imageUrl: "/images/products/basketball.svg",
    shortDescription: "All-purpose basketball for courts and playfields.",
    description:
      "A versatile basketball built for outdoor and indoor play. Ideal for school courts and institutional sports departments.",
    inStock: true,
  },
  {
    id: "whistle",
    name: "Whistle",
    priceKes: 250,
    category: "sports",
    imageUrl: "/images/products/whistle.svg",
    shortDescription: "Loud, clear whistle for referees and coaches.",
    description:
      "A compact whistle with a clear, loud tone—perfect for coaches, referees, and sports teachers managing matches and training.",
    inStock: true,
  },
];

export const additionalPriceList: Array<{ name: string; priceKes: number }> = [
  { name: "Safety Goggles", priceKes: 600 },
  { name: "Gloves (Box)", priceKes: 900 },
  { name: "Whiteboard Markers (Pack)", priceKes: 500 },
  { name: "Rulers (Pack)", priceKes: 300 },
  { name: "Skipping Rope", priceKes: 450 },
  { name: "Cones Set", priceKes: 1500 },
];

export function getBaseProductsMap() {
  return new Map(baseProducts.map((p) => [p.id, p]));
}

