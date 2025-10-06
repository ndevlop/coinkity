"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Stats {
  totalTokens: number
  activeUsers: number
  topScore: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(`/api/dashboard`)
        if (!res.ok) throw new Error("API Error")
        const data: Stats = await res.json()
        setStats(data)
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error)
      }
    }

    fetchStats()
  }, [])

  if (!stats) return <p className="text-center p-6">Loading...</p>

  return (
    <main className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center">📊 Dashboard</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Tokens</CardTitle>
          </CardHeader>
          <CardContent>{stats.totalTokens}</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Users</CardTitle>
          </CardHeader>
          <CardContent>{stats.activeUsers}</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Token Score</CardTitle>
          </CardHeader>
          <CardContent>{stats.topScore}</CardContent>
        </Card>
      </div>
    </main>
  )
}
