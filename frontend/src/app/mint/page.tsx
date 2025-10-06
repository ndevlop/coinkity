"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function MintPage() {
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/mint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })

      if (!res.ok) throw new Error("API Error")
      alert("Token minted!")
      setName("") // پاک کردن فیلد بعد از mint
    } catch (error) {
      console.error("Mint failed:", error)
      alert("Failed to mint token")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-center">🎨 Mint Your Token</h1>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
        <input
          type="text"
          placeholder="Token Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Minting..." : "Mint"}
        </Button>
      </form>
    </main>
  )
}
