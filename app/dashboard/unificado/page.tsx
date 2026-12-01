"use client"

import { useState, useEffect, useMemo } from "react"
import { AppShell } from "@/components/app-shell"
import { 
  Calculator, Activity, Dumbbell, User, 
  Terminal, Flame, Zap, Scale, Plus, Play, CheckCircle2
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
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function DashboardUnificadoPage() {
  const [abaAtiva, setAbaAtiva] = useState<"metabolismo" | "treino" | "cardio">("metabolismo")

  const [formData, setFormData] = useState({
    idade: "30",
    peso: "80",
    altura: "175",
    sexo: "masculino",
    cintura: "85",
    pescoco: "38",
    objetivo: "emagrecimento",
    cardioDiarioKcal: "300",
    volumeTreinoKg: "12000"
  })

  const planoUnificado = useMemo(() => {
    const peso = parseFloat(formData.peso)
    const altura = parseFloat(formData.altura)
    const idade = parseInt(formData.idade)
    const cintura = parseFloat(formData.cintura)
    const pescoco = parseFloat(formData.pescoco)
    const cardioKcal = parseFloat(formData.cardioDiarioKcal) || 0

    if (!peso || !altura || !idade) return null

    let tmb = formData.sexo === "masculino"
      ? 88.362 + (13.397 * peso) + (4.799 * altura) - (5.677 * idade)
      : 447.593 + (9.247 * peso) + (3.098 * altura) - (4.330 * idade)

    // TDEE Dinâmico: Base + Gasto Real de Cardio via App de Treino
    let tdeeBase = Math.round(tmb * 1.375)
    let tdeeReal = tdeeBase + cardioKcal

    let objetivoCaloriaco = tdeeReal
    if (formData.objetivo === "emagrecimento") objetivoCaloriaco = Math.round(tdeeReal * 0.8)
    else if (formData.objetivo === "hipertrofia") objetivoCaloriaco = Math.round(tdeeReal * 1.15)

    const proteina = Math.round(peso * 2.0)
    const gorduras = Math.round((objetivoCaloriaco * 0.25) / 9)
    const carboidratos = Math.max(Math.round((objetivoCaloriaco - (proteina * 4) - (gorduras * 9)) / 4), 50)

    let bf = 0
    if (cintura > 0 && pescoco > 0) {
      const diff = formData.sexo === "masculino" ? cintura - pescoco : cintura + 10 - pescoco
      if (diff > 0) {
        bf = formData.sexo === "masculino"
          ? 86.010 * Math.log10(diff) - 70.041 * Math.log10(altura) + 36.76
          : 163.205 * Math.log10(diff) - 97.684 * Math.log10(altura) - 78.387
      }
    }

    return {
      tmb: Math.round(tmb),
      tdeeReal,
      objetivoCaloriaco,
      proteina,
      carboidratos,
      gorduras,
      bf: Math.max(5, Math.min(60, Math.round(bf * 10) / 10))
    }
  }, [formData])

  return (
    <AppShell title="monstro_engine_unified.py" description="MONSTRO METABOLIC ENGINE + WORKOUT TRACKER :: Ambiente Integrado">
      <div className="space-y-6 max-w-7xl mx-auto pb-12 font-mono">
        
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 text-xs text-red-400 font-bold mb-2">
                <Terminal className="h-4 w-4" />
                <span>SYSTEM_STATE :: REAL_TIME_SYNC</span>
              </div>
              <h1 className="text-2xl font-black text-white">Dashboard Unificado de Performance</h1>
              <p className="text-xs text-zinc-400 mt-1">
                Gasto calórico do cardio e volume de treino realimentando o cálculo metabólico em tempo real.
              </p>
            </div>
            
            <div className="flex items-center gap-2 bg-black/60 p-1.5 rounded-xl border border-white/10">
              <Button 
                onClick={() => setAbaAtiva("metabolismo")}
                className={`text-xs h-8 ${abaAtiva === "metabolismo" ? "bg-red-600 text-white" : "bg-transparent text-zinc-400"}`}
              >
                Metabolismo & Dieta
              </Button>
              <Button 
                onClick={() => setAbaAtiva("treino")}
                className={`text-xs h-8 ${abaAtiva === "treino" ? "bg-red-600 text-white" : "bg-transparent text-zinc-400"}`}
              >
                Sessão de Força
              </Button>
              <Button 
                onClick={() => setAbaAtiva("cardio")}
                className={`text-xs h-8 ${abaAtiva === "cardio" ? "bg-red-600 text-white" : "bg-transparent text-zinc-400"}`}
              >
                Cardio & GPS
              </Button>
            </div>
          </div>
        </div>

        {abaAtiva === "metabolismo" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-5 border-white/10 bg-zinc-950/90 text-white shadow-2xl">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <User className="h-5 w-5 text-red-500" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">Parâmetros Biométricos</h2>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="grid gap-1">
                    <Label className="text-zinc-400">Peso (kg)</Label>
                    <Input
                      type="number"
                      value={formData.peso}
                      onChange={(e) => setFormData({ ...formData, peso: e.target.value })}
                      className="border-white/10 bg-black/40 text-white text-xs"
                    />
                  </div>
                  <div className="grid gap-1">
                    <Label className="text-zinc-400">Altura (cm)</Label>
                    <Input
                      type="number"
                      value={formData.altura}
                      onChange={(e) => setFormData({ ...formData, altura: e.target.value })}
                      className="border-white/10 bg-black/40 text-white text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="grid gap-1">
                    <Label className="text-zinc-400">Cardio Hoje (kcal)</Label>
                    <Input
                      type="number"
                      value={formData.cardioDiarioKcal}
                      onChange={(e) => setFormData({ ...formData, cardioDiarioKcal: e.target.value })}
                      className="border-white/10 bg-black/40 text-cyan-400 font-bold text-xs"
                    />
                  </div>
                  <div className="grid gap-1">
                    <Label className="text-zinc-400">Objetivo</Label>
                    <Select value={formData.objetivo} onValueChange={(val) => setFormData({ ...formData, objetivo: val })}>
                      <SelectTrigger className="border-white/10 bg-black/40 text-white text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent className="bg-zinc-950 border-white/10 text-white font-mono">
                        <SelectItem value="emagrecimento">Emagrecimento</SelectItem>
                        <SelectItem value="hipertrofia">Hipertrofia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-6">
              {planoUnificado && (
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                    <CardContent className="p-5 space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2">Balanço Energético Dinâmico</h3>
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="bg-black/40 p-2 rounded border border-white/5">
                          <span className="text-[10px] text-zinc-400">TMB Base</span>
                          <p className="text-base font-bold text-white">{planoUnificado.tmb} kcal</p>
                        </div>
                        <div className="bg-cyan-950/20 p-2 rounded border border-cyan-500/30">
                          <span className="text-[10px] text-cyan-300">Gasto Total + Cardio</span>
                          <p className="text-base font-bold text-cyan-400">{planoUnificado.tdeeReal} kcal</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
                    <CardContent className="p-5 space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2">Macros Ajustados</h3>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="bg-black/40 p-2 rounded border border-white/5">
                          <span className="text-[10px] text-zinc-400">Prot</span>
                          <p className="font-bold text-white">{planoUnificado.proteina}g</p>
                        </div>
                        <div className="bg-black/40 p-2 rounded border border-white/5">
                          <span className="text-[10px] text-zinc-400">Carbo</span>
                          <p className="font-bold text-white">{planoUnificado.carboidratos}g</p>
                        </div>
                        <div className="bg-black/40 p-2 rounded border border-white/5">
                          <span className="text-[10px] text-zinc-400">Fat</span>
                          <p className="font-bold text-white">{planoUnificado.gorduras}g</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        )}

        {abaAtiva === "treino" && (
          <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Dumbbell className="h-5 w-5 text-red-500" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">Sessão de Força Ativa</h2>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">Supino Reto com Barra</p>
                  <p className="text-xs text-zinc-400">Carga: 100 kg | Reps: 8 | RPE: 8</p>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">PR Batido</Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {abaAtiva === "cardio" && (
          <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Flame className="h-5 w-5 text-red-500" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">Rastreador de Cardio & GPS</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/40 p-4 rounded-xl border border-white/10 text-center">
                  <span className="text-xs text-zinc-400">Calorias Gastas</span>
                  <p className="text-xl font-black text-red-400 mt-1">320 kcal</p>
                </div>
                <div className="bg-black/40 p-4 rounded-xl border border-white/10 text-center">
                  <span className="text-xs text-zinc-400">Distância GPS</span>
                  <p className="text-xl font-black text-cyan-400 mt-1">5.42 km</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

      </div>
    </AppShell>
  )
}