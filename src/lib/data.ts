export interface Tenis {
  id: number;
  nome: string;
  preco: number;
  categoria: "masculino" | "feminino";
  imagem: string;
}

const IMAGEM_TENIS = "/tenis.jpg";

export const tenisData: Tenis[] = [
  {
    id: 1,
    nome: "Tênis Veloz Runner X1",
    preco: 349.90,
    categoria: "masculino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 2,
    nome: "Tênis Aurora Glide",
    preco: 429.90,
    categoria: "feminino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 3,
    nome: "Tênis Trovão Street",
    preco: 289.90,
    categoria: "masculino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 4,
    nome: "Tênis Brisa Flex",
    preco: 319.90,
    categoria: "feminino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 5,
    nome: "Tênis Orion Pulse",
    preco: 549.90,
    categoria: "masculino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 6,
    nome: "Tênis Luna Cloud",
    preco: 479.90,
    categoria: "feminino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 7,
    nome: "Tênis Falcão Urban",
    preco: 259.90,
    categoria: "masculino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 8,
    nome: "Tênis Serena Fit",
    preco: 299.90,
    categoria: "feminino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 9,
    nome: "Tênis Titan Trail",
    preco: 599.90,
    categoria: "masculino",
    imagem: IMAGEM_TENIS,
  },
  {
    id: 10,
    nome: "Tênis Nova Spark",
    preco: 389.90,
    categoria: "feminino",
    imagem: IMAGEM_TENIS,
  },
];