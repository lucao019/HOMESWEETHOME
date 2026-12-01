"use client"

import { useState, useEffect } from "react"
import { Calculator, Calendar, Save, Trash2, Flame, Apple } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"

interface RegistroDiario {
  id?: string
  data_registro: string
  peso: number
  calorias_alvo: number
  proteinas: number
  carboidratos: number
  gorduras: number
}

export default function CalculadoraDietPage() {
  const dataHoje = new Date().toISOString().split("T")[0]

  const [dataSelecionada, setDataSelecionada] = useState(dataHoje)
  const [userId, setUserId] = useState<string | null>(null)
  
  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [idade, setIdade] = useState("")
  const [genero, setGenero] = useState<"masculino" | "feminino">("masculino")
  const [nivelAtividade, setNivelAtividade] = useState("1.2")
  const [objetivo, setObjetivo] = useState("manter")

  const [calorias, setCalorias] = useState(0)
  const [proteinas, setProteinas] = useState(0)
  const [carboidratos, setCarboidratos] = useState(0)
  const [gorduras, setGorduras] = useState(0)

  const [historicoDietas, setHistoricoDietas] = useState<RegistroDiario[]>([])
  const [statusMsg, setStatusMsg] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    async function initAuthAndHistory() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
      }

      try {
        const { data, error } = await supabase
          .from("dieta_registros")
          .select("*")
          .order("data_registro", { ascending: false })

        if (error) {
          console.error("Erro ao carregar histórico:", error.message)
          return
        }

        if (data) {
          setHistoricoDietas(data)
          const registroHoje = data.find(item => item.data_registro === dataSelecionada)
          if (registroHoje) {
            setPeso(String(registroHoje.peso))
            setCalorias(registroHoje.calorias_alvo)
            setProteinas(registroHoje.proteinas)
            setCarboidratos(registroHoje.carboidratos)
            setGorduras(registroHoje.gorduras)
          }
        }
      } catch (err) {
        console.error("Erro de conexão ao carregar histórico:", err)
      }
    }
    initAuthAndHistory()
  }, [dataSelecionada])

  const calcularMacrosAutomatico = () => {
    const p = Number(peso)
    const a = Number(altura)
    const i = Number(idade)

    if (!p || !a || !i) {
      alert("Preencha Peso, Altura e Idade para calcular!")
      return
    }

    let tmb = 10 * p + 6.25 * a - 5 * i
    if (genero === "masculino") {
      tmb += 5
    } else {
      tmb -= 161
    }

    const tdee = tmb * Number(nivelAtividade)

    let caloriasFinais = Math.round(tdee)
    if (objetivo === "bulking") caloriasFinais += 400
    if (objetivo === "cutting") caloriasFinais -= 500

    setCalorias(caloriasFinais)
    setProteinas(Math.round(p * 2.0))
    setGorduras(Math.round(p * 0.8))
    
    const kcalProteinaGordura = (Math.round(p * 2.0) * 4) + (Math.round(p * 0.8) * 9)
    const kcalCarbo = Math.max(0, caloriasFinais - kcalProteinaGordura)
    setCarboidratos(Math.round(kcalCarbo / 4))

    setStatusMsg("Cálculo realizado com sucesso!")
    setTimeout(() => setStatusMsg(""), 3000)
  }

  const salvarRegistroDiario = async () => {
    if (!peso || !calorias) {
      alert("Calcule os macros antes de salvar!")
      return
    }

    if (!userId) {
      alert("Usuário não autenticado no momento.")
      return
    }

    setIsSaving(true)
    setStatusMsg("Salvando na nuvem...")

    const payload = {
      user_id: userId,
      data_registro: dataSelecionada,
      peso: Number(peso),
      calorias_alvo: Number(calorias),
      proteinas: Number(proteinas),
      carboidratos: Number(carboidratos),
      gorduras: Number(gorduras)
    }

    try {
      const { error } = await supabase
        .from("dieta_registros")
        .upsert([payload], { onConflict: "user_id,data_registro" })

      if (error) {
        console.error("Erro Supabase:", error)
        setStatusMsg("Erro ao salvar: " + error.message)
      } else {
        setStatusMsg(`Salvo com sucesso para o dia ${dataSelecionada}!`)
        setTimeout(() => setStatusMsg(""), 4000)
        
        const { data } = await supabase.from("dieta_registros").select("*").order("data_registro", { ascending: false })
        if (data) setHistoricoDietas(data)
      }
    } catch (err: any) {
      console.error("Erro de conexão:", err)
      setStatusMsg("Erro de conexão com o Supabase.")
    } finally {
      setIsSaving(false)
    }
  }

  const excluirRegistro = async (id: string) => {
    const { error } = await supabase.from("dieta_registros").delete().eq("id", id)
    if (!error) {
      setHistoricoDietas(historicoDietas.filter(item => item.id !== id))
    }
  }

  return (
    <AppShell title="calculadora.py" description="MONSTRO NUTRITION ENGINE :: Cálculo Automático de Macros">
      <div className="space-y-6 max-w-5xl mx-auto pb-12 font-mono relative">

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-2xl">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 text-xs text-red-400 font-bold mb-2">
                <Apple className="h-4 w-4" />
                <span>NUTRITION_TIMELINE :: AUTOMATIC_CALCULATOR</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-white">Calculadora & Distribuição de Macros</h1>
              <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-3xl">
                Insira suas medidas corporais para o sistema calcular suas calorias e macros automaticamente.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-black/60 border border-white/10 p-2 rounded-xl">
              <Calendar className="h-4 w-4 text-red-400" />
              <input 
                type="date"
                value={dataSelecionada}
                onChange={(e) => setDataSelecionada(e.target.value)}
                className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {statusMsg && (
          <div className="bg-red-950/40 border border-red-500/30 text-red-400 text-xs p-3 rounded-xl text-center font-bold">
            {statusMsg}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          
          <div className="lg:col-span-6 space-y-6">
            <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-red-500" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">Dados Antropométricos</h2>
                  </div>
                  <span className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded">{dataSelecionada}</span>
                </div>

                <div className="grid gap-3 text-xs">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Peso (kg)</label>
                      <input 
                        type="number" 
                        value={peso}
                        onChange={(e) => setPeso(e.target.value)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-red-500 text-center"
                        placeholder="75"
                      />
                    </div>
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Altura (cm)</label>
                      <input 
                        type="number" 
                        value={altura}
                        onChange={(e) => setAltura(e.target.value)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-red-500 text-center"
                        placeholder="175"
                      />
                    </div>
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Idade</label>
                      <input 
                        type="number" 
                        value={idade}
                        onChange={(e) => setIdade(e.target.value)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-red-500 text-center"
                        placeholder="25"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Gênero</label>
                      <select 
                        value={genero} 
                        onChange={(e) => setGenero(e.target.value as any)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-red-500"
                      >
                        <option value="masculino">Masculino</option>
                        <option value="feminino">Feminino</option>
                      </select>
                    </div>
                    <div className="grid gap-1">
                      <label className="text-zinc-400">Objetivo</label>
                      <select 
                        value={objetivo} 
                        onChange={(e) => setObjetivo(e.target.value)}
                        className="w-full border border-white/10 bg-black/40 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-red-500"
                      >
                        <option value="manter">Manter Peso</option>
                        <option value="cutting">Perder Peso (Cutting)</option>
                        <option value="bulking">Ganhar Massa (Bulking)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-1 pt-1">
                    <label className="text-zinc-400">Nível de Atividade Física</label>
                    <select 
                      value={nivelAtividade} 
                      onChange={(e) => setNivelAtividade(e.target.value)}
                      className="w-full border border-white/10 bg-black/40 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-red-500"
                    >
                      <option value="1.2">Sedentário (pouco ou nenhum exercício)</option>
                      <option value="1.375">Levemente ativo (exercício leve 1-3 dias/sem)</option>
                      <option value="1.55">Moderadamente ativo (exercício moderado 3-5 dias/sem)</option>
                      <option value="1.725">Muito ativo (exercício pesado 6-7 dias/sem)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3 flex gap-2">
                  <Button 
                    onClick={calcularMacrosAutomatico}
                    className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-bold h-12 text-xs"
                  >
                    CALCULAR AUTOMATICAMENTE
                  </Button>
                </div>

                <div className="bg-black/60 border border-red-500/30 p-4 rounded-xl space-y-3 mt-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-xs text-zinc-400 uppercase font-bold">Calorias Alvo</span>
                    <span className="text-lg font-black text-red-400">{calorias} kcal</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-zinc-900/60 p-2 rounded-lg border border-white/5">
                      <span className="text-[10px] text-zinc-500 block">Proteína</span>
                      <span className="font-bold text-white">{proteinas}g</span>
                    </div>
                    <div className="bg-zinc-900/60 p-2 rounded-lg border border-white/5">
                      <span className="text-[10px] text-zinc-500 block">Carboidrato</span>
                      <span className="font-bold text-white">{carboidratos}g</span>
                    </div>
                    <div className="bg-zinc-900/60 p-2 rounded-lg border border-white/5">
                      <span className="text-[10px] text-zinc-500 block">Gordura</span>
                      <span className="font-bold text-white">{gorduras}g</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Button 
                    disabled={isSaving}
                    onClick={salvarRegistroDiario}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12 text-xs flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    {isSaving ? "SALVANDO..." : `SALVAR DIETA DO DIA (${dataSelecionada})`}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Flame className="h-5 w-5 text-red-500" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">Histórico de Dieta (Timeline)</h2>
                  </div>
                  <span className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded">Cloud</span>
                </div>

                <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
                  {historicoDietas.length === 0 ? (
                    <div className="p-8 border border-dashed border-white/10 rounded-xl text-center text-zinc-600 text-xs">
                      Nenhum registro salvo no banco ainda.
                    </div>
                  ) : (
                    historicoDietas.map((item) => (
                      <div 
                        key={item.id} 
                        onClick={() => setDataSelecionada(item.data_registro)}
                        className={`bg-black/50 border rounded-xl p-3.5 transition-all flex items-center justify-between cursor-pointer ${
                          dataSelecionada === item.data_registro ? "border-red-500 bg-red-950/20" : "border-white/10 hover:border-white/30"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-red-400 font-bold">{item.data_registro}</span>
                            {dataSelecionada === item.data_registro && <span className="text-[9px] bg-red-500/20 text-red-300 px-1.5 rounded">Ativo</span>}
                          </div>
                          <h4 className="text-xs font-bold text-white mt-1">Peso: {item.peso} kg</h4>
                          <span className="text-[10px] text-zinc-500">
                            P: {item.proteinas}g | C: {item.carboidratos}g | G: {item.gorduras}g
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="bg-zinc-900 border border-white/5 px-3 py-1.5 rounded-lg text-right">
                            <span className="text-xs font-black text-red-400 block">{item.calorias_alvo} kcal</span>
                          </div>
                          <button 
                            onClick={(e) => { e.stopPropagation(); if(item.id) excluirRegistro(item.id); }}
                            className="text-zinc-600 hover:text-red-400 transition-colors p-1"
                            title="Excluir registro"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>

      </div>
    </AppShell>
  )
}