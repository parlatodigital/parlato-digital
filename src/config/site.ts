/**
 * Configuração central do site da Parlato Digital.
 *
 * Este é o único arquivo que precisa ser editado para atualizar
 * dados de contato, navegação e informações gerais do site.
 */

export type NavItem = {
  label: string;
  href: string;
  description: string;
};

export type SiteConfig = {
  /** Nome da empresa em formato de texto (títulos e metadados). */
  name: string;
  /** Identidade textual temporária exibida no cabeçalho e no rodapé. */
  wordmark: string;
  /** Descrição curta usada nos metadados e no rodapé. */
  description: string;
  location: string;
  contact: {
    /** Preencha com o e-mail da empresa. Enquanto estiver vazio, não será exibido. */
    email: string;
    /** Preencha somente com números: 55 + DDD + número. Enquanto estiver vazio, não será exibido. */
    whatsapp: string;
    instagram: {
      handle: string;
      url: string;
    };
  };
  nav: NavItem[];
};

export const siteConfig: SiteConfig = {
  name: "Parlato Digital",
  wordmark: "PARLATO DIGITAL",
  description:
    "A Parlato Digital é uma empresa de criação e desenvolvimento de sites.",
  location: "Monte Sião - MG",
  contact: {
    email: "",
    whatsapp: "5535991633644",
    instagram: {
      handle: "@parlatodigital",
      url: "https://www.instagram.com/parlatodigital/",
    },
  },
  nav: [
    {
      label: "Início",
      href: "/",
      description: "Apresentação da Parlato Digital.",
    },
    {
      label: "Monte seu site",
      href: "/monte-seu-site",
      description: "Escolha o modelo do site e o plano mensal.",
    },
    {
      label: "Serviços",
      href: "/servicos",
      description: "O que a Parlato Digital oferece.",
    },
    {
      label: "Planos e preços",
      href: "/planos",
      description: "Opções de contratação e valores.",
    },
    {
      label: "Portfólio",
      href: "/portfolio",
      description: "Projetos desenvolvidos pela Parlato Digital.",
    },
    {
      label: "Contato",
      href: "/contato",
      description: "Fale com a Parlato Digital.",
    },
  ],
};
