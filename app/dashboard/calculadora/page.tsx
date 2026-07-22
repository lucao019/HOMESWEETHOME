"use client"

import { useState, useEffect, useMemo } from "react"
import { AppShell } from "@/components/app-shell"
import { 
  Calculator, Activity, Apple, Dumbbell, User, 
  Terminal, Flame, Lightbulb, CheckCircle2, 
  Droplets, Clock, Utensils, ShieldAlert, TrendingUp, Scale, Zap, Sliders, FileText, Printer, Users, Calendar
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface Checkin {
  data: string
  peso: number
  bf: number | null
}

interface AtletaCoach {
  id: string
  nome: string
  peso: number
  objetivo: string
  status: string
}

export default function CalculadoraPage() {
  const [abaAtiva, setAbaAtiva] = useState<"calculadora" | "historico" | "ciclagem" | "coach">("calculadora")

  const [formData, setFormData] = useState({
    nome: "",
    idade: "",
    peso: "",
    altura: "",
    sexo: "masculino",
    cintura: "",
    pescoco: "",
    objetivo: "emagrecimento",
    experiencia: "intermediario",
    frequencia: "4x",
    sono: "bom",
    statusHormonal: "natural",
    cardio: "moderado",
    passos: "",
    perfilRefeicoes: "tradicional",
    qtdRefeicoesCustom: "4",
    fonteProteinaPref: "frango",
    fonteCarboPref: "arroz",
  })

  const [historico, setHistorico] = useState<Checkin[]>([])

  useEffect(() => {
    const salvo = localStorage.getItem("monstro_historico_atleta")
    if (salvo) {
      try {
        setHistorico(JSON.parse(salvo))
      } catch (e) {
        console.error("Erro ao carregar histórico", e)
      }
    }
  }, [])

  const registrarCheckinHoje = () => {
    const pesoAtualNum = parseFloat(formData.peso)
    if (!pesoAtualNum || isNaN(pesoAtualNum)) {
      alert("Por favor, preencha o seu Peso Atual no painel básico antes de registrar o check-in.")
      setAbaAtiva("calculadora")
      return
    }

    const novoCheckin: Checkin = {
      data: new Date().toLocaleDateString("pt-BR"),
      peso: pesoAtualNum,
      bf: plano?.temComposta ? plano.bf : null
    }
    
    const atualizado = [novoCheckin, ...historico]
    setHistorico(atualizado)
    localStorage.setItem("monstro_historico_atleta", JSON.stringify(atualizado))
    alert("Check-in do seu documento/perfil salvo com sucesso!")
  }

  const [atletasCoach, setAtletasCoach] = useState<AtletaCoach[]>([])
  const [nomeNovoAluno, setNomeNovoAluno] = useState("")

  const adicionarAlunoCoach = () => {
    if (!nomeNovoAluno.trim()) return
    const novo: AtletaCoach = {
      id: Date.now().toString(),
      nome: nomeNovoAluno,
      peso: parseFloat(formData.peso) || 75,
      objetivo: formData.objetivo,
      status: "Cadastrado"
    }
    setAtletasCoach([...atletasCoach, novo])
    setNomeNovoAluno("")
  }

  const [pesoSimulado, setPesoSimulado] = useState<number>(75)

  useEffect(() => {
    const p = parseFloat(formData.peso)
    if (!isNaN(p)) setPesoSimulado(p)
  }, [formData.peso])

  const plano = useMemo(() => {
    const peso = parseFloat(formData.peso)
    const altura = parseFloat(formData.altura)
    const idade = parseInt(formData.idade)
    const cintura = parseFloat(formData.cintura)
    const pescoco = parseFloat(formData.pescoco)
    const passosNum = parseInt(formData.passos)

    if (!peso || !altura || !idade) return null

    let tmb = 0
    if (formData.sexo === "masculino") {
      tmb = 88.362 + (13.397 * peso) + (4.799 * altura) - (5.677 * idade)
    } else {
      tmb = 447.593 + (9.247 * peso) + (3.098 * altura) - (4.330 * idade)
    }

    let fatorCardio = 1.2
    if (formData.cardio === "leve") fatorCardio = 1.375
    else if (formData.cardio === "moderado") fatorCardio = 1.55
    else if (formData.cardio === "intenso") fatorCardio = 1.725

    let tdee = Math.round(tmb * fatorCardio)

    let passosClassificacao: string | null = null
    if (!isNaN(passosNum)) {
      if (passosNum < 5000) {
        tdee -= 150
        passosClassificacao = "Baixo gasto"
      } else if (passosNum < 8000) {
        passosClassificacao = "Moderado"
      } else if (passosNum < 12000) {
        tdee += 150
        passosClassificacao = "Ideal"
      } else {
        tdee += 300
        passosClassificacao = "Alto gasto"
      }
    }

    let temComposta = false
    let bf = 0
    let massaMagra = 0
    let massaGorda = 0
    let pesoAlvo = 0
    let ffmi = 0

    if (!isNaN(cintura) && !isNaN(pescoco) && cintura > 0 && pescoco > 0) {
      temComposta = true
      if (formData.sexo === "masculino") {
        const diff = cintura - pescoco
        if (diff > 0) bf = 86.010 * Math.log10(diff) - 70.041 * Math.log10(altura) + 36.76
      } else {
        const diff = cintura + 10 - pescoco
        if (diff > 0) bf = 163.205 * Math.log10(diff) - 97.684 * Math.log10(altura) - 78.387
      }
      bf = Math.max(5, Math.min(60, Math.round(bf * 10) / 10))
      massaGorda = Math.round((peso * bf) / 100 * 10) / 10
      massaMagra = Math.round((peso - massaGorda) * 10) / 10
      pesoAlvo = formData.objetivo === "emagrecimento" || formData.objetivo === "definicao"
        ? Math.round((massaMagra / 0.88) * 10) / 10
        : Math.round((peso + 4) * 10) / 10

      const alturaM = altura / 100
      ffmi = Math.round((massaMagra / (alturaM * alturaM) + 6.1 * (1.8 - alturaM)) * 10) / 10
    }

    let multiplicadorProt = 2.0
    if (formData.statusHormonal === "trt") multiplicadorProt = 2.0
    else if (formData.statusHormonal === "blast") multiplicadorProt = 2.2

    let objetivoCaloriaco = tdee
    if (formData.objetivo === "emagrecimento") objetivoCaloriaco = Math.round(tdee * 0.8)
    else if (formData.objetivo === "massa" || formData.objetivo === "hipertrofia") objetivoCaloriaco = Math.round(tdee * 1.15)
    else if (formData.objetivo === "definicao") objetivoCaloriaco = Math.round(tdee * 0.85)
    else if (formData.objetivo === "recomposicao") objetivoCaloriaco = Math.round(tdee * 0.95)

    const proteina = Math.round(peso * multiplicadorProt)
    const gorduras = Math.round((objetivoCaloriaco * 0.25) / 9)
    const carboidratos = Math.max(Math.round((objetivoCaloriaco - (proteina * 4) - (gorduras * 9)) / 4), 50)

    const carboTreino = Math.round(carboidratos * 1.25)
    const carboDescanso = Math.round(carboidratos * 0.80)

    const aguaMinima = Math.round((peso * 0.035) * 10) / 10
    const aguaIdeal = Math.round((peso * 0.045) * 10) / 10

    let numRef = 4
    let horarios = ["08h", "12h", "16h", "20h"]
    if (formData.perfilRefeicoes === "jejum16") {
      numRef = 3
      horarios = ["12h", "16h", "20h"]
    } else if (formData.perfilRefeicoes === "jejum18") {
      numRef = 3
      horarios = ["13h", "16h", "19h"]
    } else if (formData.perfilRefeicoes === "guerreiro") {
      numRef = 2
      horarios = ["13h (Suporte)", "20h (Guerreiro)"]
    } else if (formData.perfilRefeicoes === "personalizado") {
      numRef = parseInt(formData.qtdRefeicoesCustom) || 4
      horarios = Array.from({ length: numRef }, (_, i) => `${String(8 + i * 3)}h`)
    }

    const baseProt = Math.floor(proteina / numRef)
    const restoProt = proteina % numRef
    const distribuicaoRefeicoes = horarios.map((h, i) => ({
      horario: h,
      gramas: baseProt + (i === 0 ? restoProt : 0)
    }))

    let protQtd = Math.round((proteina / 31) * 100)
    let protUnidade = "g de peito de frango"
    if (formData.fonteProteinaPref === "patinho") {
      protQtd = Math.round((proteina / 26) * 100)
      protUnidade = "g de patinho moído"
    } else if (formData.fonteProteinaPref === "ovos") {
      protQtd = Math.round(proteina / 6)
      protUnidade = " ovos"
    } else if (formData.fonteProteinaPref === "whey") {
      protQtd = Math.round((proteina / 24) * 10) / 10
      protUnidade = " scoops de whey"
    } else if (formData.fonteProteinaPref === "leite") {
      protQtd = Math.round((proteina / 6.5) * 200)
      protUnidade = " ml de leite integral"
    }

    let carboQtd = Math.round((carboidratos / 28) * 100)
    let carboUnidade = "g de arroz cozido"
    if (formData.fonteCarboPref === "batata") {
      carboQtd = Math.round((carboidratos / 20) * 100)
      carboUnidade = "g de batata inglesa"
    } else if (formData.fonteCarboPref === "aveia") {
      carboQtd = Math.round((carboidratos / 66) * 100)
      carboUnidade = "g de aveia em flocos"
    } else if (formData.fonteCarboPref === "macarrao") {
      carboQtd = Math.round((carboidratos / 75) * 100)
      carboUnidade = "g de macarrão cru"
    } else if (formData.fonteCarboPref === "banana") {
      carboQtd = Math.round(carboidratos / 23)
      carboUnidade = " bananas"
    }

    let deficitDiario = tdee - objetivoCaloriaco
    let deficitSemanalKcal = deficitDiario * 7
    let deficitSemanalKg = Math.round((deficitSemanalKcal / 7700) * 100) / 100
    let tempoSemanas = null
    if (formData.objetivo === "emagrecimento" && deficitSemanalKg > 0 && temComposta) {
      let metaPerdaKg = Math.max(0, Math.round((peso - pesoAlvo) * 10) / 10)
      tempoSemanas = Math.ceil(metaPerdaKg / deficitSemanalKg)
    }

    const alturaM = altura / 100
    const imc = Math.round((peso / (alturaM * alturaM)) * 10) / 10
    let classificacaoImc = "Normal"
    if (imc < 18.5) classificacaoImc = "Abaixo do peso"
    else if (imc >= 25 && imc < 30) classificacaoImc = "Sobrepeso"
    else if (imc >= 30) classificacaoImc = "Obesidade Grau I+"

    const pontosFortes: string[] = []
    const pontosFracos: string[] = []
    if (formData.sono === "bom") pontosFortes.push("✓ Sono adequado")
    else pontosFracos.push("✗ Sono prejudicado")

    if (formData.frequencia === "4x" || formData.frequencia === "5x" || formData.frequencia === "6x") {
      pontosFortes.push(`✓ Treina ${formData.frequencia}`)
    } else {
      pontosFracos.push("✗ Frequência de treino baixa")
    }

    let emPlato = false
    if (historico.length >= 2) {
      const ultimo = historico[0].peso
      const penultimo = historico[1].peso
      if (Math.abs(ultimo - penultimo) < 0.2 && formData.objetivo === "emagrecimento") {
        emPlato = true
        pontosFracos.push("⚠️ ALERTA DE PLATÔ: Peso estagnado nos últimos check-ins!")
      }
    }

    return {
      tmb: Math.round(tmb),
      tdee,
      objetivoCaloriaco,
      proteina,
      carboidratos,
      gorduras,
      carboTreino,
      carboDescanso,
      temComposta,
      bf,
      massaMagra,
      massaGorda,
      pesoAlvo,
      ffmi,
      aguaMinima,
      aguaIdeal,
      passosClassificacao,
      distribuicaoRefeicoes,
      tradutorProt: { qtd: protQtd, unidade: protUnidade },
      tradutorCarbo: { qtd: carboQtd, unidade: carboUnidade },
      tempoSemanas,
      emPlato,
      diagnostico: {
        imc,
        classificacaoImc,
        pontosFortes,
        pontosFracos,
        proximaAcao: emPlato ? "Reduzir 150 kcal dos carboidratos ou adicionar 2.000 passos diários para quebrar o platô." : "Manter rigor e progressão de carga."
      }
    }
  }, [formData, historico])

  return (
    <AppShell title="monstro_engine_v4.py" description="MONSTRO METABOLIC ENGINE v4.0 :: Ambiente de Produção Real">
      <div className="space-y-8 max-w-7xl mx-auto pb-12 font-mono">
        
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-2xl">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 text-xs text-red-400 font-bold mb-2">
                <Terminal className="h-4 w-4" />
                <span>MONSTRO_METABOLIC_ENGINE :: LIVE_ENVIRONMENT</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-white">Painel de Decisão Corporal & Nutricional</h1>
              <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-3xl">
                Preencha seus dados reais abaixo para gerar seu laudo, salvar seu primeiro check-in e testar o motor.
              </p>
            </div>
            
            <div className="flex items-center gap-2 bg-black/60 p-1.5 rounded-xl border border-white/10">
              <Button 
                onClick={() => setAbaAtiva("calculadora")}
                className={`text-xs h-8 ${abaAtiva === "calculadora" ? "bg-red-600 text-white" : "bg-transparent text-zinc-400 hover:text-white"}`}
              >
                Calculadora
              </Button>
              <Button 
                onClick={() => setAbaAtiva("historico")}
                className={`text-xs h-8 ${abaAtiva === "historico" ? "bg-red-600 text-white" : "bg-transparent text-zinc-400 hover:text-white"}`}
              >
                Linha do Tempo ({historico.length})
              </Button>
              <Button 
                onClick={() => setAbaAtiva("ciclagem")}
                className={`text-xs h-8 ${abaAtiva === "ciclagem" ? "bg-red-600 text-white" : "bg-transparent text-zinc-400 hover:text-white"}`}
              >
                Ciclagem
              </Button>
              <Button 
                onClick={() => setAbaAtiva("coach")}
                className={`text-xs h-8 ${abaAtiva === "coach" ? "bg-red-600 text-white" : "bg-transparent text-zinc-400 hover:text-white"}`}
              >
                Modo Coach
              </Button>
            </div>
          </div>
        </div>

        {abaAtiva === "calculadora" && (
          <>
            <div className="grid gap-6 lg:grid-cols-12">
              
              <Card className="lg:col-span-5 border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <User className="h-5 w-5 text-red-500" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">Insira seus Dados Reais</h2>
                  </div>

                  <div className="grid gap-3 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Idade</Label>
                        <Input
                          placeholder="Ex: 30"
                          type="number"
                          value={formData.idade}
                          onChange={(e) => setFormData({ ...formData, idade: e.target.value })}
                          className="border-white/10 bg-black/40 text-white text-xs"
                        />
                      </div>
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Sexo</Label>
                        <Select value={formData.sexo} onValueChange={(val) => setFormData({ ...formData, sexo: val })}>
                          <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="masculino">Masculino</SelectItem>
                            <SelectItem value="feminino">Feminino</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Peso Atual (kg)</Label>
                        <Input
                          placeholder="Ex: 85"
                          type="number"
                          value={formData.peso}
                          onChange={(e) => setFormData({ ...formData, peso: e.target.value })}
                          className="border-white/10 bg-black/40 text-white text-xs"
                        />
                      </div>
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Altura (cm)</Label>
                        <Input
                          placeholder="Ex: 175"
                          type="number"
                          value={formData.altura}
                          onChange={(e) => setFormData({ ...formData, altura: e.target.value })}
                          className="border-white/10 bg-black/40 text-white text-xs"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/30 p-3 space-y-2">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold">Composição (Opcional - p/ BF%)</span>
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="Cintura (cm)"
                          type="number"
                          value={formData.cintura}
                          onChange={(e) => setFormData({ ...formData, cintura: e.target.value })}
                          className="border-white/10 bg-black/40 text-white text-xs"
                        />
                        <Input
                          placeholder="Pescoço (cm)"
                          type="number"
                          value={formData.pescoco}
                          onChange={(e) => setFormData({ ...formData, pescoco: e.target.value })}
                          className="border-white/10 bg-black/40 text-white text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Objetivo</Label>
                        <Select value={formData.objetivo} onValueChange={(val) => setFormData({ ...formData, objetivo: val })}>
                          <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="emagrecimento">Emagrecimento</SelectItem>
                            <SelectItem value="recomposicao">Recomposição</SelectItem>
                            <SelectItem value="manutencao">Manutenção</SelectItem>
                            <SelectItem value="hipertrofia">Hipertrofia</SelectItem>
                            <SelectItem value="definicao">Definição</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Frequência Treino</Label>
                        <Select value={formData.frequencia} onValueChange={(val) => setFormData({ ...formData, frequencia: val })}>
                          <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="2x">2x semana</SelectItem>
                            <SelectItem value="3x">3x semana</SelectItem>
                            <SelectItem value="4x">4x semana</SelectItem>
                            <SelectItem value="5x">5x semana</SelectItem>
                            <SelectItem value="6x">6x semana</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Sono</Label>
                        <Select value={formData.sono} onValueChange={(val) => setFormData({ ...formData, sono: val })}>
                          <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="bom">Bom (7-9h)</SelectItem>
                            <SelectItem value="medio">Médio (5-7h)</SelectItem>
                            <SelectItem value="ruim">Ruim (&lt;5h)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Hormonal</Label>
                        <Select value={formData.statusHormonal} onValueChange={(val) => setFormData({ ...formData, statusHormonal: val })}>
                          <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="natural">Natural (2.0g/kg)</SelectItem>
                            <SelectItem value="trt">TRT (2.0g/kg)</SelectItem>
                            <SelectItem value="blast">Blast (2.2g/kg)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Cardio</Label>
                        <Select value={formData.cardio} onValueChange={(val) => setFormData({ ...formData, cardio: val })}>
                          <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="nenhum">Nenhum</SelectItem>
                            <SelectItem value="leve">Leve</SelectItem>
                            <SelectItem value="moderado">Moderado</SelectItem>
                            <SelectItem value="intenso">Intenso</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-1">
                        <Label className="text-zinc-400">Passos (Opcional)</Label>
                        <Input
                          placeholder="Ex: 8500"
                          type="number"
                          value={formData.passos}
                          onChange={(e) => setFormData({ ...formData, passos: e.target.value })}
                          className="border-white/10 bg-black/40 text-white text-xs"
                        />
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>

              <div className="lg:col-span-7 space-y-6">
                {plano ? (
                  <div className="space-y-6">
                    
                    {plano.temComposta && (
                      <Card className="border-red-500/30 bg-zinc-950/90 text-white shadow-2xl">
                        <CardContent className="p-6 space-y-4">
                          <div className="flex items-center justify-between border-b border-white/10 pb-3">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Composição Ativa</h2>
                            <Badge className="bg-red-500/10 text-red-400 border-red-500/30 text-xs">BF: {plano.bf}%</Badge>
                          </div>
                          <div className="grid grid-cols-4 gap-2 text-center">
                            <div className="bg-black/40 p-2.5 rounded-xl border border-white/10">
                              <span className="text-[10px] text-zinc-400">Massa Magra</span>
                              <p className="text-base font-bold text-emerald-400 mt-0.5">{plano.massaMagra}kg</p>
                            </div>
                            <div className="bg-black/40 p-2.5 rounded-xl border border-white/10">
                              <span className="text-[10px] text-zinc-400">Massa Gorda</span>
                              <p className="text-base font-bold text-amber-400 mt-0.5">{plano.massaGorda}kg</p>
                            </div>
                            <div className="bg-black/40 p-2.5 rounded-xl border border-white/10">
                              <span className="text-[10px] text-zinc-400">Peso Alvo</span>
                              <p className="text-base font-bold text-cyan-400 mt-0.5">{plano.pesoAlvo}kg</p>
                            </div>
                            <div className="bg-black/40 p-2.5 rounded-xl border border-white/10">
                              <span className="text-[10px] text-zinc-400">FFMI</span>
                              <p className="text-base font-bold text-white mt-0.5">{plano.ffmi}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    <div className="grid md:grid-cols-2 gap-4">
                      <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                        <CardContent className="p-5 space-y-3">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2">Balanço Energético</h3>
                          <div className="grid grid-cols-2 gap-2 text-center">
                            <div className="bg-black/40 p-2 rounded border border-white/5">
                              <span className="text-[10px] text-zinc-400">TMB</span>
                              <p className="text-base font-bold text-white">{plano.tmb} kcal</p>
                            </div>
                            <div className="bg-red-950/20 p-2 rounded border border-red-500/30">
                              <span className="text-[10px] text-red-300">Meta Calórica</span>
                              <p className="text-base font-bold text-red-400">{plano.objetivoCaloriaco} kcal</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                        <CardContent className="p-5 space-y-3">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2">Água & Tempo</h3>
                          <div className="grid grid-cols-2 gap-2 text-center">
                            <div className="bg-cyan-950/20 p-2 rounded border border-cyan-500/30">
                              <span className="text-[10px] text-cyan-300">Água Mín / Ideal</span>
                              <p className="text-xs font-bold text-cyan-400">{plano.aguaMinima}L / {plano.aguaIdeal}L</p>
                            </div>
                            <div className="bg-black/40 p-2 rounded border border-white/5">
                              <span className="text-[10px] text-zinc-400">Tempo até Meta</span>
                              <p className="text-xs font-bold text-white">{plano.tempoSemanas ? `${plano.tempoSemanas} semanas` : "Manutenção"}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Macronutrientes Estratégicos</h2>
                          <Button 
                            onClick={registrarCheckinHoje}
                            className="bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold h-7 px-3"
                          >
                            Salvar Primeiro Envio (Check-in)
                          </Button>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-center">
                          <div className="bg-black/40 p-3 rounded-xl border border-white/10">
                            <span className="text-xs text-zinc-400">Proteína</span>
                            <p className="text-lg font-bold text-white mt-1">{plano.proteina}g</p>
                          </div>
                          <div className="bg-black/40 p-3 rounded-xl border border-white/10">
                            <span className="text-xs text-zinc-400">Carboidrato</span>
                            <p className="text-lg font-bold text-white mt-1">{plano.carboidratos}g</p>
                          </div>
                          <div className="bg-black/40 p-3 rounded-xl border border-white/10">
                            <span className="text-xs text-zinc-400">Gordura</span>
                            <p className="text-lg font-bold text-white mt-1">{plano.gorduras}g</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                  </div>
                ) : (
                  <Card className="flex min-h-[450px] flex-col items-center justify-center border-white/10 bg-zinc-950/40 p-6 text-center">
                    <Calculator className="mb-4 h-12 w-12 text-zinc-600 animate-pulse" />
                    <h3 className="text-base font-bold text-white">Insira sua Idade, Peso e Altura para calcular</h3>
                  </Card>
                )}
              </div>

            </div>

            {plano && (
              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <h2 className="text-sm font-bold uppercase tracking-wider text-white">Distribuidor Inteligente</h2>
                      <Select value={formData.perfilRefeicoes} onValueChange={(val) => setFormData({ ...formData, perfilRefeicoes: val })}>
                        <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs w-[160px]"><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                          <SelectItem value="tradicional">Tradicional (4x)</SelectItem>
                          <SelectItem value="jejum16">Jejum 16/8</SelectItem>
                          <SelectItem value="jejum18">Jejum 18/6</SelectItem>
                          <SelectItem value="guerreiro">Guerreiro</SelectItem>
                          <SelectItem value="personalizado">Personalizado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                      {plano.distribuicaoRefeicoes.map((ref, idx) => (
                        <div key={idx} className="bg-black/40 p-3 rounded-xl border border-white/10 text-center">
                          <span className="text-[10px] text-cyan-400 font-bold">{ref.horario}</span>
                          <p className="text-base font-bold text-white mt-1">{ref.gramas}g <span className="text-[10px] text-zinc-500">prot</span></p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                  <CardContent className="p-6 space-y-4">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/10 pb-3">Tradutor de Alimentos</h2>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1 bg-black/40 p-3 rounded-xl border border-white/10">
                        <Label className="text-[11px] text-zinc-400">Proteína:</Label>
                        <Select value={formData.fonteProteinaPref} onValueChange={(val) => setFormData({ ...formData, fonteProteinaPref: val })}>
                          <SelectTrigger className="border-white/10 bg-black text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="frango">Frango</SelectItem>
                            <SelectItem value="patinho">Patinho</SelectItem>
                            <SelectItem value="ovos">Ovos</SelectItem>
                            <SelectItem value="whey">Whey</SelectItem>
                            <SelectItem value="leite">Leite</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-sm font-bold text-red-400 pt-2 text-center">{plano.tradutorProt.qtd} {plano.tradutorProt.unidade}</p>
                      </div>

                      <div className="space-y-1 bg-black/40 p-3 rounded-xl border border-white/10">
                        <Label className="text-[11px] text-zinc-400">Carboidrato:</Label>
                        <Select value={formData.fonteCarboPref} onValueChange={(val) => setFormData({ ...formData, fonteCarboPref: val })}>
                          <SelectTrigger className="border-white/10 bg-black text-white text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                            <SelectItem value="arroz">Arroz</SelectItem>
                            <SelectItem value="batata">Batata</SelectItem>
                            <SelectItem value="aveia">Aveia</SelectItem>
                            <SelectItem value="macarrao">Macarrão</SelectItem>
                            <SelectItem value="banana">Banana</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-sm font-bold text-cyan-400 pt-2 text-center">{plano.tradutorCarbo.qtd} {plano.tradutorCarbo.unidade}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </>
        )}

        {abaAtiva === "historico" && (
          <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-red-500" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">Linha do Tempo (Seus Check-ins Reais)</h2>
                </div>
                <Button 
                  onClick={registrarCheckinHoje}
                  className="bg-red-600 text-white hover:bg-red-700 text-xs font-bold h-8 px-4"
                >
                  + Salvar Check-in de Hoje
                </Button>
              </div>

              {historico.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-xs">
                  Nenhum check-in salvo ainda. Preencha seus dados na calculadora e clique em "Salvar Primeiro Envio".
                </div>
              ) : (
                <div className="grid gap-2">
                  {historico.map((item, index) => (
                    <div key={index} className="flex items-center justify-between bg-black/40 p-4 rounded-xl border border-white/5 text-xs">
                      <div className="flex items-center gap-6">
                        <span className="text-zinc-400 font-bold">{item.data}</span>
                        <span className="text-white font-black text-sm">{item.peso} kg</span>
                        {item.bf && <span className="text-red-400">BF: {item.bf}%</span>}
                      </div>
                      <span className="text-[11px] text-zinc-400">
                        {index === historico.length - 1 ? "Registro Inicial" : `Variação: ${(item.peso - historico[index + 1].peso).toFixed(1)} kg`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {abaAtiva === "ciclagem" && plano && (
          <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Flame className="h-5 w-5 text-red-500" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">Ciclagem de Carboidratos</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-black/40 p-5 rounded-xl border border-red-500/30 space-y-3">
                  <span className="text-xs font-bold text-red-400">Dias de Treino</span>
                  <div className="space-y-1 text-xs">
                    <p className="text-white">Proteína: <strong>{plano.proteina}g</strong></p>
                    <p className="text-cyan-400">Carboidratos: <strong>{plano.carboTreino}g</strong></p>
                  </div>
                </div>
                <div className="bg-black/40 p-5 rounded-xl border border-cyan-500/30 space-y-3">
                  <span className="text-xs font-bold text-cyan-400">Dias de Descanso</span>
                  <div className="space-y-1 text-xs">
                    <p className="text-white">Proteína: <strong>{plano.proteina}g</strong></p>
                    <p className="text-cyan-400">Carboidratos: <strong>{plano.carboDescanso}g</strong></p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {abaAtiva === "coach" && (
          <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-red-500" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">Modo Coach (Cadastre seus Alunos Reais)</h2>
                </div>
                <div className="flex items-center gap-2">
                  <Input 
                    placeholder="Nome do Aluno..."
                    value={nomeNovoAluno}
                    onChange={(e) => setNomeNovoAluno(e.target.value)}
                    className="h-8 text-xs border-white/10 bg-black/40 text-white w-48"
                  />
                  <Button onClick={adicionarAlunoCoach} className="bg-red-600 text-white hover:bg-red-700 text-xs font-bold h-8">
                    + Adicionar
                  </Button>
                </div>
              </div>

              {atletasCoach.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-xs">
                  Nenhum aluno cadastrado. Digite o nome acima e adicione seu primeiro aluno para gerenciar.
                </div>
              ) : (
                <div className="grid gap-3">
                  {atletasCoach.map((aluno) => (
                    <div key={aluno.id} className="flex items-center justify-between bg-black/40 p-4 rounded-xl border border-white/10 text-xs">
                      <div className="flex items-center gap-6">
                        <span className="text-white font-bold">{aluno.nome}</span>
                        <span className="text-zinc-400">{aluno.peso} kg</span>
                        <Badge variant="outline" className="border-white/20 text-zinc-300">{aluno.objetivo}</Badge>
                      </div>
                      <span className="text-emerald-400 font-bold">{aluno.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

      </div>
    </AppShell>
  )
}