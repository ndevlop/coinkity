"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

interface Token {
  id: number
  name: string
  symbol: string
  score: number
}

export default function TrustVotePage() {
  const [tokens, setTokens] = useState<Token[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchTokens() {
      try {
        const res = await fetch("/api/tokens")
        if (!res.ok) throw new Error("Failed to fetch tokens")
        const data: Token[] = await res.json()
        setTokens(data)
      } catch (err: any) {
        console.error(err)
        setError(err.message || "Unknown error")
      } finally {
        setLoading(false)
      }
    }
    fetchTokens()
  }, [])

  const handleVote = async (id: number, vote: "up" | "down") => {
    try {
      const res = await fetch(`/api/vote/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vote }),
      })
      if (!res.ok) throw new Error("Vote failed")
      alert(`Voted ${vote} for token ${id}`)
    } catch (err: any) {
      console.error(err)
      alert(err.message || "Error voting")
    }
  }

  if (loading) return <p>Loading tokens...</p>
  if (error) return <p className="text-red-500">Error: {error}</p>

  return (
    <main className="p-6 max-w-6xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-center">⭐ Trust Vote</h1>
      {tokens.map(t => (
        <div key={t.id} className="flex justify-between items-center border p-4 rounded">
          <span>{t.name} ({t.symbol}) - Score: {t.score}</span>
          <div className="space-x-2">
            <Button size="sm" onClick={() => handleVote(t.id, "up")}>👍</Button>
            <Button size="sm" onClick={() => handleVote(t.id, "down")}>👎</Button>
          </div>
        </div>
      ))}
    </main>
  )
}
