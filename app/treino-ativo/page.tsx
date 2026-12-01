"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Play, Check, Trophy, Timer, Swords, ArrowRight, Trash2, Edit2, LayoutDashboard, Database, Calculator, Apple, X } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"

interface ExercicioItem {
  id: string
  nome: string
}

interface SerieItem {
  id?: string
  exercicio_nome: string
  carga?: number
  carga_kg?: number
  reps: number
  created_at?: string
}

export default function TreinoGamificadoPage() {
  const [sessionStatus, setSessionStatus] = useState<string>("Conectando...")
  const [userId, setUserId] = useState<string | null>(null)
  const [historicoTreinos, setHistoricoTreinos] = useState<SerieItem[]>([])
  
  const [fase, setFase] = useState<0 | 1 | 2>(0)
  const [nomeTreino, setNomeTreino] = useState("Treino do Dia")
  const [exerciciosLista, setExerciciosLista] = useState<ExercicioItem[]>([])
  const [novoExercicioNome, setNovoExercicioNome] = useState("")
  
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const [nomeEditado, setNomeEditado] = useState("")

  const [inimigoAtual, setInimigoAtual] = useState(0)
  const [carga, setCarga] = useState("")
  const [reps, setReps] = useState("")
  const [seriesFeitas, setSeriesFeitas] = useState<SerieItem[]>([])
  const [xpTotal, setXpTotal] = useState(0)

  const [mostrarPopupDieta, setMostrarPopupDieta] = useState(false)
  const [timerAtivo, setTimerAtivo] = useState(false)
  const [tempoRestante, setTempoRestante] = useState(60)

  const dataHoje = "2026-07-27"

  // Função para recarregar o histórico de treinos do Supabase
  async function carregarHistorico(currentUserId: string) {
    const { data: setsData, error } = await supabase
      .from("sets")
      .select("*")
      .eq("user_id", currentUserId)
      .order("created_at", { ascending: false })
      .limit(20)

    if (!error && setsData) {
      setHistoricoTreinos(setsData)
    } else if (error) {
      console.error("Erro ao carregar histórico de treinos:", error.message)
    }
  }

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
        setSessionStatus("Sessão Ativa")
        await carregarHistorico(user.id)

        // Verifica se já preencheu a dieta hoje
        const { data: dietaData } = await supabase
          .from("dieta_registros")
          .select("id")
          .eq("user_id", user.id)
          .eq("data_registro", dataHoje)
          .maybeSingle()

        if (!dietaData) {
          setMostrarPopupDieta(true)
        }
      } else {
        setSessionStatus("Nenhuma sessão ativa")
      }
    }
    loadData()
  }, [])

  useEffect(() => {
    let intervalo: NodeJS.Timeout
    if (timerAtivo && tempoRestante > 0) {
      intervalo = setInterval(() => {
        setTempoRestante(prev => prev - 1)
      }, 1000)
    } else if (tempoRestante === 0) {
      setTimerAtivo(false)
    }
    return () => clearInterval(intervalo)
  }, [timerAtivo, tempoRestante])

  const iniciarTimer = (segundos: number) => {
    setTempoRestante(segundos)
    setTimerAtivo(true)
  }

  const adicionarExercicioAoTreino = () => {
    if (!novoExercicioNome.trim()) return
    const novoItem: ExercicioItem = {
      id: crypto.randomUUID(),
      nome: novoExercicioNome.trim()
    }
    setExerciciosLista([...exerciciosLista, novoItem])
    setNovoExercicioNome("")
  }

  const excluirExercicio = (id: string) => {
    setExerciciosLista(exerciciosLista.filter(ex => ex.id !== id))
  }

  const salvarEdicaoExercicio = (id: string) => {
    if (!nomeEditado.trim()) return
    setExerciciosLista(
      exerciciosLista.map(ex => ex.id === id ? { ...ex, nome: nomeEditado.trim() } : ex)
    )
    setEditandoId(null)
    setNomeEditado("")
  }

  const iniciarSessao = () => {
    if (exerciciosLista.length === 0) {
      alert("Adicione pelo menos 1 exercício antes de iniciar o treino!")
      return
    }
    setInimigoAtual(0)
    setSeriesFeitas([])
    setXpTotal(0)
    setFase(1)
  }

  const darGolpe = async () => {
    if (!carga || !reps) return
    if (!userId) {
      alert("Erro: Usuário não autenticado.")
      return
    }

    const cargaNum = Number(carga)
    const repsNum = Number(reps)
    
    const novaSerie: SerieItem = {
      exercicio_nome: exerciciosLista[inimigoAtual].nome,
      carga_kg: cargaNum,
      reps: repsNum
    }

    setXpTotal(prev => prev + (cargaNum * repsNum))
    setSeriesFeitas([...seriesFeitas, novaSerie])
    setCarga("")
    setReps("")
    iniciarTimer(60)

    try {
      const { error } = await supabase.from("sets").insert([
        {
          user_id: userId,
          exercicio_nome: novaSerie.exercicio_nome,
          carga_kg: cargaNum,
          reps: repsNum,
          rpe: 8
        }
      ])

      if (error) {
        console.error("Erro ao salvar série no Supabase:", error.message)
      } else {
        // Atualiza o histórico na coluna direita instantaneamente
        await carregarHistorico(userId)
      }
    } catch (err) {
      console.error("Erro inesperado:", err)
    }
  }

  const proximoInimigo = () => {
    if (inimigoAtual < exerciciosLista.length - 1) {
      setInimigoAtual(prev => prev + 1)
    } else {
      setFase(2)
    }
  }

  return (
    <AppShell title="treino-ativo.tsx" description={`MONSTRO GYM ENGINE :: ${sessionStatus}`}>
      <div className="space-y-6 max-w-4xl mx-auto pb-12 font-mono relative">

        {mostrarPopupDieta && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-zinc-950 border border-red-500/40 rounded-2xl p-6 max-w-md w-full shadow-2xl relative space-y-4">
              <button 
                onClick={() => setMostrarPopupDieta(false)}
                className="absolute right-4 top-4 text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl">
                  <Apple className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <span className="text-[10px] text-red-400 uppercase font-bold tracking-widest">Recomendação do Sistema</span>
                  <h3 className="text-base font-black text-white">Já calculou suas calorias hoje?</h3>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Para maximizar seus ganhos de massa ou definição, o Monstro Gym possui uma calculadora inteligente que define suas calorias e macros diários automaticamente. Gostaria de passar nela antes de montar seu treino?
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button 
                  onClick={() => setMostrarPopupDieta(false)}
                  variant="outline"
                  className="border-white/10 bg-black/40 hover:bg-zinc-900 text-xs text-zinc-300 h-11"
                >
                  Montar Treino Direto
                </Button>
                <Link href="/dashboard/calculadora" className="w-full">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs h-11 gap-1">
                    <Calculator className="w-4 h-4" /> Ir para Dieta
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {timerAtivo && (
          <div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-6 text-center backdrop-blur-md rounded-2xl border border-cyan-500/30">
            <Timer className="w-16 h-16 text-cyan-400 animate-pulse mb-4" />
            <span className="text-xs text-zinc-400 uppercase tracking-widest font-bold">Descansando entre séries</span>
            <h2 className="text-6xl font-black text-white my-4">
              {Math.floor(tempoRestante / 60)}:{String(tempoRestante % 60).padStart(2, '0')}
            </h2>
            <div className="flex gap-3 mt-4">
              <Button 
                onClick={() => setTempoRestante(prev => prev + 30)}
                variant="outline"
                className="border-white/10 bg-zinc-900 text-xs text-white"
              >
                +30s
              </Button>
              <Button 
                onClick={() => setTimerAtivo(false)}
                className="bg-red-600 hover:bg-red-700 text-xs text-white font-bold"
              >
                PULAR DESCANSO
              </Button>
            </div>
          </div>
        )}

        {/* HEADER */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-2xl">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 text-xs text-red-400 font-bold mb-2">
                <Swords className="h-4 w-4" />
                <span>MONSTRO_ARENA :: ACTIVE_SESSION</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-white">Painel de Combate & Cargas</h1>
              <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-3xl">
                Monte sua ficha com controle total (edição e exclusão) e acompanhe seus registros anteriores.
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="bg-black/60 px-4 py-2 rounded-xl border border-white/10 text-right">
                <span className="text-[10px] text-zinc-400 uppercase block font-bold">XP Acumulado</span>
                <span className="text-sm font-black text-red-400">{xpTotal} kg</span>
              </div>
              {fase === 1 && (
                <Button 
                  onClick={() => setFase(0)} 
                  variant="outline" 
                  className="border-white/10 bg-black/40 text-xs h-10 text-zinc-400 hover:text-white"
                >
                  Voltar ao Lobby
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* FASE 0: LOBBY, MONTAGEM COM CRUD & MEMORY CARDS */}
        {fase === 0 && (
          <div className="grid gap-6 lg:grid-cols-12">
            
            {/* COLUNA ESQUERDA: MONTAR FICHA E EDITAR EXERCÍCIOS */}
            <div className="lg:col-span-6 space-y-6">
              <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <Trophy className="h-5 w-5 text-red-500" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">Montar Ficha de Hoje</h2>
                  </div>

                  <div className="grid gap-4 text-xs">
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Nome do Treino / Dia</label>
                      <input 
                        type="text" 
                        value={nomeTreino}
                        onChange={(e) => setNomeTreino(e.target.value)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-red-500"
                        placeholder="Ex: Treino A - Peito e Tríceps"
                      />
                    </div>

                    <div className="grid gap-1">
                      <label className="text-zinc-400">Adicionar Exercício</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={novoExercicioNome}
                          onChange={(e) => setNovoExercicioNome(e.target.value)}
                          onKeyDown={(e) => { if (e.key === 'Enter') adicionarExercicioAoTreino() }}
                          className="flex-1 border border-white/10 bg-black/40 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-red-500"
                          placeholder="Ex: Supino Inclinado..."
                        />
                        <Button 
                          onClick={adicionarExercicioAoTreino}
                          className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-4 h-11 text-xs"
                        >
                          Adicionar
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Lista com Opção de Editar e Excluir */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold">Exercícios na Ficha ({exerciciosLista.length})</span>
                    {exerciciosLista.length === 0 ? (
                      <div className="p-6 border border-dashed border-white/10 rounded-xl text-center text-zinc-600 text-xs">
                        Adicione exercícios acima para compor sua ficha.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-56 overflow-y-auto">
                        {exerciciosLista.map((ex, idx) => (
                          <div key={ex.id} className="flex justify-between items-center bg-black/40 border border-white/10 rounded-xl p-3 text-xs">
                            {editandoId === ex.id ? (
                              <div className="flex items-center gap-2 flex-1 mr-2">
                                <input 
                                  type="text"
                                  value={nomeEditado}
                                  onChange={(e) => setNomeEditado(e.target.value)}
                                  className="flex-1 bg-black border border-red-500 rounded px-2 py-1 text-white text-xs"
                                />
                                <Button size="sm" onClick={() => salvarEdicaoExercicio(ex.id)} className="bg-emerald-600 h-7 text-[10px]">Salvar</Button>
                                <Button size="sm" variant="ghost" onClick={() => setEditandoId(null)} className="h-7 text-[10px] text-zinc-400">Cancelar</Button>
                              </div>
                            ) : (
                              <span className="font-bold text-white">{idx + 1}. {ex.nome}</span>
                            )}

                            {editandoId !== ex.id && (
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => { setEditandoId(ex.id); setNomeEditado(ex.nome); }}
                                  className="text-zinc-500 hover:text-cyan-400 transition-colors"
                                  title="Editar nome"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button 
                                  onClick={() => excluirExercicio(ex.id)}
                                  className="text-zinc-500 hover:text-red-400 transition-colors"
                                  title="Excluir item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-2">
                    <Button 
                      onClick={iniciarSessao}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12 text-xs flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      INICIAR COMBATE (TREINAR)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* COLUNA DIREITA: MEMORY CARDS (HISTÓRICO DE TREINOS SALVOS) */}
            <div className="lg:col-span-6 space-y-6">
              <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-red-400" />
                      <h2 className="text-sm font-bold uppercase tracking-wider text-white">Memory Cards (Histórico)</h2>
                    </div>
                    <span className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded">Cloud Sync</span>
                  </div>

                  <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                    {historicoTreinos.length === 0 ? (
                      <div className="p-8 border border-dashed border-white/10 rounded-xl text-center text-zinc-600 text-xs">
                        Nenhum treino salvo no banco de dados ainda. Complete sua primeira série!
                      </div>
                    ) : (
                      historicoTreinos.map((item, index) => (
                        <div 
                          key={index} 
                          className="bg-black/50 border border-white/10 hover:border-red-500/40 rounded-xl p-3.5 transition-all flex items-center justify-between"
                        >
                          <div>
                            <span className="text-[9px] text-red-400 font-bold uppercase tracking-widest block">Registro Salvo</span>
                            <h4 className="text-xs font-bold text-white mt-0.5">{item.exercicio_nome}</h4>
                            <span className="text-[10px] text-zinc-500">
                              {item.created_at ? new Date(item.created_at).toLocaleDateString("pt-BR") : "Hoje"}
                            </span>
                          </div>
                          <div className="bg-zinc-900 border border-white/5 px-3 py-1.5 rounded-lg text-right">
                            <span className="text-xs font-black text-red-400 block">{item.carga_kg ?? item.carga} kg</span>
                            <span className="text-[10px] text-zinc-400">{item.reps} reps</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        )}

        {/* FASE 1: ARENA DE COMBATE */}
        {fase === 1 && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <Card className="border-red-500/30 bg-zinc-950/90 text-white shadow-2xl">
                <CardContent className="p-6 text-center space-y-2">
                  <span className="text-[10px] text-red-400 font-bold tracking-widest uppercase">Target Atual</span>
                  <h2 className="text-2xl font-black text-white">
                    {exerciciosLista[inimigoAtual]?.nome}
                  </h2>
                  <p className="text-xs text-zinc-500">Exercício {inimigoAtual + 1} de {exerciciosLista.length}</p>
                </CardContent>
              </Card>

              <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                <CardContent className="p-5 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2">Séries Registradas nesta Sessão</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {seriesFeitas.length === 0 ? (
                      <p className="text-center text-xs text-zinc-600 py-4">Nenhuma série registrada ainda. Mande a primeira!</p>
                    ) : (
                      seriesFeitas.map((serie, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-red-950/20 border border-red-500/20 rounded-xl p-3 text-red-400 text-xs">
                          <span className="font-bold">Série {idx + 1}</span>
                          <span>{serie.carga_kg ?? serie.carga}kg × {serie.reps} reps</span>
                          <Check className="w-4 h-4" />
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <Swords className="h-5 w-5 text-red-500" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">Registrar Execução</h2>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Carga (kg)</label>
                      <input 
                        type="number" 
                        value={carga}
                        onChange={(e) => setCarga(e.target.value)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-4 text-center text-xl font-black text-white focus:outline-none focus:border-red-500"
                        placeholder="0"
                      />
                    </div>
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Repetições</label>
                      <input 
                        type="number" 
                        value={reps}
                        onChange={(e) => setReps(e.target.value)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-4 text-center text-xl font-black text-white focus:outline-none focus:border-red-500"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 pt-2">
                    <Button 
                      onClick={darGolpe}
                      className="col-span-3 bg-red-600 hover:bg-red-700 text-white font-bold h-14 text-xs"
                    >
                      <Swords className="w-4 h-4 mr-2" />
                      ANOTAR SÉRIE
                    </Button>
                    <Button 
                      onClick={() => iniciarTimer(60)}
                      variant="outline"
                      className="col-span-1 border-white/10 bg-black/40 hover:bg-zinc-900 text-red-400 h-14"
                      title="Disparar Timer"
                    >
                      <Timer className="w-5 h-5" />
                    </Button>
                  </div>

                  <Button 
                    onClick={proximoInimigo}
                    variant="outline"
                    className="w-full border-white/10 bg-black/40 hover:bg-zinc-900 text-zinc-300 font-bold h-12 text-xs"
                  >
                    {inimigoAtual < exerciciosLista.length - 1 ? "PRÓXIMO EXERCÍCIO" : "FINALIZAR TREINO"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* FASE 2: VITÓRIA */}
        {fase === 2 && (
          <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl max-w-md mx-auto">
            <CardContent className="p-8 text-center space-y-4">
              <Trophy className="w-16 h-16 text-yellow-500 mx-auto animate-bounce" />
              <div>
                <h2 className="text-xl font-black text-white">TREINO CONCLUÍDO!</h2>
                <p className="text-xs text-zinc-400 mt-1">Volume Total Acumulado: <span className="text-red-400 font-bold">{xpTotal} kg</span></p>
                <p className="text-[10px] text-zinc-500 mt-0.5">Sessão salva com sucesso nos Memory Cards.</p>
              </div>
              <div className="pt-4 flex flex-col gap-2">
                <Button 
                  onClick={() => setFase(0)} 
                  className="bg-red-600 hover:bg-red-700 text-white font-bold h-11 text-xs"
                >
                  MONTAR NOVO TREINO
                </Button>
                <Link href="/dashboard">
                  <Button variant="outline" className="w-full border-white/10 bg-black/40 text-xs text-zinc-300 h-11 flex items-center justify-center gap-2">
                    <LayoutDashboard className="w-4 h-4" />
                    VOLTAR AO DASHBOARD
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

      </div>
    </AppShell>
  )
}