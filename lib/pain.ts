export interface PainEntry {
  id: string
  level: number
  note: string
  timestamp: Date
}

export const getPainColor = (level: number) => {
  if (level <= 3) return "text-green-600 bg-green-50"
  if (level <= 6) return "text-yellow-600 bg-yellow-50"
  return "text-red-600 bg-red-50"
}

export const getPainDescription = (level: number) => {
  if (level === 1) return "Pain-free"
  if (level <= 3) return "Mild pain"
  if (level <= 6) return "Moderate pain"
  if (level <= 8) return "Severe pain"
  return "Extreme pain"
}

