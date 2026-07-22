"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function TrocarSenha() {
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setStatus("Atualizando...")

    // A regra: O Supabase sabe quem você é pelo token invisível do navegador.
    // Ele apenas pega a senha nova e subscreve a antiga.
    const { error } = await supabase.auth.updateUser({
      password: password
    })

    if (error) {
      setStatus(`Erro: ${error.message}`)
    } else {
      setStatus("Senha definitiva salva com sucesso!")
      setPassword("") // Limpa o campo
    }
    setIsLoading(false)
  }

  return (
    <div className="flex w-full items-center justify-center p-8">
      <form onSubmit={handleUpdate} className="w-full max-w-sm space-y-6 rounded-xl border border-border bg-card/40 p-6">
        
        <div className="space-y-2">
          <Label htmlFor="new-password">Nova Senha Definitiva</Label>
          <Input
            id="new-password"
            type="password"
            placeholder="Digite a nova senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            required
            className="h-12"
          />
        </div>

        <Button type="submit" disabled={isLoading} className="h-12 w-full">
          {isLoading ? "Salvando..." : "Atualizar Senha"}
        </Button>

        {status && (
          <p className="text-sm font-medium text-center text-primary mt-4">
            {status}
          </p>
        )}
      </form>
    </div>
  )
}