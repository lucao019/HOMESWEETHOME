import {
  Activity,
  Archive,
  BookOpen,
  Brain,
  Building2,
  Calculator,
  Dumbbell,
  Gamepad2,
  History,
  MessageCircle,
  Trophy,
  Users,
  Wrench,
  FileText,
} from "lucide-react"

export const dashboardNavigation = [
  {
    id: "treino",
    label: "Treino",
    items: [
      {
        id: "treino-ativo",
        label: "Treino Ativo",
        description: "Inicie e registre seu treino.",
        href: "/treino-ativo",
        icon: Dumbbell,
      },
      {
        id: "treino-quest",
        label: "Treino Quest",
        description: "Sistema de quests e progressão.",
        href: "/dashboard/treino-quest",
        icon: Gamepad2,
      },
      {
        id: "quest",
        label: "Quest",
        description: "Desafios e progressão.",
        href: "/dashboard/quest",
        icon: Gamepad2,
      },
      {
        id: "calculadora",
        label: "Calculadora",
        description: "Calcule calorias e macronutrientes.",
        href: "/dashboard/calculadora",
        icon: Calculator,
      },
      {
        id: "evolucao",
        label: "Evolução",
        description: "Acompanhe sua evolução.",
        href: "/dashboard/evolucao",
        icon: Activity,
      },
      {
        id: "historico",
        label: "Histórico",
        description: "Consulte seus registros.",
        href: "/dashboard/historico",
        icon: History,
      },
    ],
  },

  {
    id: "conteudo",
    label: "Conteúdo",
    items: [
      {
        id: "arquivo",
        label: "Arquivo",
        description: "Arquivos e documentos.",
        href: "/dashboard/arquivo",
        icon: Archive,
      },
      {
        id: "biblioteca",
        label: "Biblioteca",
        description: "Materiais e conteúdos.",
        href: "/dashboard/biblioteca",
        icon: BookOpen,
      },
      {
        id: "conteudo",
        label: "Conteúdo",
        description: "Área de conteúdo.",
        href: "/dashboard/conteudo",
        icon: FileText,
      },
      {
        id: "dicas",
        label: "Dicas",
        description: "Dicas e orientações.",
        href: "/dashboard/dicas",
        icon: Brain,
      },
      {
        id: "posts",
        label: "Posts",
        description: "Publicações.",
        href: "/dashboard/posts",
        icon: FileText,
      },
    ],
  },

  {
    id: "social",
    label: "Social",
    items: [
      {
        id: "chat",
        label: "Chat",
        description: "Converse com outros usuários.",
        href: "/dashboard/chat",
        icon: MessageCircle,
      },
      {
        id: "leaderboards",
        label: "Leaderboards",
        description: "Ranking e competição.",
        href: "/dashboard/leaderboards",
        icon: Trophy,
      },
      {
        id: "membros",
        label: "Membros",
        description: "Explore os membros.",
        href: "/dashboard/membros",
        icon: Users,
      },
    ],
  },

  {
    id: "mente",
    label: "Mente & Biohacking",
    items: [
      {
        id: "biohacker",
        label: "Biohacker",
        description: "Ferramentas de biohacking.",
        href: "/dashboard/biohacker",
        icon: Brain,
      },
      {
        id: "mente",
        label: "Mente",
        description: "Área mental e cognitiva.",
        href: "/dashboard/mente",
        icon: Brain,
      },
    ],
  },

  {
    id: "negocios",
    label: "Negócios",
    items: [
      {
        id: "empresa",
        label: "Empresa",
        description: "Área empresarial.",
        href: "/dashboard/empresa",
        icon: Building2,
      },
      {
        id: "consultoria",
        label: "Consultoria",
        description: "Área de consultoria.",
        href: "/dashboard/consultoria",
        icon: Users,
      },
      {
        id: "oficina-tech",
        label: "Oficina Tech",
        description: "Ferramentas e projetos técnicos.",
        href: "/dashboard/oficina-tech",
        icon: Wrench,
      },
    ],
  },
]