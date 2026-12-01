"use client"

import { useState, useEffect } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, Activity, Dumbbell, Filter } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { supabase } from "@/lib/supabase"

interface SerieRecord {
  exercicio_nome: string
  carga_kg: number
  created_at: string
}

export default function EvolucaoForcaPage() {
  const [loading, setLoading] = useState(true)
  const [registrosBrutos, setRegistrosBrutos] = useState<SerieRecord[]>([])
  
  // Controles do Gráfico
  const [listaExercicios, setListaExercicios] = useState<string[]>([])
  const [exercicioSelecionado, setExercicioSelecionado] = useState<string>("")
  const [dadosGrafico, setDadosGrafico] = useState<any[]>([])

  // 1. Carrega todos os registros de treino do usuário
  useEffect(() => {
    async function carregarDados() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from("sets")
        .select("exercicio_nome, carga_kg, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true }) // Mais antigo para o mais novo

      if (!error && data) {
        setRegistrosBrutos(data)
        
        // Extrai o nome de todos os exercícios únicos para o Select
        const nomesUnicos = Array.from(new Set(data.map(item => item.exercicio_nome)))
        setListaExercicios(nomesUnicos)

        // Define um exercício padrão inicial (ex: o primeiro da lista)
        if (nomesUnicos.length > 0) {
          setExercicioSelecionado(nomesUnicos[0])
        }
      }
      setLoading(false)
    }
    carregarDados()
  }, [])

  // 2. Processa e filtra os dados sempre que o exercício selecionado muda
  useEffect(() => {
    if (!exercicioSelecionado || registrosBrutos.length === 0) return

    // Filtra apenas o exercício alvo
    const filtrados = registrosBrutos.filter(
      reg => reg.exercicio_nome === exercicioSelecionado
    )

    // Agrupa por dia, guardando a Carga Máxima (PR) do dia
    const agrupadoPorData: Record<string, number> = {}

    filtrados.forEach(reg => {
      // Formata a data de 2026-07-27T13:58:38 para "27/07"
      const dataFormatada = new Date(reg.created_at).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit"
      })

      if (!agrupadoPorData[dataFormatada]) {
        agrupadoPorData[dataFormatada] = reg.carga_kg
      } else {
        // Se já tem registro nesse dia, verifica se a carga atual é maior
        if (reg.carga_kg > agrupadoPorData[dataFormatada]) {
          agrupadoPorData[dataFormatada] = reg.carga_kg
        }
      }
    })

    // Converte o objeto agrupado em um Array exigido pelo Recharts
    const chartData = Object.keys(agrupadoPorData).map(dataKey => ({
      data: dataKey,
      carga: agrupadoPorData[dataKey]
    }))

    setDadosGrafico(chartData)
  }, [exercicioSelecionado, registrosBrutos])

  return (
    <AppShell title="evolucao.tsx" description="MONSTRO GYM ENGINE :: Análise de Força">
      <div className="space-y-6 max-w-5xl mx-auto pb-12 font-mono">

        {/* HEADER */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-2xl">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-red-400 font-bold mb-2">
                <TrendingUp className="h-4 w-4" />
                <span>PERFORMANCE_TRACKER :: LINE_CHART</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-white">Curva de Força (PR)</h1>
              <p className="text-xs md:text-sm text-zinc-400 mt-1">
                Acompanhe a evolução da sua carga máxima levantada em cada exercício.
              </p>
            </div>
            
            {/* SELETOR DE EXERCÍCIO */}
            <div className="bg-black/60 border border-white/10 p-3 rounded-xl flex items-center gap-3">
              <Filter className="h-4 w-4 text-zinc-500" />
              <select 
                value={exercicioSelecionado}
                onChange={(e) => setExercicioSelecionado(e.target.value)}
                className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer w-48"
              >
                {listaExercicios.length === 0 && <option>Nenhum dado encontrado</option>}
                {listaExercicios.map(ex => (
                  <option key={ex} value={ex} className="bg-zinc-900">{ex}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* ÁREA DO GRÁFICO */}
        <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-6">
              <Activity className="h-5 w-5 text-red-500" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                Progresso: <span className="text-red-400">{exercicioSelecionado || "Aguardando..."}</span>
              </h2>
            </div>

            {loading ? (
              <div className="h-72 flex items-center justify-center text-zinc-500 text-xs animate-pulse">
                Processando logs de treinamento...
              </div>
            ) : dadosGrafico.length < 2 ? (
              <div className="h-72 flex flex-col items-center justify-center text-zinc-500 border border-dashed border-white/5 rounded-xl">
                <Dumbbell className="h-8 w-8 mb-2 opacity-20" />
                <p className="text-xs">São necessários pelo menos 2 treinos deste exercício para gerar a curva de progressão.</p>
              </div>
            ) : (
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dadosGrafico} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis 
                      dataKey="data" 
                      stroke="#71717a" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      dy={10}
                    />
                    <YAxis 
                      stroke="#71717a" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(value) => `${value}kg`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#09090b', borderColor: '#3f3f46', borderRadius: '8px', fontSize: '12px' }}
                      itemStyle={{ color: '#f87171', fontWeight: 'bold' }}
                      labelStyle={{ color: '#a1a1aa', marginBottom: '4px' }}
                      formatter={(value: number) => [`${value} kg`, 'Carga Máx.']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="carga" 
                      stroke="#ef4444" 
                      strokeWidth={3}
                      dot={{ fill: '#ef4444', strokeWidth: 2, r: 4, stroke: '#09090b' }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                      animationDuration={1500}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}