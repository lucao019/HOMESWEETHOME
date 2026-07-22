"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GitCommit, Sparkles, Bug } from "lucide-react"

type ChangelogItem = {
  version: string
  date: string
  title: string
  description: string
  type: "feature" | "improvement" | "fix"
}

const releases: ChangelogItem[] = [
  {
    version: "v4.0.0",
    date: "22 de Julho, 2026",
    title: "Monstro Metabolic Engine v4.0 & Linha do Tempo Real",
    description: "Lançamento oficial do ecossistema metabólico avançado. Remoção de dados fictícios e integração de persistência local (LocalStorage). Adicionados os módulos de Linha do Tempo para check-ins semanais, Ciclagem de Carboidratos (Carb Cycling Engine), Alerta Inteligente de Platô (Stall) e o Modo Coach B2B para gerenciamento de múltiplos alunos.",
    type: "feature",
  },
  {
    version: "v1.5.0",
    date: "22 de Julho, 2026",
    title: "Controle de Acesso ADMIN: Edição e Exclusão Segura",
    description: "Implementado o painel de gerenciamento restrito para o perfil ADMIN no explorador de arquivos. Adicionado suporte completo à edição em tempo real de títulos e conteúdos e o fluxo de dupla confirmação de exclusão.",
    type: "feature",
  },
  {
    version: "v1.4.0",
    date: "22 de Julho, 2026",
    title: "Biblioteca de Arquivos em Árvore e Motor extractCleanText",
    description: "Implementado o explorador de arquivos inteligente em árvore com suporte a arrastar e soltar (Drag and Drop) e a função extractCleanText.",
    type: "feature",
  },
  {
    version: "v1.3.0",
    date: "22 de Julho, 2026",
    title: "Mecanismo de Recuperação de Senha",
    description: "Implementado o fluxo completo de redefinição de credenciais integrado ao Supabase Auth.",
    type: "feature",
  },
  {
    version: "v1.2.0",
    date: "22 de Julho, 2026",
    title: "Edição completa de perfil e upload de mídias",
    description: "Implementada a tela de perfil integrada ao Supabase com suporte a alteração de nome, bio, status, tags e recorte/upload de avatar e banner.",
    type: "feature",
  },
  {
    version: "v1.1.0",
    date: "15 de Julho, 2026",
    title: "Nova identidade visual e estrutura AppShell",
    description: "Padronização do layout utilizando o tema escuro com acentuação em vermelho.",
    type: "improvement",
  },
  {
    version: "v1.0.0",
    date: "10 de Julho, 2026",
    title: "Lançamento inicial do HOMESWEETHOME",
    description: "Estruturação base do projeto, autenticação com Supabase e configuração inicial do ambiente de desenvolvimento.",
    type: "feature",
  },
]

const typeIcons = {
  feature: <Sparkles className="h-4 w-4 text-red-500" />,
  improvement: <GitCommit className="h-4 w-4 text-blue-400" />,
  fix: <Bug className="h-4 w-4 text-yellow-400" />,
}

const typeLabels = {
  feature: "Nova Feature",
  improvement: "Melhoria",
  fix: "Correção",
}

export default function ChangelogPage() {
  return (
    <AppShell title="Changelog">
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white">Changelog do Sistema</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Acompanhe todas as evoluções, correções e atualizações aplicadas no sistema.
          </p>
        </div>

        <div className="space-y-4">
          {releases.map((release, index) => (
            <Card key={index} className="border-white/10 bg-zinc-950/80 text-white shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/40">
                    {typeIcons[release.type]}
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold">{release.title}</CardTitle>
                    <span className="text-xs text-zinc-500">{release.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-white/10 bg-black/30 text-zinc-300">
                    {release.version}
                  </Badge>
                  <Badge variant="outline" className="border-red-500/30 bg-red-500/10 text-red-400">
                    {typeLabels[release.type]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {release.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}