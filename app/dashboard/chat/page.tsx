"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Bot, Send, Sparkles, User, Terminal } from "lucide-react"

type Message = {
  role: "assistant" | "user"
  content: string
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Olá! Sou o assistente inteligente integrado ao seu workspace HOMESWEETHOME. Como posso ajudar na compilação dos seus projetos ou consultoria hoje?",
    },
  ])
  const [input, setInput] = useState("")
  const [isSending, setIsSending] = useState(false)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isSending) return

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setIsSending(true)

    // Simulação de resposta inteligente do sistema
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Mensagem recebida e processada pelo kernel: "${userMessage}". O sistema está operando com alta performance e pronto para executar novas rotinas.`,
        },
      ])
      setIsSending(false)
    }, 600)
  }

  return (
    <AppShell title="chat.ai" description="Assistente inteligente e base de conhecimento">
      <div className="flex flex-col h-[calc(100vh-130px)] max-w-5xl mx-auto font-mono pb-4">
        
        {/* HEADER DO CHAT */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-zinc-950 p-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20 border border-red-500/30 text-red-400">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">HOMESWEETHOME AI Engine</h1>
              <p className="text-[11px] text-zinc-400">Modelo conectado ao Workspace ativo</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
            <Sparkles className="h-3 w-3" />
            <span>Ready</span>
          </div>
        </div>

        {/* CONTAINER DE MENSAGENS */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                  msg.role === "user"
                    ? "border-red-500/30 bg-red-600/20 text-red-400"
                    : "border-white/10 bg-zinc-900 text-zinc-300"
                }`}
              >
                {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed border ${
                  msg.role === "user"
                    ? "border-red-500/30 bg-red-950/20 text-white rounded-tr-none"
                    : "border-white/10 bg-zinc-950 text-zinc-300 rounded-tl-none shadow-xl"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isSending && (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-300">
                <Bot className="h-4 w-4 animate-spin text-red-500" />
              </div>
              <div className="rounded-2xl rounded-tl-none border border-white/10 bg-zinc-950 p-4 text-xs text-zinc-500">
                Processando computação...
              </div>
            </div>
          )}
        </div>

        {/* INPUT DE ENVIO */}
        <form onSubmit={handleSend} className="mt-4 flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Digite sua mensagem ou comando para a IA..."
            className="border-white/10 bg-zinc-950 text-white text-xs py-5"
          />
          <Button type="submit" disabled={isSending || !input.trim()} className="bg-red-600 hover:bg-red-700 text-white px-6">
            <Send className="h-4 w-4" />
          </Button>
        </form>

      </div>
    </AppShell>
  )
}