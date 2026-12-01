"use client"

import { useState, useEffect } from "react"
import { Target, BookOpen, Check, X, ArrowRight, Trophy, RotateCcw, Swords, Activity, Monitor, Cpu, FileText, Globe, Shield, Keyboard } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"

// 📂 DADOS DO SISTEMA: TRILHAS DE ESTUDO (MÓDULOS)
interface Questao {
  id: number
  materia: string
  enunciado: string
  alternativas: string[]
  respostaCorreta: number
}

interface ModuloTreino {
  id: string
  titulo: string
  descricao: string
  icone: any
  corBotao: string
  questoes: Questao[]
}

const modulosTreino: ModuloTreino[] = [
  {
    id: "info_hard_win",
    titulo: "Info: Hardware & Windows",
    descricao: "Componentes físicos, memórias e SO Windows.",
    icone: Cpu,
    corBotao: "bg-blue-600 hover:bg-blue-700 shadow-[0_0_20px_rgba(37,99,235,0.3)]",
    questoes: [
      { id: 1, materia: "Hardware", enunciado: "Qual das memórias abaixo é considerada volátil, ou seja, perde seus dados quando o computador é desligado?", alternativas: ["Memória RAM", "Disco Rígido (HD)", "SSD", "Pen Drive", "ROM"], respostaCorreta: 0 },
      { id: 2, materia: "SO Linux", enunciado: "Diferente do Windows, o Linux é caracterizado principalmente por ser um sistema operacional de:", alternativas: ["Código fechado (Proprietário)", "Código aberto (Open Source)", "Uso exclusivo em celulares", "Hardware físico", "Uso apenas para jogos"], respostaCorreta: 1 },
      { id: 3, materia: "Windows", enunciado: "No Windows 10, qual atalho abre diretamente o Gerenciador de Tarefas?", alternativas: ["Win + R", "Alt + F4", "Ctrl + Shift + Esc", "Ctrl + Alt + Del", "Win + D"], respostaCorreta: 2 },
      { id: 4, materia: "Hardware", enunciado: "Comparado a um Disco Rígido (HDD) tradicional, o SSD (Solid State Drive) possui a vantagem de:", alternativas: ["Ser muito mais pesado.", "Depender de discos magnéticos.", "Desfragmentar dados automaticamente.", "Ter velocidade de leitura e gravação muito maior.", "Ser imune a vírus de software."], respostaCorreta: 3 },
      { id: 5, materia: "Windows", enunciado: "Qual é a extensão de arquivo padrão utilizada para programas executáveis no ambiente Windows?", alternativas: [".txt", ".docx", ".xlsx", ".pdf", ".exe"], respostaCorreta: 4 },
      { id: 6, materia: "Windows", enunciado: "Para renomear um arquivo ou pasta selecionada no Windows Explorer utilizando apenas o teclado, pressiona-se a tecla:", alternativas: ["F2", "F5", "Delete", "Enter", "F12"], respostaCorreta: 0 },
      { id: 7, materia: "Hardware", enunciado: "Qual dos dispositivos abaixo atua EXCLUSIVAMENTE como dispositivo de saída de dados?", alternativas: ["Teclado", "Monitor", "Mouse", "Scanner", "Microfone"], respostaCorreta: 1 },
      { id: 8, materia: "Windows", enunciado: "Arquivos excluídos do Disco Rígido no Windows, por padrão, são movidos para:", alternativas: ["A Nuvem", "Painel de Controle", "Lixeira", "Área de Trabalho", "Gerenciador de Dispositivos"], respostaCorreta: 2 },
      { id: 9, materia: "Sistemas Operacionais", enunciado: "Qual sistema operacional é desenvolvido e utilizado exclusivamente nos computadores da Apple?", alternativas: ["Linux", "Windows 11", "Android", "macOS", "Ubuntu"], respostaCorreta: 3 },
      { id: 10, materia: "Hardware", enunciado: "A velocidade de processamento de uma CPU moderna é geralmente medida em:", alternativas: ["Bytes", "Megabytes (MB)", "Pixels", "Volts", "Gigahertz (GHz)"], respostaCorreta: 4 },
    ]
  },
  {
    id: "info_office",
    titulo: "Info: Word & Excel",
    descricao: "Fórmulas, formatação e suíte Microsoft Office.",
    icone: FileText,
    corBotao: "bg-emerald-600 hover:bg-emerald-700 shadow-[0_0_20px_rgba(5,150,105,0.3)]",
    questoes: [
      { id: 1, materia: "MS Excel", enunciado: "No Excel, qual é a sintaxe correta para somar todos os valores do intervalo entre a célula A1 e A10?", alternativas: ["=SOMA(A1:A10)", "=SOMA(A1;A10)", "=SOMAR(A1-A10)", "=TOTAL(A1:A10)", "=ADICIONAR(A1, A10)"], respostaCorreta: 0 },
      { id: 2, materia: "MS Word", enunciado: "Qual o atalho de teclado padrão no Microsoft Word (em português) para aplicar o formato Negrito a um texto selecionado?", alternativas: ["Ctrl + B", "Ctrl + N", "Ctrl + I", "Ctrl + U", "Ctrl + Z"], respostaCorreta: 1 },
      { id: 3, materia: "MS Excel", enunciado: "No Excel, qual símbolo é utilizado para criar uma referência absoluta (travar a célula) em uma fórmula?", alternativas: ["@", "#", "$", "%", "&"], respostaCorreta: 2 },
      { id: 4, materia: "MS PowerPoint", enunciado: "No PowerPoint, qual tecla é utilizada para iniciar a apresentação de slides desde o primeiro slide?", alternativas: ["F1", "F3", "Ctrl + P", "F5", "Esc"], respostaCorreta: 3 },
      { id: 5, materia: "MS Word", enunciado: "Qual das extensões abaixo é o formato de documento padrão das versões modernas do Microsoft Word?", alternativas: [".xls", ".ppt", ".pdf", ".txt", ".docx"], respostaCorreta: 4 },
      { id: 6, materia: "MS Excel", enunciado: "Qual função do Excel é utilizada para procurar um valor na primeira coluna de uma tabela e retornar um valor na mesma linha de outra coluna?", alternativas: ["PROCV", "SE", "CONT.NÚM", "MÁXIMO", "MÉDIA"], respostaCorreta: 0 },
      { id: 7, materia: "MS PowerPoint", enunciado: "No PowerPoint, a 'Transição' refere-se a:", alternativas: ["Efeito aplicado a um texto.", "Efeito visual ao passar de um slide para o outro.", "Inserir um vídeo no slide.", "Mudar a cor do plano de fundo.", "Salvar em formato PDF."], respostaCorreta: 1 },
      { id: 8, materia: "MS Word", enunciado: "No MS Word, o atalho Ctrl + J é utilizado para alinhar o texto de forma:", alternativas: ["Centralizada", "À esquerda", "Justificada", "À direita", "Em colunas"], respostaCorreta: 2 },
      { id: 9, materia: "MS Excel", enunciado: "No Excel, o recurso 'Mesclar e Centralizar' tem a finalidade de:", alternativas: ["Dividir uma célula em duas.", "Somar valores centrais.", "Apagar as bordas da tabela.", "Juntar duas ou mais células selecionadas em uma só.", "Centralizar a planilha na hora da impressão."], respostaCorreta: 3 },
      { id: 10, materia: "Pacote Office", enunciado: "O Microsoft Office 365 diferencia-se das versões clássicas (como o Office 2013) principalmente por:", alternativas: ["Ser um software livre e gratuito.", "Funcionar apenas em dispositivos móveis.", "Não possuir o MS Word.", "Não necessitar de internet.", "Ser um serviço de assinatura com forte integração em nuvem."], respostaCorreta: 4 },
    ]
  },
  {
    id: "info_redes",
    titulo: "Info: Redes & Internet",
    descricao: "Navegadores, Protocolos, Intranet e IP.",
    icone: Globe,
    corBotao: "bg-indigo-600 hover:bg-indigo-700 shadow-[0_0_20px_rgba(79,70,229,0.3)]",
    questoes: [
      { id: 1, materia: "Internet", enunciado: "Na URL de um site, a presença do protocolo HTTPS (ao invés de HTTP) indica que:", alternativas: ["A comunicação entre o navegador e o site é criptografada e segura.", "O site é mais rápido.", "O site pertence ao governo.", "O site está livre de vírus.", "É um site de comércio eletrônico exclusivo."], respostaCorreta: 0 },
      { id: 2, materia: "Redes", enunciado: "A sigla LAN (Local Area Network) refere-se a uma rede de computadores de abrangência:", alternativas: ["Mundial", "Local (como um prédio ou residência)", "Estadual", "Metropolitana", "Espacial"], respostaCorreta: 1 },
      { id: 3, materia: "Navegadores", enunciado: "No Google Chrome, qual atalho de teclado abre uma nova janela de Navegação Anônima?", alternativas: ["Ctrl + N", "Ctrl + T", "Ctrl + Shift + N", "Ctrl + Shift + T", "Alt + F4"], respostaCorreta: 2 },
      { id: 4, materia: "Redes", enunciado: "Qual é o nome do endereço lógico e único atribuído a cada dispositivo conectado a uma rede TCP/IP?", alternativas: ["MAC Address", "URL", "DNS", "Endereço IP", "HTTP"], respostaCorreta: 3 },
      { id: 5, materia: "Redes", enunciado: "O equipamento cuja principal função é encaminhar pacotes de dados entre diferentes redes (ex: da sua casa para a Internet) é o:", alternativas: ["Hub", "Switch", "Placa de Vídeo", "Cabo de Rede", "Roteador"], respostaCorreta: 4 },
      { id: 6, materia: "Internet", enunciado: "O que caracteriza uma INTRANET?", alternativas: ["Rede corporativa restrita e privada que usa tecnologias da Internet.", "A rede mundial de computadores pública.", "Um cabo de fibra óptica.", "Um site de buscas governamental.", "Uma rede que só funciona via Wi-Fi."], respostaCorreta: 0 },
      { id: 7, materia: "Protocolos", enunciado: "Qual é o protocolo padrão utilizado na Internet para a transferência de arquivos entre um cliente e um servidor?", alternativas: ["SMTP", "FTP", "POP3", "IMAP", "HTML"], respostaCorreta: 1 },
      { id: 8, materia: "Navegadores", enunciado: "Pequenos arquivos de texto salvos no seu computador pelos sites para lembrar de suas preferências e sessões de login são chamados de:", alternativas: ["Vírus", "Spam", "Cookies", "Trojans", "Caches"], respostaCorreta: 2 },
      { id: 9, materia: "Redes", enunciado: "O serviço de DNS (Domain Name System) tem como função principal:", alternativas: ["Aumentar a velocidade da internet.", "Proteger o computador de hackers.", "Baixar arquivos via Torrent.", "Traduzir nomes de domínio (ex: google.com) em endereços IP.", "Criar conexões sem fio."], respostaCorreta: 3 },
      { id: 10, materia: "Internet", enunciado: "O conceito de EXTRANET pode ser definido como:", alternativas: ["Uma Intranet que não usa IP.", "A Dark Web.", "Uma rede sem fio pública.", "A mesma coisa que a Internet comum.", "Uma extensão da Intranet corporativa estendida a parceiros e clientes externos."], respostaCorreta: 4 },
    ]
  },
  {
    id: "info_seguranca",
    titulo: "Info: Segurança da Informação",
    descricao: "Malwares, Backups, Criptografia e Phishing.",
    icone: Shield,
    corBotao: "bg-rose-600 hover:bg-rose-700 shadow-[0_0_20px_rgba(225,29,72,0.3)]",
    questoes: [
      { id: 1, materia: "Malwares", enunciado: "O tipo de código malicioso que sequestra os dados do usuário através de criptografia e cobra um resgate (geralmente em criptomoedas) é o:", alternativas: ["Ransomware", "Adware", "Spyware", "Worm", "Trojan"], respostaCorreta: 0 },
      { id: 2, materia: "Ataques", enunciado: "Um e-mail falso se passando pelo seu banco, pedindo que você clique em um link e digite sua senha, é uma clássica tentativa de ataque conhecido como:", alternativas: ["DDoS", "Phishing", "Backdoor", "Ransomware", "Botnet"], respostaCorreta: 1 },
      { id: 3, materia: "Segurança", enunciado: "A ferramenta de segurança (hardware ou software) que monitora e controla o tráfego de rede de entrada e saída, agindo como um 'filtro' ou parede de proteção, é o:", alternativas: ["Navegador", "Antivírus", "Firewall", "Proxy", "Backup"], respostaCorreta: 2 },
      { id: 4, materia: "Segurança", enunciado: "Para garantir a disponibilidade dos dados em caso de falha física do HD, a prática mais recomendada é:", alternativas: ["Trocar a senha periodicamente.", "Usar filtro de linha.", "Instalar dois antivírus.", "Fazer Backup (cópia de segurança).", "Usar o Windows Update."], respostaCorreta: 3 },
      { id: 5, materia: "Malwares", enunciado: "Qual o nome genérico dado aos programas maliciosos desenvolvidos para espionar as atividades do usuário e capturar informações sigilosas?", alternativas: ["Freeware", "Shareware", "Ransomware", "Worm", "Spyware"], respostaCorreta: 4 },
      { id: 6, materia: "Criptografia", enunciado: "A função principal da criptografia na transmissão de dados pela internet é:", alternativas: ["Embaralhar as informações para garantir a confidencialidade.", "Compactar o arquivo para ele ficar menor.", "Impedir que o computador pegue vírus.", "Aumentar a velocidade da conexão.", "Fazer o backup automático na nuvem."], respostaCorreta: 0 },
      { id: 7, materia: "Malwares", enunciado: "Diferente de um Worm, um Vírus de computador tradicional precisa obrigatoriamente de:", alternativas: ["Conexão Wi-Fi.", "Um programa hospedeiro ou arquivo para se propagar.", "Um pendrive físico.", "Senha de administrador.", "Um firewall desativado."], respostaCorreta: 1 },
      { id: 8, materia: "Malwares", enunciado: "Um WORM (Verme) se diferencia de um vírus clássico porque:", alternativas: ["É um vírus biológico.", "Afeta apenas smartphones.", "É autossuficiente e se propaga pelas redes sem precisar infectar um arquivo hospedeiro.", "Ele corrige falhas do sistema.", "Criptografa o disco rígido."], respostaCorreta: 2 },
      { id: 9, materia: "Redes", enunciado: "O termo VPN significa 'Virtual Private Network'. Qual é a sua principal utilidade?", alternativas: ["Criar um backup no pen drive.", "Bloquear pop-ups no navegador.", "Acelerar jogos online.", "Criar um túnel criptografado seguro sobre uma rede pública (Internet).", "Limpar o cache do roteador."], respostaCorreta: 3 },
      { id: 10, materia: "Segurança", enunciado: "O mecanismo de 'Autenticação em Duas Etapas' (2FA) serve para:", alternativas: ["Logar em dois computadores ao mesmo tempo.", "Exigir apenas uma senha fácil.", "Aumentar a velocidade do login.", "Substituir o antivírus.", "Exigir uma confirmação extra (ex: código no celular) além da senha para acessar a conta."], respostaCorreta: 4 },
    ]
  },
  {
    id: "info_atalhos",
    titulo: "Info: Atalhos & Nuvem",
    descricao: "Produtividade de Teclado e Cloud Computing.",
    icone: Keyboard,
    corBotao: "bg-violet-600 hover:bg-violet-700 shadow-[0_0_20px_rgba(124,58,237,0.3)]",
    questoes: [
      { id: 1, materia: "Atalhos Windows", enunciado: "No Windows, o atalho universal para COPIAR um arquivo ou texto selecionado é:", alternativas: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + P", "Ctrl + S"], respostaCorreta: 0 },
      { id: 2, materia: "Atalhos Windows", enunciado: "No Windows, o atalho universal para COLAR um arquivo ou texto previamente copiado é:", alternativas: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + B", "Ctrl + K"], respostaCorreta: 1 },
      { id: 3, materia: "Atalhos Windows", enunciado: "Qual combinação de teclas no Windows minimiza instantaneamente todas as janelas e mostra a Área de Trabalho (Desktop)?", alternativas: ["Win + E", "Alt + Tab", "Win + D", "Ctrl + Alt + Del", "Win + L"], respostaCorreta: 2 },
      { id: 4, materia: "Atalhos Windows", enunciado: "Para abrir rapidamente o Explorador de Arquivos (Windows Explorer), utiliza-se o atalho:", alternativas: ["Win + R", "Win + S", "Win + X", "Win + E", "Alt + F4"], respostaCorreta: 3 },
      { id: 5, materia: "Atalhos Windows", enunciado: "O atalho Alt + Tab no Windows é utilizado para:", alternativas: ["Fechar a janela ativa.", "Bloquear o computador.", "Abrir o menu Iniciar.", "Salvar o documento.", "Alternar rapidamente entre as janelas/programas abertos."], respostaCorreta: 4 },
      { id: 6, materia: "Atalhos Office", enunciado: "No Microsoft Word (em português), para SALVAR o documento rapidamente pelo teclado, pressiona-se:", alternativas: ["Ctrl + B", "Ctrl + S", "Ctrl + P", "Ctrl + A", "Ctrl + N"], respostaCorreta: 0 },
      { id: 7, materia: "Atalhos Windows", enunciado: "Para 'Selecionar Tudo' dentro de uma pasta no Windows Explorer, deve-se usar o atalho:", alternativas: ["Ctrl + T", "Ctrl + A", "Ctrl + E", "Ctrl + S", "Ctrl + Alt + A"], respostaCorreta: 1 },
      { id: 8, materia: "Cloud Computing", enunciado: "Qual é o nome do serviço oficial de armazenamento em nuvem da Microsoft, já integrado nativamente ao Windows 10/11?", alternativas: ["iCloud", "Google Drive", "OneDrive", "Dropbox", "Amazon S3"], respostaCorreta: 2 },
      { id: 9, materia: "Cloud Computing", enunciado: "Qual destes serviços de nuvem pertence ao ecossistema do Google?", alternativas: ["OneDrive", "Azure", "iCloud", "Google Drive", "AWS"], respostaCorreta: 3 },
      { id: 10, materia: "Cloud Computing", enunciado: "A principal característica/vantagem de armazenar arquivos 'na Nuvem' (Cloud Computing) é:", alternativas: ["Ocupar mais espaço no HD físico do computador local.", "Tornar o computador invulnerável a vírus.", "Garantir que a internet fique mais rápida.", "Necessitar de disquetes para backup.", "Permitir o acesso aos arquivos a partir de qualquer dispositivo conectado à Internet."], respostaCorreta: 4 },
    ]
  },
  {
    id: "geral_01",
    titulo: "Simulado Geral (Misto)",
    descricao: "Português, Matemática, Legislação e Específicos.",
    icone: BookOpen,
    corBotao: "bg-cyan-600 hover:bg-cyan-700 shadow-[0_0_20px_rgba(8,145,178,0.3)]",
    questoes: [
      { id: 1, materia: "Língua Portuguesa", enunciado: "Assinale a alternativa onde o uso da crase está correto.", alternativas: ["Fomos a festa juntos.", "Ele se referiu à mulher de azul.", "Caminhamos passo a passo.", "Escrevi a lápis.", "Entregou o livro a ele."], respostaCorreta: 1 },
      { id: 2, materia: "Língua Portuguesa", enunciado: "Qual palavra está grafada corretamente?", alternativas: ["Exceção", "Esceção", "Excessão", "Exseção", "Eçeção"], respostaCorreta: 0 },
      { id: 3, materia: "Matemática", enunciado: "Um livro custava R$ 80,00 e teve um desconto de 15%. Qual o novo valor?", alternativas: ["R$ 65,00", "R$ 68,00", "R$ 70,00", "R$ 72,00", "R$ 75,00"], respostaCorreta: 1 },
      { id: 4, materia: "Matemática", enunciado: "Se 3 impressoras imprimem 300 páginas em 10 minutos, quantas páginas 5 impressoras imprimem no mesmo tempo?", alternativas: ["400", "450", "500", "550", "600"], respostaCorreta: 2 },
      { id: 5, materia: "Conhecimentos Gerais", enunciado: "Qual o principal marco histórico e turístico da cidade de Santo Ângelo/RS?", alternativas: ["Usina do Gasômetro", "Ruínas de São Miguel das Missões", "Catedral Angelopolitana", "Parque da Guarita", "Cristo Protetor"], respostaCorreta: 2 },
      { id: 6, materia: "Conhecimentos Gerais", enunciado: "Santo Ângelo faz parte de qual importante região histórica do Rio Grande do Sul?", alternativas: ["Serra Gaúcha", "Campanha", "Região das Missões", "Vale do Taquari", "Litoral Norte"], respostaCorreta: 2 },
      { id: 7, materia: "Legislação", enunciado: "Na administração pública, o princípio que exige que o ato administrativo seja praticado visando o interesse público é:", alternativas: ["Legalidade", "Impessoalidade", "Moralidade", "Publicidade", "Eficiência"], respostaCorreta: 1 },
      { id: 8, materia: "Legislação", enunciado: "O servidor público estável só perderá o cargo em virtude de:", alternativas: ["Decisão de chefia imediata.", "Sentença judicial transitada em julgado.", "Falta justificada.", "Redução de salário.", "Mudança de gestão."], respostaCorreta: 1 },
      { id: 9, materia: "Conhecimentos Específicos", enunciado: "Na Classificação Decimal de Dewey (CDD), a classe principal 000 é reservada para:", alternativas: ["Filosofia e Psicologia", "Religião", "Ciências Sociais", "Generalidades, Ciência da Computação e Informação", "Linguagem"], respostaCorreta: 3 },
      { id: 10, materia: "Conhecimentos Específicos", enunciado: "O processo de descrever um documento para identificá-lo em um acervo chama-se:", alternativas: ["Indexação", "Catalogação", "Classificação", "Desbastamento", "Comutação"], respostaCorreta: 1 },
    ]
  }
]

// 📂 MOTOR DO SISTEMA
export default function QuestConcursoPage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [telaAtiva, setTelaAtiva] = useState<"HOME" | "QUEST" | "RESULTADO">("HOME")
  
  const [xpTotal, setXpTotal] = useState(0) 
  const nivelAtual = Math.floor(xpTotal / 1000) + 1

  const [moduloAtivo, setModuloAtivo] = useState<ModuloTreino | null>(null)
  const [indiceQuestao, setIndiceQuestao] = useState(0)
  const [alternativaSelecionada, setAlternativaSelecionada] = useState<number | null>(null)
  const [respondido, setRespondido] = useState(false)
  const [xpGanhoNaSessao, setXpGanhoNaSessao] = useState(0)
  const [stats, setStats] = useState<Record<string, any>>({})

  // Carrega XP do banco (Supabase)
  useEffect(() => {
    async function carregarProgresso() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
        const { data } = await supabase
          .from("quest_history")
          .select("xp_ganho")
          .eq("user_id", user.id)
        
        if (data && data.length > 0) {
          const totalCalculado = data.reduce((acc, quest) => acc + quest.xp_ganho, 0)
          setXpTotal(totalCalculado)
        }
      }
    }
    carregarProgresso()
  }, [])

  const iniciarQuest = (modulo: ModuloTreino) => {
    const initialStats: Record<string, any> = { totalAcertos: 0, totalErros: 0 }
    modulo.questoes.forEach(q => {
      if (!initialStats[q.materia]) {
        initialStats[q.materia] = { acertos: 0, total: 0 }
      }
    })

    setModuloAtivo(modulo)
    setIndiceQuestao(0)
    setAlternativaSelecionada(null)
    setRespondido(false)
    setXpGanhoNaSessao(0)
    setStats(initialStats)
    setTelaAtiva("QUEST")
  }

  const validarResposta = () => {
    if (alternativaSelecionada === null || !moduloAtivo) return
    
    const questaoAtual = moduloAtivo.questoes[indiceQuestao]
    const acertou = alternativaSelecionada === questaoAtual.respostaCorreta
    
    setStats(prev => {
      const novoMateria = { ...prev[questaoAtual.materia] }
      novoMateria.total += 1
      if (acertou) novoMateria.acertos += 1
      
      return {
        ...prev,
        [questaoAtual.materia]: novoMateria,
        totalAcertos: acertou ? prev.totalAcertos + 1 : prev.totalAcertos,
        totalErros: acertou ? prev.totalErros : prev.totalErros + 1
      }
    })

    if (acertou) {
      setXpGanhoNaSessao(prev => prev + 50)
      setXpTotal(prev => prev + 50) 
    }

    setRespondido(true)
  }

  const proximaQuestao = async () => {
    if (!moduloAtivo) return
    
    if (indiceQuestao < moduloAtivo.questoes.length - 1) {
      setIndiceQuestao(prev => prev + 1)
      setAlternativaSelecionada(null)
      setRespondido(false)
    } else {
      setTelaAtiva("RESULTADO")
      if (userId) {
        await supabase.from("quest_history").insert([{
          user_id: userId,
          modulo_id: moduloAtivo.id,
          acertos: stats.totalAcertos,
          erros: stats.totalErros,
          xp_ganho: xpGanhoNaSessao
        }])
      }
    }
  }

  const voltarHome = () => {
    setModuloAtivo(null)
    setTelaAtiva("HOME")
  }

  const calcularDiagnostico = (acertos: number, total: number) => {
    if (total === 0) return { label: "Sem dados", cor: "text-zinc-500", bg: "bg-zinc-900", icon: "⚪" }
    const percentual = (acertos / total) * 100
    if (percentual >= 70) return { label: "Domina", cor: "text-emerald-400", bg: "bg-emerald-500/10", icon: "🟢" }
    if (percentual >= 40) return { label: "Precisa reforçar", cor: "text-amber-400", bg: "bg-amber-500/10", icon: "🟡" }
    return { label: "Fraco", cor: "text-red-400", bg: "bg-red-500/10", icon: "🔴" }
  }

  return (
    <AppShell title="quest-biblioteca.exe" description="SISTEMA DE TREINAMENTO :: Concurso Público">
      <div className="space-y-6 max-w-5xl mx-auto pb-12 font-mono">

        {/* ================= TELA 1: HOME ================= */}
        {telaAtiva === "HOME" && (
          <div className="space-y-6">
            <Card className="border-cyan-500/30 bg-zinc-950/90 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-600/10 blur-3xl pointer-events-none" />
              <CardContent className="p-8 space-y-8 relative z-10 text-center">
                <div className="space-y-2">
                  <span className="text-xs text-cyan-400 font-bold tracking-widest uppercase">Target Lock-On</span>
                  <h1 className="text-3xl font-black text-white uppercase tracking-tight">Concurso Santo Ângelo/RS</h1>
                  <p className="text-sm text-zinc-400 uppercase tracking-widest">Selecione sua Trilha de Combate</p>
                </div>

                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto border-b border-white/10 pb-8">
                  <div className="bg-black/60 border border-white/10 rounded-xl p-4">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">Nível Atual</span>
                    <div className="text-2xl font-black text-white">LVL {nivelAtual}</div>
                  </div>
                  <div className="bg-black/60 border border-white/10 rounded-xl p-4">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">XP Total (Cloud)</span>
                    <div className="text-2xl font-black text-cyan-400">{xpTotal}</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                  {modulosTreino.map((modulo) => (
                    <div key={modulo.id} className="bg-zinc-900 border border-white/10 rounded-2xl p-5 hover:border-white/30 transition-all flex flex-col justify-between">
                      <div className="space-y-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-black/50 border border-white/5 flex items-center justify-center">
                          <modulo.icone className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-base text-white leading-tight">{modulo.titulo}</h3>
                          <p className="text-xs text-zinc-400 mt-1">{modulo.descricao}</p>
                        </div>
                        <span className="inline-block text-[10px] font-bold bg-black/60 text-zinc-400 px-2 py-1 rounded">
                          {modulo.questoes.length} Questões
                        </span>
                      </div>
                      <Button 
                        onClick={() => iniciarQuest(modulo)}
                        className={`w-full text-white font-bold h-10 text-xs uppercase tracking-widest transition-all ${modulo.corBotao}`}
                      >
                        INICIAR
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ================= TELA 2: QUEST ================= */}
        {telaAtiva === "QUEST" && moduloAtivo && (
          <div className="space-y-6 max-w-3xl mx-auto">
            
            <div className="flex items-center justify-between bg-black/60 border border-white/10 rounded-xl p-4 text-xs font-bold uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <span className="text-zinc-400">Progresso:</span>
                <span className="text-white">{indiceQuestao + 1} / {moduloAtivo.questoes.length}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-emerald-400">Acertos: {stats.totalAcertos}</span>
                <span className="text-red-400">Erros: {stats.totalErros}</span>
              </div>
            </div>

            <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
              <CardContent className="p-6 space-y-6">
                
                <div className="space-y-3">
                  <span className="inline-block bg-zinc-900 text-cyan-400 text-[10px] font-black px-2.5 py-1 rounded border border-white/5 uppercase tracking-widest">
                    {moduloAtivo.questoes[indiceQuestao].materia}
                  </span>
                  <p className="text-base md:text-lg leading-relaxed text-zinc-200 font-sans">
                    {moduloAtivo.questoes[indiceQuestao].enunciado}
                  </p>
                </div>

                <div className="space-y-3">
                  {moduloAtivo.questoes[indiceQuestao].alternativas.map((alt, idx) => {
                    let btnStyle = "border-white/10 bg-black/40 text-zinc-300 hover:border-cyan-500/50 hover:bg-zinc-900"
                    
                    if (respondido) {
                      if (idx === moduloAtivo.questoes[indiceQuestao].respostaCorreta) {
                        btnStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-400" 
                      } else if (idx === alternativaSelecionada) {
                        btnStyle = "border-red-500 bg-red-500/10 text-red-400 opacity-50" 
                      } else {
                        btnStyle = "border-white/5 bg-black/20 text-zinc-600 opacity-30" 
                      }
                    } else if (idx === alternativaSelecionada) {
                      btnStyle = "border-cyan-500 bg-cyan-950/30 text-cyan-400 shadow-[0_0_15px_rgba(8,145,178,0.2)]" 
                    }

                    return (
                      <button
                        key={idx}
                        disabled={respondido}
                        onClick={() => setAlternativaSelecionada(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all text-sm font-sans ${btnStyle}`}
                      >
                        <span className="font-mono font-bold mr-3 opacity-50">{String.fromCharCode(65 + idx)}.</span>
                        {alt}
                      </button>
                    )
                  })}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                  {!respondido ? (
                    <Button 
                      disabled={alternativaSelecionada === null}
                      onClick={validarResposta}
                      className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold h-12 uppercase"
                    >
                      RESPONDER
                    </Button>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 font-bold w-full md:w-auto justify-center">
                        {alternativaSelecionada === moduloAtivo.questoes[indiceQuestao].respostaCorreta ? (
                          <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-lg border border-emerald-500/20">
                            <Check className="w-5 h-5" /> ACERTOU (+50 XP)
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-red-400 bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                            <X className="w-5 h-5" /> ERROU
                          </div>
                        )}
                      </div>
                      <Button 
                        onClick={proximaQuestao}
                        className="w-full md:w-auto bg-white hover:bg-zinc-200 text-black font-bold h-12 uppercase px-6"
                      >
                        PRÓXIMA <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </>
                  )}
                </div>

              </CardContent>
            </Card>
          </div>
        )}

        {/* ================= TELA 3: RESULTADO ================= */}
        {telaAtiva === "RESULTADO" && moduloAtivo && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <Card className="border-cyan-500/30 bg-zinc-950/90 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />
              <CardContent className="p-8 relative z-10">
                <div className="text-center space-y-2 mb-8 border-b border-white/10 pb-8">
                  <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                  <h1 className="text-3xl font-black text-white uppercase">Sessão Salva!</h1>
                  <p className="text-cyan-400 font-bold uppercase tracking-widest text-sm">+{xpGanhoNaSessao} XP Adquirido</p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center mb-8">
                  <div className="bg-black/50 border border-white/5 rounded-xl p-4">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block">Pontuação</span>
                    <span className="text-2xl font-black text-white">{Math.round((stats.totalAcertos / moduloAtivo.questoes.length) * 100)}%</span>
                  </div>
                  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
                    <span className="text-[10px] text-emerald-500 uppercase font-bold block">Certas</span>
                    <span className="text-2xl font-black text-emerald-400">{stats.totalAcertos}</span>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                    <span className="text-[10px] text-red-500 uppercase font-bold block">Erradas</span>
                    <span className="text-2xl font-black text-red-400">{stats.totalErros}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Diagnóstico da Missão
                  </h3>
                  <div className="space-y-2">
                    {Object.keys(stats).filter(k => k !== "totalAcertos" && k !== "totalErros").map((chave) => {
                      const materiaInfo = stats[chave]
                      const diag = calcularDiagnostico(materiaInfo.acertos, materiaInfo.total)
                      
                      return (
                        <div key={chave} className="flex flex-col sm:flex-row sm:items-center justify-between bg-black/40 border border-white/5 p-3 rounded-lg text-xs gap-2 sm:gap-0">
                          <span className="font-bold text-zinc-300 w-full sm:w-1/3">{chave}</span>
                          <div className="w-full sm:w-1/3 text-left sm:text-center text-zinc-500">
                            {materiaInfo.acertos} / {materiaInfo.total} Acertos
                          </div>
                          <div className={`w-full sm:w-1/3 text-left sm:text-right flex items-center sm:justify-end gap-2 font-bold ${diag.cor}`}>
                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${diag.bg}`}>
                              {diag.label}
                            </span>
                            {diag.icon}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="pt-8 grid sm:grid-cols-2 gap-4">
                  <Button 
                    variant="outline"
                    onClick={voltarHome}
                    className="w-full border-white/10 bg-black/40 hover:bg-zinc-900 text-zinc-400 h-14 uppercase"
                  >
                    VOLTAR PARA SELEÇÃO
                  </Button>
                  <Button 
                    onClick={() => iniciarQuest(moduloAtivo)}
                    className={`w-full text-white font-bold h-14 uppercase ${moduloAtivo.corBotao}`}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    REPETIR {moduloAtivo.titulo}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

      </div>
    </AppShell>
  )
}