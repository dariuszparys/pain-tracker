"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getPainColor, PainEntry } from "@/lib/pain"
import { AppHeader } from "@/components/app-header"

export default function HistoryPage() {
  const [entries, setEntries] = useState<PainEntry[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("painEntries")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        const mapped: PainEntry[] = (Array.isArray(parsed) ? parsed : [])
          .map((e: any) => ({ ...e, timestamp: new Date(e.timestamp) }))
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        setEntries(mapped)
      } catch {
        // no-op: ignore malformed data
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        <AppHeader />

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">All Entries</h2>
          <Button asChild variant="outline" size="sm" className="bg-transparent">
            <Link href="/">Back</Link>
          </Button>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">History ({entries.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {entries.length === 0 ? (
              <p className="text-sm text-muted-foreground">No entries yet.</p>
            ) : (
              <div className="space-y-3">
                {entries.map((entry) => (
                  <div key={entry.id} className="p-3 rounded-lg border space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge className={getPainColor(entry.level)}>Level {entry.level}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(entry.timestamp).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}{" "}
                        {new Date(entry.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    {entry.note && <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{entry.note}</p>}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

