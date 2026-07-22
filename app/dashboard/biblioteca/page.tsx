"use client"

import { useMemo, useState, useEffect } from "react"
import {
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  FileText,
  Search,
  BookOpen,
  Dumbbell,
  Laptop,
  Brain,
  Activity,
  Briefcase,
  Gamepad2,
  Image as ImageIcon,
  Calendar,
  GripVertical,
  Sparkles,
  Trash2,
  Edit3,
  AlertTriangle,
  Save,
  X,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import rawConversations from "../../../imports/conversations.json" with { type: "json" }

type ConversationItem = {
  id: string
  title: string
  folder: string
  folderLabel: string
  createdAt: string
  context?: string
  content: string
}

const categoryThemeConfig: Record<string, { label: string; icon: any; color: string }> = {
  "saude": { label: "Saúde", icon: Activity, color: "text-emerald-400" },
  "biohacker-engine": { label: "Biohacker Engine", icon: Dumbbell, color: "text-red-500" },
  "mente": { label: "Mente", icon: Brain, color: "text-blue-400" },
  "tecnologia": { label: "Tecnologia", icon: Laptop, color: "text-cyan-400" },
  "negocios": { label: "Negócios", icon: Briefcase, color: "text-amber-400" },
  "games": { label: "Games", icon: Gamepad2, color: "text-purple-400" },
  "midia": { label: "Mídia", icon: ImageIcon, color: "text-pink-400" },
}

function extractCleanText(rawItem: any): string {
  try {
    if (rawItem && rawItem.mapping) {
      const messages: string[] = []
      const mapping = rawItem.mapping
      
      Object.values(mapping).forEach((node: any) => {
        const message = node?.message
        if (message && message.content) {
          const contentType = message.content.content_type
          if (contentType === "text" && Array.isArray(message.content.parts)) {
            const textParts = message.content.parts.join("\n").trim()
            if (textParts) {
              messages.push(textParts)
            }
          }
        }
      })

      if (messages.length > 0) {
        return messages.join("\n\n---\n\n")
      }
    }

    if (typeof rawItem.content === "string" && !rawItem.content.startsWith("{")) {
      return rawItem.content
    }

    return "Nenhum conteúdo textual disponível para este registro."
  } catch (err) {
    return "Erro ao processar o conteúdo do arquivo."
  }
}

export default function BibliotecaPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    "saude": true,
    "biohacker-engine": true,
    "mente": true,
    "tecnologia": true,
    "negocios": true,
    "games": true,
    "midia": true,
  })
  
  const [userRole] = useState<string>("ADMIN") // "ADMIN" | "USER"
  const [manualFolders, setManualFolders] = useState<Record<string, string>>({})
  const [selectedItem, setSelectedItem] = useState<ConversationItem | null>(null)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  
  const [pagesData, setPagesData] = useState<any[]>(
    Array.isArray(rawConversations) ? rawConversations : []
  )

  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  // Estados para o modo de edição real
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState("")
  const [editedContent, setEditedContent] = useState("")

  // Atualiza os campos locais quando o item selecionado muda
  useEffect(() => {
    if (selectedItem) {
      setEditedTitle(selectedItem.title)
      setEditedContent(selectedItem.content)
      setIsEditing(false)
      setIsConfirmingDelete(false)
    }
  }, [selectedItem])

  const pages: ConversationItem[] = useMemo(() => {
    try {
      const data = pagesData || []
      const mapped = data.map((item: any, index: number) => {
        const id = item.id || String(index)
        const cleanContent = extractCleanText(item)

        if (manualFolders[id]) {
          const fKey = manualFolders[id]
          const labels: Record<string, string> = {
            "saude": "Saúde",
            "biohacker-engine": "Biohacker Engine",
            "mente": "Mente",
            "tecnologia": "Tecnologia",
            "negocios": "Negócios",
            "games": "Games",
            "midia": "Mídia"
          }
          return {
            id,
            title: item.title || `Registro #${index + 1}`,
            folder: fKey,
            folderLabel: labels[fKey] || "Tecnologia",
            createdAt: item.create_time ? new Date(item.create_time * 1000).toISOString() : (item.createdAt || new Date().toISOString()),
            context: item.context || "",
            content: item.customContent !== undefined ? item.customContent : cleanContent,
          }
        }

        const text = `${item.title || ""} ${cleanContent}`.toLowerCase()

        let folderKey = "tecnologia"
        let folderLabel = "Tecnologia"

        if (
          text.includes("testosterona") || text.includes("saude") || text.includes("emergencia") || 
          text.includes("lesao axonal") || text.includes("dor intercostal") || text.includes("inspiracao") || 
          text.includes("sangue dourado") || text.includes("hormonio") || text.includes("fisiologia") ||
          text.includes("respiração") || text.includes("lesões")
        ) {
          folderKey = "saude"
          folderLabel = "Saúde"
        } else if (
          text.includes("tdee") || text.includes("peso") || text.includes("cardio") || 
          text.includes("elevação frontal") || text.includes("deltoide") || text.includes("treino") ||
          text.includes("nutrição") || text.includes("musculo") || text.includes("dieta") ||
          text.includes("composição corporal")
        ) {
          folderKey = "biohacker-engine"
          folderLabel = "Biohacker Engine"
        } else if (
          text.includes("arquétipos") || text.includes("sombra") || text.includes("treinamento mental") || 
          text.includes("hack da mente") || text.includes("persuasão") || text.includes("provação") ||
          text.includes("psicologia") || text.includes("resiliência") || text.includes("crenças") ||
          text.includes("foco") || text.includes("produtividade")
        ) {
          folderKey = "mente"
          folderLabel = "Mente"
        } else if (
          text.includes("robocopy") || text.includes("custom rom") || text.includes("udp") || 
          text.includes("wo mic") || text.includes("vs code") || text.includes("sharp") ||
          text.includes("v0") || text.includes("windows") || text.includes("programação") ||
          text.includes("android") || text.includes("script") || text.includes("codigo")
        ) {
          folderKey = "tecnologia"
          folderLabel = "Tecnologia"
        } else if (
          text.includes("autônomo") || text.includes("mei") || text.includes("consultas") || 
          text.includes("trabalho") || text.includes("renda") || text.includes("empresa")
        ) {
          folderKey = "negocios"
          folderLabel = "Negócios"
        } else if (
          text.includes("fortnite") || text.includes("resident evil") || text.includes("rankeada") || 
          text.includes("jogos") || text.includes("game")
        ) {
          folderKey = "games"
          folderLabel = "Games"
        } else if (
          text.includes("pixelada") || text.includes("layout") || text.includes("logo") || 
          text.includes("youtube") || text.includes("vídeo") || text.includes("design") ||
          text.includes("imagens") || text.includes("mídia")
        ) {
          folderKey = "midia"
          folderLabel = "Mídia"
        }

        return {
          id,
          title: item.title || `Registro #${index + 1}`,
          folder: folderKey,
          folderLabel: folderLabel,
          createdAt: item.create_time ? new Date(item.create_time * 1000).toISOString() : (item.createdAt || new Date().toISOString()),
          context: item.context || "",
          content: item.customContent !== undefined ? item.customContent : cleanContent,
        }
      })

      if (mapped.length > 0 && !selectedItem) {
        setSelectedItem(mapped[0])
      }

      return mapped
    } catch (e) {
      return []
    }
  }, [pagesData, manualFolders])

  const treeData = useMemo(() => {
    const groups: Record<string, ConversationItem[]> = {
      "saude": [],
      "biohacker-engine": [],
      "mente": [],
      "tecnologia": [],
      "negocios": [],
      "games": [],
      "midia": [],
    }

    const query = searchQuery.toLowerCase().trim()

    pages.forEach((p) => {
      const searchable = `${p.title} ${p.content}`.toLowerCase()
      if (!query || searchable.includes(query)) {
        if (groups[p.folder]) {
          groups[p.folder].push(p)
        } else {
          groups.tecnologia.push(p)
        }
      }
    })

    return groups
  }, [pages, searchQuery])

  function toggleFolder(folderKey: string) {
    setOpenFolders((prev) => ({
      ...prev,
      [folderKey]: !prev[folderKey],
    }))
  }

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedId(id)
    e.dataTransfer.setData("text/plain", id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, targetFolder: string) => {
    e.preventDefault()
    if (!draggedId) return

    setManualFolders((prev) => ({
      ...prev,
      [draggedId]: targetFolder,
    }))
    setDraggedId(null)
  }

  const handleDeleteItem = (id: string) => {
    if (userRole !== "ADMIN") return
    const updated = pagesData.filter((item: any, idx: number) => (item.id || String(idx)) !== id)
    setPagesData(updated)
    setSelectedItem(null)
    setIsConfirmingDelete(false)
  }

  // Função para salvar as alterações feitas pelo ADMIN
  const handleSaveEdit = () => {
    if (!selectedItem || userRole !== "ADMIN") return

    const updated = pagesData.map((item: any, idx: number) => {
      const id = item.id || String(idx)
      if (id === selectedItem.id) {
        return {
          ...item,
          title: editedTitle,
          customContent: editedContent,
        }
      }
      return item
    })

    setPagesData(updated)
    setIsEditing(false)

    // Atualiza o item selecionado atual para refletir na tela imediatamente
    setSelectedItem({
      ...selectedItem,
      title: editedTitle,
      content: editedContent,
    })
  }

  return (
    <AppShell title="biblioteca.tree" description="Explorador de arquivos com editor ADMIN ativo">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto pb-12 h-[calc(100vh-140px)] font-mono">
        
        {/* PAINEL ESQUERDO: EXPLORADOR EM ÁRVORE */}
        <Card className="lg:col-span-4 border-white/10 bg-zinc-950/90 text-white shadow-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-red-400">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span>Workspace Explorer</span>
              </div>
              <Badge variant="outline" className="text-[9px] border-red-500/30 bg-red-500/10 text-red-400">
                {userRole}
              </Badge>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <Input
                placeholder="Filtrar arquivos..."
                className="border-white/10 bg-black/40 pl-9 text-white placeholder:text-zinc-500 text-xs py-4"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2 select-none">
            {Object.keys(treeData).map((folderKey) => {
              const items = treeData[folderKey]
              const theme = categoryThemeConfig[folderKey] || categoryThemeConfig.tecnologia
              const isOpen = openFolders[folderKey]
              const FolderIcon = isOpen ? FolderOpen : Folder

              return (
                <div 
                  key={folderKey} 
                  className="space-y-1"
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, folderKey)}
                >
                  <div
                    onClick={() => toggleFolder(folderKey)}
                    className="w-full flex items-center justify-between text-xs font-bold text-zinc-300 px-2 py-2 rounded-lg hover:bg-zinc-900 transition-all cursor-pointer border border-dashed border-transparent hover:border-white/20"
                  >
                    <div className="flex items-center gap-2">
                      {isOpen ? <ChevronDown className="h-3.5 w-3.5 text-zinc-500" /> : <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />}
                      <FolderIcon className={`h-4 w-4 ${theme.color}`} />
                      <span className="tracking-wider text-[11px] uppercase">{theme.label}</span>
                    </div>
                    <Badge variant="secondary" className="text-[10px] bg-zinc-900 text-zinc-400">{items.length}</Badge>
                  </div>

                  {isOpen && (
                    <div className="pl-6 space-y-1 border-l border-white/5 ml-3">
                      {items.length === 0 ? (
                        <p className="text-[10px] text-zinc-600 py-1 px-2 italic">Arraste arquivos para cá</p>
                      ) : (
                        items.map((item) => {
                          const isSelected = selectedItem?.id === item.id
                          return (
                            <div
                              key={item.id}
                              draggable={true}
                              onDragStart={(e) => handleDragStart(e, item.id)}
                              onClick={() => setSelectedItem(item)}
                              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all cursor-grab active:cursor-grabbing ${
                                isSelected
                                  ? "bg-red-600/20 text-white border border-red-500/30 font-bold"
                                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                              }`}
                            >
                              <div className="flex items-center gap-2 truncate">
                                <FileText className={`h-3.5 w-3.5 shrink-0 ${isSelected ? "text-red-400" : "text-zinc-500"}`} />
                                <span className="truncate">{item.title}</span>
                              </div>
                              <GripVertical className="h-3 w-3 text-zinc-600 shrink-0 ml-1" />
                            </div>
                          )
                        })
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>

        {/* PAINEL DIREITO: VISUALIZADOR COM SUPORTE A EDIÇÃO REAL */}
        <Card className="lg:col-span-8 border-white/10 bg-zinc-950/90 text-white shadow-2xl flex flex-col overflow-hidden">
          {selectedItem ? (
            <div className="flex flex-col h-full">
              <div className="p-6 border-b border-white/10 space-y-3 bg-black/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-red-500/10 text-red-400 border-red-500/30 text-xs">
                      Diretório: /{selectedItem.folder}
                    </Badge>
                    <Badge variant="outline" className="gap-1 text-xs text-zinc-300">
                      <Calendar className="h-3 w-3" />
                      {new Date(selectedItem.createdAt).toLocaleDateString("pt-BR")}
                    </Badge>
                  </div>

                  {userRole === "ADMIN" && (
                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 gap-1"
                            onClick={handleSaveEdit}
                          >
                            <Save className="h-3 w-3" />
                            Salvar
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs border-white/10 bg-zinc-900 text-zinc-300 hover:text-white hover:bg-zinc-800 gap-1"
                            onClick={() => setIsEditing(false)}
                          >
                            <X className="h-3 w-3" />
                            Cancelar
                          </Button>
                        </>
                      ) : isConfirmingDelete ? (
                        <div className="flex items-center gap-2 bg-red-950/80 border border-red-500/40 px-3 py-1 rounded-lg">
                          <AlertTriangle className="h-3.5 w-3.5 text-red-400 animate-pulse" />
                          <span className="text-[11px] text-red-200 font-bold">Tem certeza?</span>
                          <Button 
                            size="sm" 
                            className="h-6 px-2 text-[10px] bg-red-600 text-white hover:bg-red-700"
                            onClick={() => handleDeleteItem(selectedItem.id)}
                          >
                            Sim
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-6 px-2 text-[10px] border-white/10 bg-black/40 text-zinc-300 hover:text-white"
                            onClick={() => setIsConfirmingDelete(false)}
                          >
                            Não
                          </Button>
                        </div>
                      ) : (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs border-white/10 bg-zinc-900 text-zinc-300 hover:text-white hover:bg-zinc-800 gap-1"
                            onClick={() => setIsEditing(true)}
                          >
                            <Edit3 className="h-3 w-3 text-blue-400" />
                            Editar
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 gap-1"
                            onClick={() => setIsConfirmingDelete(true)}
                          >
                            <Trash2 className="h-3 w-3" />
                            Excluir
                          </Button>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {isEditing ? (
                  <Input
                    className="border-white/20 bg-black text-white text-lg font-black h-10 px-3"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                  />
                ) : (
                  <h1 className="text-xl md:text-2xl font-black text-white leading-tight">
                    {selectedItem.title}
                  </h1>
                )}

                {selectedItem.context && !isEditing && (
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {selectedItem.context}
                  </p>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {isEditing ? (
                  <textarea
                    className="w-full h-full min-h-[350px] bg-black/60 border border-white/20 rounded-xl p-5 text-xs text-zinc-200 leading-relaxed font-sans resize-none focus:outline-none focus:border-red-500/50 shadow-inner"
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                  />
                ) : (
                  <div className="whitespace-pre-wrap bg-black/40 p-5 rounded-xl border border-white/5 text-xs text-zinc-300 leading-relaxed font-sans shadow-inner">
                    {selectedItem.content}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <CardContent className="flex flex-col items-center justify-center h-full text-center p-6">
              <BookOpen className="mb-4 h-12 w-12 text-zinc-600 animate-pulse" />
              <h3 className="text-base font-bold text-white">Nenhum arquivo aberto</h3>
              <p className="text-xs text-zinc-500 mt-1 font-sans">
                Selecione um arquivo na árvore à esquerda para visualizar o conteúdo limpo.
              </p>
            </CardContent>
          )}
        </Card>

      </div>
    </AppShell>
  )
}