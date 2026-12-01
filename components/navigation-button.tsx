"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type NavigationButtonProps = {
  item: {
    id: string
    label: string
    description: string
    href: string
    icon: React.ElementType
  }
}

export function NavigationButton({ item }: NavigationButtonProps) {
  const Icon = item.icon

  return (
    <Link
      href={item.href}
      className="group block"
    >
      <Card className="h-full border-white/10 bg-zinc-950/80 text-white transition-all hover:border-red-500/50 hover:bg-zinc-900">

        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-sm">

            <div className="rounded-lg bg-white/5 p-2">
              <Icon className="h-5 w-5 text-red-400" />
            </div>

            <span>
              {item.label}
            </span>

          </CardTitle>
        </CardHeader>

        <CardContent>

          <p className="text-sm text-zinc-500">
            {item.description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-zinc-400 transition-colors group-hover:text-red-400">

            ABRIR

            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

          </div>

        </CardContent>

      </Card>
    </Link>
  )
}