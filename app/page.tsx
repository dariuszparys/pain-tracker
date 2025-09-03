"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { TrendingDown, TrendingUp, Activity, Download } from "lucide-react"

interface PainEntry {
  id: string
  level: number
  note: string
  timestamp: Date
}

const getPainColor = (level: number) => {
  if (level <= 3) return "text-green-600 bg-green-50"
  if (level <= 6) return "text-yellow-600 bg-yellow-50"
  return "text-red-600 bg-red-50"
}

const getPainDescription = (level: number) => {
  if (level === 1) return "Pain-free"
  if (level <= 3) return "Mild pain"
  if (level <= 6) return "Moderate pain"
  if (level <= 8) return "Severe pain"
  return "Extreme pain"
}

export default function PainTracker() {
  const [painLevel, setPainLevel] = useState([5])
  const [note, setNote] = useState("")
  const [entries, setEntries] = useState<PainEntry[]>([])
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstallButton, setShowInstallButton] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("painEntries")
    if (saved) {
      const parsed = JSON.parse(saved)
      setEntries(
        parsed.map((entry: any) => ({
          ...entry,
          timestamp: new Date(entry.timestamp),
        })),
      )
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("painEntries", JSON.stringify(entries))
  }, [entries])

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstallButton(true)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === "accepted") {
        setShowInstallButton(false)
      }
      setDeferredPrompt(null)
    }
  }

  const handleSubmit = () => {
    const newEntry: PainEntry = {
      id: Date.now().toString(),
      level: painLevel[0],
      note: note.trim(),
      timestamp: new Date(),
    }

    setEntries((prev) => [newEntry, ...prev])
    setNote("")
    setPainLevel([5])
  }

  const chartData = entries
    .slice(0, 10)
    .reverse()
    .map((entry, index) => ({
      time: entry.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      level: entry.level,
      date: entry.timestamp.toLocaleDateString(),
    }))

  const averagePain =
    entries.length > 0
      ? Math.round((entries.reduce((sum, entry) => sum + entry.level, 0) / entries.length) * 10) / 10
      : 0

  const trend = entries.length >= 2 ? entries[0].level - entries[1].level : 0

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">Pain Tracker</h1>
          <p className="text-sm text-muted-foreground">Track your recovery progress</p>
          {showInstallButton && (
            <Button onClick={handleInstallApp} variant="outline" size="sm" className="mt-3 bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Install App
            </Button>
          )}
        </div>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="h-5 w-5 text-primary" />
              Current Pain Level
            </CardTitle>
            <CardDescription className="text-sm">Rate from 1 (pain-free) to 10 (extreme pain)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-3">
              <div className="text-5xl font-bold text-primary">{painLevel[0]}</div>
              <Badge className={`${getPainColor(painLevel[0])} text-sm px-3 py-1`}>
                {getPainDescription(painLevel[0])}
              </Badge>
            </div>

            <div className="space-y-4 px-2">
              <Slider value={painLevel} onValueChange={setPainLevel} max={10} min={1} step={1} className="w-full h-8" />

              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>1 - Pain-free</span>
                <span>10 - Extreme</span>
              </div>
            </div>

            <div className="grid grid-cols-10 gap-1">
              {Array.from({ length: 10 }, (_, i) => (
                <div
                  key={i}
                  className={`h-6 rounded-sm transition-all ${
                    i < painLevel[0] ? (i < 3 ? "bg-green-400" : i < 6 ? "bg-yellow-400" : "bg-red-400") : "bg-muted"
                  }`}
                />
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Notes (optional)</label>
              <Textarea
                placeholder="Activities, medication, or other notes..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="min-h-[100px] text-base"
                rows={3}
              />
            </div>

            <Button onClick={handleSubmit} className="w-full h-12 text-base font-medium">
              Log Pain Level
            </Button>
          </CardContent>
        </Card>

        {entries.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-primary">{averagePain}</div>
                <div className="text-xs text-muted-foreground">Avg Pain</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-primary">{entries.length}</div>
                <div className="text-xs text-muted-foreground">Entries</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center text-lg font-bold">
                  {trend > 0 ? (
                    <TrendingUp className="h-4 w-4 text-red-500 mr-1" />
                  ) : trend < 0 ? (
                    <TrendingDown className="h-4 w-4 text-green-500 mr-1" />
                  ) : null}
                  <span className="text-primary">{Math.abs(trend) > 0 ? Math.abs(trend) : "—"}</span>
                </div>
                <div className="text-xs text-muted-foreground">Trend</div>
              </CardContent>
            </Card>
          </div>
        )}

        {chartData.length > 1 && (
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Pain Trend</CardTitle>
              <CardDescription className="text-sm">Last 10 entries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] -mx-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="time" className="text-xs fill-muted-foreground" tick={{ fontSize: 10 }} />
                    <YAxis domain={[1, 10]} className="text-xs fill-muted-foreground" tick={{ fontSize: 10 }} />
                    <Line
                      type="monotone"
                      dataKey="level"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 3 }}
                      activeDot={{ r: 5, fill: "hsl(var(--primary))" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        )}

        {entries.length > 0 && (
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Recent Entries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {entries.slice(0, 3).map((entry) => (
                  <div key={entry.id} className="p-3 rounded-lg border space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge className={getPainColor(entry.level)}>Level {entry.level}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {entry.timestamp.toLocaleDateString([], { month: "short", day: "numeric" })}{" "}
                        {entry.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    {entry.note && <p className="text-sm text-muted-foreground leading-relaxed">{entry.note}</p>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {entries.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Activity className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Start Tracking</h3>
              <p className="text-sm text-muted-foreground px-4">
                Log your first pain level to begin monitoring your recovery progress.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
