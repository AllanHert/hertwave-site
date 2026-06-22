export const IMG_WIDTH = 60;
export const IMG_HEIGHT = 85;
export const TOTAL_IMAGES = 20;

export type PortfolioCategory =
  | "Infraestrutura"
  | "Banco de Dados"
  | "Design"
  | "Produtividade"
  | "Dev Tools";

export interface PortfolioItem {
  image: string;
  href: string;
  alt: string;
  description: string;
  category: PortfolioCategory;
}

// Ordenado por categoria pra formar wedges contíguas no ring.
export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
  // Infraestrutura (3)
  {
    image: "/images/portfolio/site-01.jpg",
    href: "https://vercel.com",
    alt: "Vercel",
    description: "Plataforma de deploy e hosting para aplicações web modernas",
    category: "Infraestrutura",
  },
  {
    image: "/images/portfolio/site-20.jpg",
    href: "https://upstash.com",
    alt: "Upstash",
    description: "Redis e Kafka serverless pay-per-request para edge",
    category: "Infraestrutura",
  },
  {
    image: "/images/portfolio/site-16.jpg",
    href: "https://unkey.com",
    alt: "Unkey",
    description: "Gestão de API keys com rate limiting em tempo real",
    category: "Infraestrutura",
  },

  // Banco de Dados (5)
  {
    image: "/images/portfolio/site-05.jpg",
    href: "https://supabase.com",
    alt: "Supabase",
    description: "Alternativa open-source ao Firebase com banco Postgres",
    category: "Banco de Dados",
  },
  {
    image: "/images/portfolio/site-07.jpg",
    href: "https://planetscale.com",
    alt: "PlanetScale",
    description: "Banco de dados serverless com branching estilo Git",
    category: "Banco de Dados",
  },
  {
    image: "/images/portfolio/site-17.jpg",
    href: "https://neon.tech",
    alt: "Neon",
    description: "Postgres serverless com branching e auto-scaling",
    category: "Banco de Dados",
  },
  {
    image: "/images/portfolio/site-18.jpg",
    href: "https://turso.tech",
    alt: "Turso",
    description: "Banco SQLite distribuído na edge, ultra rápido",
    category: "Banco de Dados",
  },
  {
    image: "/images/portfolio/site-19.jpg",
    href: "https://convex.dev",
    alt: "Convex",
    description: "Backend reativo com banco de dados e funções serverless",
    category: "Banco de Dados",
  },

  // Design (3)
  {
    image: "/images/portfolio/site-10.jpg",
    href: "https://figma.com",
    alt: "Figma",
    description:
      "Ferramenta colaborativa de design de interfaces e prototipagem",
    category: "Design",
  },
  {
    image: "/images/portfolio/site-08.jpg",
    href: "https://framer.com",
    alt: "Framer",
    description: "Ferramenta de design e publicação de sites interativos",
    category: "Design",
  },
  {
    image: "/images/portfolio/site-03.jpg",
    href: "https://tailwindcss.com",
    alt: "Tailwind CSS",
    description: "Framework CSS utility-first para interfaces customizadas",
    category: "Design",
  },

  // Produtividade (4)
  {
    image: "/images/portfolio/site-02.jpg",
    href: "https://linear.app",
    alt: "Linear",
    description: "Ferramenta de gestão de projetos para equipes de engenharia",
    category: "Produtividade",
  },
  {
    image: "/images/portfolio/site-09.jpg",
    href: "https://notion.so",
    alt: "Notion",
    description:
      "Workspace all-in-one para documentação e gestão de conhecimento",
    category: "Produtividade",
  },
  {
    image: "/images/portfolio/site-13.jpg",
    href: "https://cal.com",
    alt: "Cal.com",
    description: "Plataforma open-source de agendamento de reuniões",
    category: "Produtividade",
  },
  {
    image: "/images/portfolio/site-11.jpg",
    href: "https://arc.net",
    alt: "Arc Browser",
    description: "Navegador reimaginado com foco em produtividade e design",
    category: "Produtividade",
  },

  // Dev Tools (5)
  {
    image: "/images/portfolio/site-04.jpg",
    href: "https://resend.com",
    alt: "Resend",
    description: "API de emails para desenvolvedores com foco em entregabilidade",
    category: "Dev Tools",
  },
  {
    image: "/images/portfolio/site-06.jpg",
    href: "https://clerk.com",
    alt: "Clerk",
    description: "Autenticação e gestão de usuários pronta pra usar",
    category: "Dev Tools",
  },
  {
    image: "/images/portfolio/site-15.jpg",
    href: "https://mintlify.com",
    alt: "Mintlify",
    description: "Documentação bonita que se atualiza automaticamente",
    category: "Dev Tools",
  },
  {
    image: "/images/portfolio/site-14.jpg",
    href: "https://dub.co",
    alt: "Dub",
    description: "Plataforma de links inteligentes com analytics avançado",
    category: "Dev Tools",
  },
  {
    image: "/images/portfolio/site-12.jpg",
    href: "https://liveblocks.io",
    alt: "Liveblocks",
    description: "Infraestrutura de colaboração em tempo real para apps",
    category: "Dev Tools",
  },
];
