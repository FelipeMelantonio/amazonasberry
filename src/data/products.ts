import acaiBowl from "@/assets/product-acai-bowl.jpg";
import acaiCup from "@/assets/product-acai-cup.jpg";
import milkshake from "@/assets/product-milkshake.jpg";
import popsicle from "@/assets/product-popsicle.jpg";
import sorvete from "@/assets/product-sorvete.jpg";
import potao from "@/assets/product-potao.jpg";

export type ProductCategory = "Açaí" | "Sorvete" | "Milk-Shake" | "Polpa";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  price: number;
  sizes: { label: string; price: number }[];
  toppings: string[];
  image: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "acai-tradicional-300",
    name: "Açaí Tradicional",
    category: "Açaí",
    shortDescription: "Açaí cremoso batido na hora com a polpa pura da Amazônia.",
    description:
      "Nosso açaí tradicional é feito com a polpa pura, sem adição de açúcar ou xarope. Bata na hora e monte do seu jeito com os complementos.",
    price: 18.9,
    sizes: [
      { label: "300ml", price: 18.9 },
      { label: "500ml", price: 24.9 },
      { label: "720ml", price: 32.9 },
    ],
    toppings: ["Granola", "Banana", "Morango", "Leite condensado", "Paçoca"],
    image: acaiCup,
    badge: "Mais vendido",
  },
  {
    id: "acai-bowl-completo",
    name: "Bowl Completo",
    category: "Açaí",
    shortDescription: "Bowl generoso com granola crocante, banana e morango fresco.",
    description:
      "Bowl pronto para devorar: açaí cremoso, granola caseira, fatias de banana e morango. Perfeito para uma refeição leve e energética.",
    price: 26.9,
    sizes: [
      { label: "400ml", price: 26.9 },
      { label: "600ml", price: 34.9 },
    ],
    toppings: ["Mel", "Leite em pó", "Castanha", "Coco ralado"],
    image: acaiBowl,
  },
  {
    id: "milkshake-morango",
    name: "Milk-Shake Morango",
    category: "Milk-Shake",
    shortDescription: "Milk-shake cremoso de morango com chantilly fresco no topo.",
    description:
      "Milk-shake gourmet feito com nosso sorvete artesanal de morango, leite gelado e finalizado com chantilly e morango fresco.",
    price: 19.9,
    sizes: [
      { label: "400ml", price: 19.9 },
      { label: "550ml", price: 24.9 },
    ],
    toppings: ["Calda de chocolate", "Calda de morango", "Granulado", "M&M"],
    image: milkshake,
  },
  {
    id: "picole-acai",
    name: "Picolé de Açaí",
    category: "Açaí",
    shortDescription: "Picolé artesanal de açaí puro — refrescante e energético.",
    description:
      "Nosso picolé é feito com açaí natural, sem corantes ou conservantes. A pedida perfeita para os dias quentes.",
    price: 8.5,
    sizes: [
      { label: "Unidade", price: 8.5 },
      { label: "Caixa c/ 6", price: 45.0 },
    ],
    toppings: [],
    image: popsicle,
  },
  {
    id: "sorvete-acai",
    name: "Sorvete de Açaí",
    category: "Sorvete",
    shortDescription: "Sorvete artesanal cremoso em cestinha de waffle crocante.",
    description:
      "Sorvete de açaí artesanal com a cremosidade que você ama, servido em cestinha de waffle crocante com frutas vermelhas e gotas de chocolate.",
    price: 16.9,
    sizes: [
      { label: "1 bola", price: 12.9 },
      { label: "2 bolas", price: 16.9 },
      { label: "3 bolas", price: 21.9 },
    ],
    toppings: ["Calda quente", "Castanhas", "Frutas vermelhas"],
    image: sorvete,
  },
  {
    id: "potao-1l",
    name: "Potão Família 1L",
    category: "Açaí",
    shortDescription: "Açaí cremoso para levar pra casa — rende para a família toda.",
    description:
      "O Potão Amazonas Berry é perfeito para compartilhar. 1 litro de açaí cremoso e natural para você montar do seu jeito em casa.",
    price: 48.9,
    sizes: [
      { label: "1 Litro", price: 48.9 },
      { label: "2 Litros", price: 89.9 },
    ],
    toppings: ["Kit completo de toppings (+R$ 12,90)"],
    image: potao,
    badge: "Família",
  },
  {
    id: "polpa-acai",
    name: "Polpa de Açaí 1kg",
    category: "Polpa",
    shortDescription: "Polpa pura congelada direto da Amazônia para você.",
    description:
      "Polpa de açaí 100% natural, congelada, vinda direto da Amazônia. Ideal para preparar em casa ou para revendedores.",
    price: 38.0,
    sizes: [
      { label: "1kg", price: 38.0 },
      { label: "5kg", price: 165.0 },
    ],
    toppings: [],
    image: popsicle,
  },
  {
    id: "milkshake-acai",
    name: "Milk-Shake de Açaí",
    category: "Milk-Shake",
    shortDescription: "A combinação perfeita: cremosidade do shake com sabor de açaí.",
    description:
      "Nosso milk-shake exclusivo de açaí, batido com sorvete artesanal e finalizado com chantilly.",
    price: 21.9,
    sizes: [
      { label: "400ml", price: 21.9 },
      { label: "550ml", price: 26.9 },
    ],
    toppings: ["Granola", "Leite condensado", "Mel"],
    image: milkshake,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
