"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, TrendingUp } from "lucide-react"

interface Token {
  id: number
  name: string
  symbol: string
  score: number
  price: number
}

export default function ExplorePage() {
  const [tokens, setTokens] = useState<Token[]>([])

  useEffect(() => {
    async function fetchTokens() {
      try {
        const res = await fetch(`/api/tokens`)
        if (!res.ok) throw new Error("API Error")
        const data: Token[] = await res.json()
        setTokens(data)
      } catch (error) {
        console.error("Failed to fetch tokens:", error)
      }
    }
    fetchTokens()
  }, [])

  return (
    <main className="p-6 space-y-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center">🔍 Explore Tokens</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {tokens.map((t) => (
          <Card key={t.id} className="hover:shadow-lg transition">
            <CardHeader className="flex items-center justify-between">
              <CardTitle>{t.name}</CardTitle>
              <Star className="w-5 h-5 text-yellow-500" />
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">Symbol: {t.symbol}</p>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-500" /> Trust Score: {t.score}%
              </p>
              <p className="text-sm text-muted-foreground">Price: ${t.price}</p>
              <Button variant="secondary" size="sm" className="mt-2 w-full">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
