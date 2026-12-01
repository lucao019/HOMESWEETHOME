"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import {
  Archive,
  ArrowRight,
  BookOpen,
  Brain,
  Building2,
  Dumbbell,
  FolderOpen,
  Users,
  Video,
  Wrench,
  Activity,
  Gamepad2,
  Calculator,
  AlertCircle,
  CheckCircle2,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DashboardNavigation } from "@/components/dashboard-navigation"


export default function DashboardPage() {
  const [role, setRole] = useState<string>("basic")
  const [displayName, setDisplayName] = useState<string>("Usuário")
  const [isLoadingRole, setIsLoadingRole] = useState(true)
  const [temDietaHoje, setTemDietaHoje] = useState(false)

  const dataHoje = "2026-07-27" // Data atual do sistema

  useEffect(() => {
    async function loadUserData() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        window.location.href = "/"
        return
      }

      const { data: profileData } = await supabase
        .from("profiles")
        .select("display_name, role")
        .eq("user_id", user.id)
        .maybeSingle()

      setDisplayName(profileData?.display_name || user.email || "Usuário")
      setRole(profileData?.role || "basic")

      // Verifica se o usuário já preencheu a calculadora/dieta hoje
      const { data: dietaData } = await supabase
        .from("dieta_registros")
        .select("id")
        .eq("data_registro", dataHoje)
        .maybeSingle()

      if (dietaData) {
        setTemDietaHoje(true)
      }

      setIsLoadingRole(false)
    }

    loadUserData()
  }, [])

  if (isLoadingRole) {
    return (
      <AppShell>
        <div className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6 text-sm text-zinc-400">
          Carregando permissões do sistema...
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell title="dashboard.code" description="MONSTRO_ENGINE :: Cockpit Principal">
      <div className="space-y-6 max-w-5xl mx-auto pb-12 font-mono">

        {/* HERO SECTION DE ONBOARDING INTELIGENTE */}
        <section className="relative overflow-hidden rounded-2xl border border-red-500/20 bg-zinc-950/90 p-6 shadow-2xl">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="space-y-3">
              <Badge className="border-red-500/30 bg-red-500/10 text-red-400">
                Atleta: {displayName}
              </Badge>

              <div>
                <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {temDietaHoje ? "Nutrição Alinhada para Hoje!" : "Atenção: Calcule sua Dieta Primeiro"}
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {temDietaHoje 
                    ? "Seu balanço calórico e macros de hoje já estão salvos. O Modo Arena está pronto para o combate."
                    : "Para garantir o ganho de massa ou definição correta, o sistema exige que você registre seus macros na calculadora antes de iniciar o treino."}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {!temDietaHoje ? (
                <Link href="/dashboard/calculadora">
                  <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-12 px-6 text-xs shadow-lg">
                    <Calculator className="h-4 w-4" />
                    1. USAR CALCULADORA DE DIETA
                  </Button>
                </Link>
              ) : (
                <Link href="/treino-ativo">
                  <Button className="gap-2 bg-red-600 hover:bg-red-700 text-white font-bold h-12 px-6 text-xs shadow-lg">
                    <Gamepad2 className="h-4 w-4" />
                    IR PARA O TREINO (ARENA)
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* BLOCO DE RECOMENDAÇÃO EM ETAPAS (PASSO A PASSO) */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          
          {/* PASSO 1: CALCULADORA */}
          <Link href="/dashboard/calculadora" className="block group">
            <Card className={`h-full border bg-zinc-950/80 text-white shadow-2xl transition-all relative overflow-hidden ${
              temDietaHoje ? "border-emerald-500/30 hover:border-emerald-500/60" : "border-amber-500/50 hover:border-amber-500 animate-pulse"
            }`}>
              <div className="absolute right-0 top-0 h-32 w-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all" />
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-emerald-400">
                  <div className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    <span className="text-sm">Passo 1: Macros</span>
                  </div>
                  {temDietaHoje ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-amber-400" />
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-zinc-400">
                  {temDietaHoje 
                    ? "Registros de hoje concluídos com sucesso. Você pode revisitar a qualquer momento."
                    : "Pendente para hoje (27/07). Defina seu peso e calorias antes de puxar ferro."}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-300 group-hover:text-emerald-400 pt-2">
                  {temDietaHoje ? "REVISITAR" : "ABRIR AGORA"} <ArrowRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* PASSO 2: TREINO ATIVO (BLOQUEADO OU LIBERADO COM BASE NO PASSO 1) */}
          <Link href={temDietaHoje ? "/treino-ativo" : "#"} onClick={(e) => {
            if (!temDietaHoje) {
              e.preventDefault()
              alert("Por favor, preencha a calculadora de dieta primeiro para desbloquear o treino de hoje!")
              window.location.href = "/dashboard/calculadora"
            }
          }} className="block group">
            <Card className={`h-full border bg-zinc-950/80 text-white shadow-2xl transition-all relative overflow-hidden ${
              temDietaHoje ? "border-cyan-500/50 hover:border-cyan-500" : "border-white/10 opacity-70"
            }`}>
              <div className="absolute right-0 top-0 h-32 w-32 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all" />
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-cyan-400">
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="h-5 w-5" />
                    <span className="text-sm">Passo 2: Treino</span>
                  </div>
                  {temDietaHoje ? <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30">Liberado</Badge> : <Badge className="bg-zinc-800 text-zinc-400">Bloqueado</Badge>}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-zinc-400">
                  Registro de séries, cargas, timer de descanso automático e ganho de XP por volume total.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 group-hover:text-white pt-2">
                  {temDietaHoje ? "INICIAR COMBATE" : "COMPLETE PASSO 1"} <ArrowRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* PASSO 3: GRÁFICOS E EVOLUÇÃO */}
          <Link href="/dashboard/evolucao" className="block group md:col-span-2 lg:col-span-1">
            <Card className="h-full border border-red-500/30 bg-zinc-950/80 text-white shadow-2xl transition-all relative overflow-hidden hover:border-red-500">
              <div className="absolute right-0 top-0 h-32 w-32 bg-red-500/5 rounded-full blur-3xl group-hover:bg-red-500/10 transition-all" />
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-red-400">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    <span className="text-sm">Passo 3: Força</span>
                  </div>
                  <Badge className="bg-red-500/20 text-red-300 border-red-500/30">Métricas</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-zinc-400">
                  Acesse gráficos dinâmicos com a curva de evolução das suas cargas máximas (PR) nos exercícios.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 group-hover:text-white pt-2">
                  VER GRÁFICOS <ArrowRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>

        </div>

      </div>
    </AppShell>
  )
}