import { ServiceItem, ProjectItem } from './types';

export const BRAND_NAME = "DEV_HQ";
export const HERO_HEADLINE = "SOLUÇÕES DIGITAIS PODEROSAS.";
export const HERO_SUBHEADLINE = "Engenharia de Software & Marketing Estratégico.";

export const SERVICES: ServiceItem[] = [
  {
    id: "ecommerce-pro",
    title: "E-commerce Pro",
    description: "Lojas que vendem enquanto você dorme.",
    price: "Start: R$ 500,00",
    longDescription: "Desenvolvemos lojas virtuais de alta performance, focadas em conversão e experiência do usuário. Integração total com gateways de pagamento, logística e ferramentas de marketing.",
    features: ["Painel Administrativo Intuitivo", "Checkout Transparente", "Otimização para Mobile", "Integração com Pixel e Analytics"]
  },
  {
    id: "artes-digitais",
    title: "Artes Digitais",
    description: "Design que para o scroll.",
    price: "Start: R$ 15,00",
    longDescription: "Criação de identidade visual e peças publicitárias que capturam a atenção instantaneamente. Design estratégico focado em aumentar o CTR dos seus anúncios.",
    features: ["Social Media Design", "Identidade Visual", "Motion Graphics", "Banners de Alta Conversão"]
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "Alta conversão e velocidade extrema.",
    price: "Orçamento Personalizado",
    longDescription: "Páginas de vendas projetadas com engenharia de persuasão e performance técnica impecável. Otimizadas para carregar em milissegundos e converter visitantes em clientes.",
    features: ["Copywriting Persuasivo", "Velocidade de Carregamento < 1s", "Design Responsivo Premium", "Tagueamento Avançado (Pixel/API)"]
  },
  {
    id: "trafego-pago",
    title: "Tráfego Pago",
    description: "Ads estratégicos.",
    price: "Sob Consulta",
    longDescription: "Gestão estratégica de tráfego para escalar suas vendas. Utilizamos inteligência de dados para otimizar cada centavo do seu investimento em mídia.",
    features: ["Gestão Meta Ads & Google Ads", "Remarketing Estratégico", "Análise de Dados e ROI", "Relatórios Semanais"]
  }
];

export const CONTACT_PHONE = "+55 62 99571-4707";
export const CONTACT_CTA = "VAMOS CONVERSAR?";

// Helper to generate WhatsApp link
export const getWhatsAppLink = (text: string) => 
  `https://wa.me/${CONTACT_PHONE.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;

export const PROJECTS: ProjectItem[] = [
  {
    client: "Ceara Pragas",
    type: "Site Institucional",
    image: "https://picsum.photos/800/600?grayscale&blur=2",
    link: getWhatsAppLink("Olá! Gostaria de ver o case do Ceara Pragas.")
  },
  {
    client: "Campanha Dia dos Namorados",
    type: "Landing Page",
    image: "https://picsum.photos/800/600?grayscale",
    link: getWhatsAppLink("Olá! Gostaria de ver a Landing Page da Campanha Dia dos Namorados.")
  },
  {
    client: "Loja Virtual Full",
    type: "E-commerce",
    image: "https://picsum.photos/800/600?grayscale&blur=1",
    link: getWhatsAppLink("Olá! Gostaria de conhecer a estrutura da Loja Virtual Full.")
  }
];