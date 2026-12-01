"use client"

import React, { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { 
  Folder, FolderOpen, Terminal, ChevronRight, ChevronDown, 
  BookOpen, MessageSquare, Calculator, User, LogOut, Code2, GitCommit, X, FileCode, Dumbbell, LayoutDashboard, Activity, Target
} from "lucide-react"
import { supabase } from "@/lib/supabase"

type AppShellProps = {
  children: React.ReactNode
  title?: string
  description?: string
}

type NavRoute = {
  name: string
  path: string
  icon: any
  folder: "workspace" | "system"
}

const routes: NavRoute[] = [
  // 📁 PASTA WORKSPACE
  { name: "timeline.md", path: "/timeline", icon: GitCommit, folder: "workspace" },
  { name: "biblioteca.ts", path: "/dashboard/biblioteca", icon: BookOpen, folder: "workspace" },
  { name: "chat.ai", path: "/dashboard/chat", icon: MessageSquare, folder: "workspace" },
  { name: "calculadora.py", path: "/dashboard/calculadora", icon: Calculator, folder: "workspace" },
  { name: "treino-ativo.tsx", path: "/treino-ativo", icon: Dumbbell, folder: "workspace" },
  { name: "evolucao.tsx", path: "/dashboard/evolucao", icon: Activity, folder: "workspace" },
  { name: "quest-concurso.exe", path: "/dashboard/quest", icon: Target, folder: "workspace" },
  { name: "treino-quest.exe", path: "/dashboard/treino-quest", icon: Dumbbell, folder: "workspace" },
  // ⚙️ PASTA SYSTEM
  { name: "changelog.md", path: "/dashboard/changelog", icon: Terminal, folder: "system" },
  { name: "perfil.config", path: "/dashboard/perfil", icon: User, folder: "system" },
]

export function AppShell({ children, title = "Editor", description }: AppShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  
  const [workspaceOpen, setWorkspaceOpen] = useState(true)
  const [systemOpen, setSystemOpen] = useState(true)

  const [openTabs, setOpenTabs] = useState<string[]>(() => {
    const current = routes.find(r => r.path === pathname)
    return current ? [current.path] : [routes[0].path]
  })

  function handleNavigate(path: string) {
    if (!openTabs.includes(path)) {
      setOpenTabs([...openTabs, path])
    }
    router.push(path)
  }

  function handleCloseTab(e: React.MouseEvent, pathToRemove: string) {
    e.stopPropagation()
    const newTabs = openTabs.filter(t => t !== pathToRemove)
    if (newTabs.length > 0) {
      setOpenTabs(newTabs)
      if (pathname === pathToRemove) {
        router.push(newTabs[newTabs.length - 1])
      }
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    window.location.href = "/"
  }

  return (
    <div className="flex h-screen w-full bg-black text-zinc-100 font-mono overflow-hidden">
      
      {/* 📁 SIDEBAR / EXPLORER (ESTILO VS CODE) */}
      <aside className="w-72 bg-zinc-950 border-r border-white/10 flex flex-col justify-between select-none z-20">
        
        <div>
          <div className="p-4 border-b border-white/10 flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-red-500 animate-pulse" />
            <div className="overflow-hidden">
              <h1 className="text-xs font-bold text-white tracking-wider truncate">HomeSweetHome.code</h1>
              <p className="text-[10px] text-zinc-500 truncate">Workspace / Master Branch</p>
            </div>
          </div>

          {/* BOTÃO FIXO DO DASHBOARD NO TOPO DO EXPLORER */}
          <div className="p-3 border-b border-white/5">
            <button
              onClick={() => handleNavigate("/dashboard")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all cursor-pointer ${
                pathname === "/dashboard"
                  ? "bg-red-600/20 text-white border border-red-500/30 font-bold shadow-lg"
                  : "bg-zinc-900/60 text-zinc-300 hover:bg-zinc-900 hover:text-white border border-white/5"
              }`}
            >
              <LayoutDashboard className="h-4 w-4 text-red-500 shrink-0" />
              <span className="tracking-wide">dashboard.code</span>
            </button>
          </div>
        </div>

        <div className="flex-1 p-3 overflow-y-auto space-y-3">
          <div className="text-[10px] font-bold text-zinc-500 px-2 uppercase tracking-widest">
            Explorer
          </div>

          {/* PASTA 1: WORKSPACE */}
          <div className="space-y-1">
            <button 
              onClick={() => setWorkspaceOpen(!workspaceOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-zinc-300 px-2 py-1.5 rounded-lg hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                {workspaceOpen ? <ChevronDown className="h-3.5 w-3.5 text-zinc-500" /> : <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />}
                {workspaceOpen ? <FolderOpen className="h-4 w-4 text-amber-400" /> : <Folder className="h-4 w-4 text-amber-400" />}
                <span>workspace</span>
              </div>
              <span className="text-[9px] text-zinc-600 bg-zinc-900 px-1.5 py-0.5 rounded">src</span>
            </button>

            {workspaceOpen && (
              <div className="pl-6 space-y-1 border-l border-white/5 ml-3">
                {routes.filter(r => r.folder === "workspace").map((route) => {
                  const isActive = pathname === route.path
                  const Icon = route.icon
                  return (
                    <button
                      key={route.path}
                      onClick={() => handleNavigate(route.path)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs transition-all text-left cursor-pointer ${
                        isActive 
                          ? "bg-red-600/20 text-white border border-red-500/30 font-bold shadow-lg" 
                          : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                      }`}
                    >
                      <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-red-400" : "text-zinc-500"}`} />
                      <span className="truncate">{route.name}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* PASTA 2: SYSTEM CONFIGS */}
          <div className="space-y-1">
            <button 
              onClick={() => setSystemOpen(!systemOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-zinc-300 px-2 py-1.5 rounded-lg hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                {systemOpen ? <ChevronDown className="h-3.5 w-3.5 text-zinc-500" /> : <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />}
                {systemOpen ? <FolderOpen className="h-4 w-4 text-blue-400" /> : <Folder className="h-4 w-4 text-blue-400" />}
                <span>system</span>
              </div>
              <span className="text-[9px] text-zinc-600 bg-zinc-900 px-1.5 py-0.5 rounded">core</span>
            </button>

            {systemOpen && (
              <div className="pl-6 space-y-1 border-l border-white/5 ml-3">
                {routes.filter(r => r.folder === "system").map((route) => {
                  const isActive = pathname === route.path
                  const Icon = route.icon
                  return (
                    <button
                      key={route.path}
                      onClick={() => handleNavigate(route.path)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs transition-all text-left cursor-pointer ${
                        isActive 
                          ? "bg-red-600/20 text-white border border-red-500/30 font-bold shadow-lg" 
                          : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                      }`}
                    >
                      <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-red-400" : "text-zinc-500"}`} />
                      <span className="truncate">{route.name}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

        </div>

        <div className="p-3 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-950/30 hover:border-rose-500/30 border border-transparent transition-all text-left cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>sair.sh</span>
          </button>
        </div>

      </aside>

      {/* 🖥️ PAINEL PRINCIPAL DE CONTEÚDO */}
      <main className="flex-1 flex flex-col overflow-hidden bg-zinc-950">
        
        <header className="h-10 bg-black/80 border-b border-white/10 flex items-center px-4 gap-2 overflow-x-auto select-none">
          {openTabs.map((tabPath) => {
            const routeInfo = routes.find(r => r.path === tabPath)
            const tabName = tabPath === "/dashboard" ? "dashboard.code" : (routeInfo ? routeInfo.name : title)
            const isActive = pathname === tabPath

            return (
              <div
                key={tabPath}
                onClick={() => router.push(tabPath)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-xs cursor-pointer border-t-2 transition-all ${
                  isActive 
                    ? "bg-zinc-900 text-white border-red-500 font-bold" 
                    : "bg-zinc-950 text-zinc-500 border-transparent hover:text-zinc-300 hover:bg-zinc-900/50"
                }`}
              >
                <FileCode className="h-3.5 w-3.5 text-zinc-400" />
                <span>{tabName}</span>
                {openTabs.length > 1 && (
                  <span 
                    onClick={(e) => handleCloseTab(e, tabPath)}
                    className="hover:bg-white/10 p-0.5 rounded transition-all"
                  >
                    <X className="h-3 w-3" />
                  </span>
                )}
              </div>
            )
          })}
        </header>

        <div className="h-10 bg-zinc-950/60 border-b border-white/5 flex items-center px-6 justify-between select-none">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Terminal className="h-3.5 w-3.5 text-red-500" />
            <span className="text-zinc-200 font-bold">{title}</span>
            {description && <span className="text-zinc-600 hidden md:inline">• {description}</span>}
          </div>
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 bg-zinc-900 px-2.5 py-1 rounded-lg border border-white/5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>IDE Live Session</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-zinc-950">
          {children}
        </div>

      </main>

    </div>
  )
}