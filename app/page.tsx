"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Calendar, Clock, TrendingDown, TrendingUp, Activity } from "lucide-react"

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

  // Load entries from localStorage on mount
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

  // Save entries to localStorage whenever entries change
  useEffect(() => {
    localStorage.setItem("painEntries", JSON.stringify(entries))
  }, [entries])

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
    <div className="min-h-screen bg-background p-4 space-y-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Pain Tracker</h1>
          <p className="text-muted-foreground">Track your recovery progress with simple daily logging</p>
        </div>

        {/* Current Pain Level Input */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Current Pain Level
            </CardTitle>
            <CardDescription>Rate your pain from 1 (pain-free) to 10 (most pain you've ever had)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Pain Level Slider */}
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{painLevel[0]}</div>
                <Badge className={getPainColor(painLevel[0])}>{getPainDescription(painLevel[0])}</Badge>
              </div>

              <Slider value={painLevel} onValueChange={setPainLevel} max={10} min={1} step={1} className="w-full" />

              <div className="flex justify-between text-sm text-muted-foreground">
                <span>1 - Pain-free</span>
                <span>10 - Extreme pain</span>
              </div>
            </div>

            {/* Visual Pain Indicator */}
            <div className="grid grid-cols-10 gap-1 mt-4">
              {Array.from({ length: 10 }, (_, i) => (
                <div
                  key={i}
                  className={`h-8 rounded transition-all ${
                    i < painLevel[0] ? (i < 3 ? "bg-green-400" : i < 6 ? "bg-yellow-400" : "bg-red-400") : "bg-muted"
                  }`}
                />
              ))}
            </div>

            {/* Note Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Notes (optional)</label>
              <Textarea
                placeholder="Add any notes about your pain, activities, or medication..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="min-h-[80px]"
              />
            </div>

            {/* Submit Button */}
            <Button onClick={handleSubmit} className="w-full" size="lg">
              Log Pain Level
            </Button>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        {entries.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Average Pain</p>
                    <p className="text-2xl font-bold">{averagePain}</p>
                  </div>
                  <Activity className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Entries</p>
                    <p className="text-2xl font-bold">{entries.length}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Trend</p>
                    <p className="text-2xl font-bold flex items-center gap-1">
                      {trend > 0 ? (
                        <TrendingUp className="h-5 w-5 text-red-500" />
                      ) : trend < 0 ? (
                        <TrendingDown className="h-5 w-5 text-green-500" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                      {Math.abs(trend) > 0 ? Math.abs(trend) : "Stable"}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Pain Chart */}
        {chartData.length > 1 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Pain Trend</CardTitle>
              <CardDescription>Your pain levels over the last 10 entries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="time" className="text-xs fill-muted-foreground" />
                    <YAxis domain={[1, 10]} className="text-xs fill-muted-foreground" />
                    <Line
                      type="monotone"
                      dataKey="level"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Entries */}
        {entries.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Entries</CardTitle>
              <CardDescription>Your latest pain level recordings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {entries.slice(0, 5).map((entry) => (
                  <div key={entry.id} className="flex items-start justify-between p-3 rounded-lg border">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <Badge className={getPainColor(entry.level)}>Level {entry.level}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {entry.timestamp.toLocaleDateString()} at{" "}
                          {entry.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      {entry.note && <p className="text-sm text-muted-foreground mt-1">{entry.note}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {entries.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No entries yet</h3>
              <p className="text-muted-foreground">Start tracking your pain levels to see your recovery progress.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
