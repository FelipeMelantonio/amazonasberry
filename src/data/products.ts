import copoAcai1 from "@/assets/copo-acai-1.png";
import copoAcai2 from "@/assets/copo-acai-2.png";
import copoAcaiCarrossel1 from "@/assets/copo-acai-carrossel1.png";
import copoAcaiCarrossel2 from "@/assets/copo-acai-carrossel-2.png";
import milkshake1 from "@/assets/milkshake-carrossel-1.webp";
import milkshake2 from "@/assets/milkshake-carrossel-2.webp";
import picole from "@/assets/picole-mosaico.webp";
import poteAcai from "@/assets/pote-acai-background.png";

export type ProductCategory = "Açaí" | "Sorvete" | "Milk-Shake" | "Picolé" | "Embalagens";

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
    id: "acai-copo-self-service",
    name: "Açaí no Copo",
    category: "Açaí",
    shortDescription: "Copos de 270ml, 350ml, 500ml e 720ml para montar do seu jeito.",
    description:
      "Descubra a delícia do açaí combinado com ingredientes frescos e naturais. Escolha o tamanho ideal, aproveite uma grande variedade de complementos e crie sua combinação perfeita em nosso self-service.",
    price: 14.9,
    sizes: [
      { label: "270ml", price: 14.9 },
      { label: "350ml", price: 18.9 },
      { label: "500ml", price: 24.9 },
      { label: "720ml", price: 34.9 },
    ],
    toppings: ["Frutas da época", "Granola", "Leite condensado", "Leite em pó", "Paçoca"],
    image: copoAcai1,
    badge: "Self-service",
  },
  {
    id: "acai-polpanorte",
    name: "Açaí Polpanorte",
    category: "Açaí",
    shortDescription: "Do potinho ao potão, no tamanho perfeito para toda ocasião.",
    description:
      "Do potinho ao potão, o seu Açaí Polpanorte no tamanho perfeito para toda ocasião. Uma opção prática para consumir na loja, levar para casa ou compartilhar.",
    price: 18.9,
    sizes: [
      { label: "220ml", price: 18.9 },
      { label: "1.5L", price: 46.9 },
      { label: "5L", price: 129.9 },
      { label: "10L", price: 239.9 },
    ],
    toppings: ["Complementos variados", "Frutas da época"],
    image: poteAcai,
    badge: "Polpanorte",
  },
  {
    id: "cupuaçu",
    name: "Cupuaçu",
    category: "Açaí",
    shortDescription: "Sabor exótico e tropical para variar o pedido.",
    description:
      "Oferecemos o sabor exótico do cupuaçu, uma opção tropical deliciosa para quem quer variar mantendo uma experiência cremosa e refrescante.",
    price: 16.9,
    sizes: [
      { label: "270ml", price: 16.9 },
      { label: "350ml", price: 20.9 },
      { label: "500ml", price: 26.9 },
    ],
    toppings: ["Frutas da época", "Granola", "Leite condensado"],
    image: copoAcai2,
  },
  {
    id: "sorvete-artesanal",
    name: "Sorvete Artesanal",
    category: "Sorvete",
    shortDescription: "Gelatos com mais de 20 sabores rotacionais.",
    description:
      "Na nossa loja, os sorvetes são uma verdadeira paixão. Produzidos com ingredientes de alta qualidade e um toque de criatividade, nossos sorvetes são uma experiência deliciosa que agrada a todos os paladares.",
    price: 12.9,
    sizes: [
      { label: "1 bola", price: 12.9 },
      { label: "2 bolas", price: 18.9 },
      { label: "3 bolas", price: 24.9 },
    ],
    toppings: ["Toppings variados", "Calda", "Frutas"],
    image: copoAcaiCarrossel2,
    badge: "+20 sabores",
  },
  {
    id: "milkshake-gourmet",
    name: "Milk-Shake Gourmet",
    category: "Milk-Shake",
    shortDescription: "Milk-shakes exclusivos, cremosos e de fabricação própria.",
    description:
      "Os milk-shakes são produzidos com ingredientes de alta qualidade e um toque de criatividade. Nossos produtos são artesanais, cremosos e de fabricação própria.",
    price: 19.9,
    sizes: [
      { label: "400ml", price: 19.9 },
      { label: "550ml", price: 24.9 },
      { label: "700ml", price: 29.9 },
    ],
    toppings: ["Calda", "Chantilly", "Toppings variados"],
    image: milkshake1,
    badge: "Gourmet",
  },
  {
    id: "milkshake-especial",
    name: "Milk-Shake Especial",
    category: "Milk-Shake",
    shortDescription: "Uma experiência cremosa para todos os paladares.",
    description:
      "Exclusivos milk-shakes gourmet para quem busca uma bebida cremosa, personalizada e preparada com cuidado em cada detalhe.",
    price: 21.9,
    sizes: [
      { label: "400ml", price: 21.9 },
      { label: "550ml", price: 26.9 },
    ],
    toppings: ["Calda", "Chantilly", "Toppings variados"],
    image: milkshake2,
  },
  {
    id: "picoles-variados",
    name: "Picolés Variados",
    category: "Picolé",
    shortDescription: "Picolés de sabores variados que atendem a qualquer gosto.",
    description:
      "Picolés de sabores variados, pensados para atender a diferentes gostos e completar a experiência da Amazonas Berry.",
    price: 7.9,
    sizes: [
      { label: "Unidade", price: 7.9 },
      { label: "Caixa", price: 39.9 },
    ],
    toppings: [],
    image: picole,
  },
  {
    id: "acai-toppings-frutas",
    name: "Açaí com Toppings",
    category: "Açaí",
    shortDescription: "+15 toppings e frutas da época para montar sua combinação.",
    description:
      "Aproveite uma grande variedade de complementos e crie sua combinação perfeita em nosso self-service com toppings e frutas da época.",
    price: 22.9,
    sizes: [
      { label: "350ml", price: 22.9 },
      { label: "500ml", price: 28.9 },
      { label: "720ml", price: 38.9 },
    ],
    toppings: ["Frutas da época", "Granola", "Leite condensado", "Leite em pó", "Paçoca"],
    image: copoAcaiCarrossel1,
    badge: "+15 toppings",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
