"use client"

import Link from "next/link"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { TrendingUp, Star, Menu } from "lucide-react"
import { Drawer, DrawerContent } from "@/components/ui/drawer"

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const tokens = [
    { name: "KittySwap", symbol: "KSW", price: "$0.015", score: 87 },
    { name: "MeowChain", symbol: "MEOW", price: "$0.002", score: 72 },
    { name: "PurrToken", symbol: "PURR", price: "$0.045", score: 91 },
  ]

  const navLinks = [
    { name: "Explore", href: "/explore" },
    { name: "Mint Token", href: "/mint" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "TrustVote", href: "/trustvote" },
    { name: "Profile", href: "/profile" },
  ]

  return (
    <main className="p-6 space-y-12 max-w-7xl mx-auto">
      {/* Header / Navigation */}
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-extrabold">🐱 CoinKity</h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-4">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <Button variant="ghost">{link.name}</Button>
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <Button onClick={() => setDrawerOpen(true)}>
            <Menu className="w-5 h-5" />
          </Button>
          <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerContent className="space-y-4 p-4">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} onClick={() => setDrawerOpen(false)}>
                  <Button variant="ghost" className="w-full">{link.name}</Button>
                </Link>
              ))}
            </DrawerContent>
          </Drawer>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold">🐱 Welcome to CoinKity</h1>
        <p className="text-muted-foreground text-lg">
          Discover tomorrow’s coins today!
        </p>

        <div className="flex justify-center flex-wrap gap-4 mt-6">
          <Link href="/mint">
            <Button>🚀 Submit Your Token</Button>
          </Link>
        </div>
      </section>

      {/* Carousel Section */}
      <section>
        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            <CarouselItem>
              <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                <CardHeader>
                  <CardTitle>🔥 Trending Now</CardTitle>
                </CardHeader>
                <CardContent>
                  Be early on the hottest meme + utility coins of 2025.
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem>
              <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                <CardHeader>
                  <CardTitle>💎 CoinKity Pro</CardTitle>
                </CardHeader>
                <CardContent>
                  Unlock VIP access to early token listings & analytics.
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      {/* Featured Tokens */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-center">Featured Tokens</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tokens.map((t, i) => (
            <Card key={i} className="hover:shadow-lg transition">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>
                  {t.name} ({t.symbol})
                </CardTitle>
                <Star className="w-5 h-5 text-yellow-500" />
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-lg">Price: {t.price}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-green-500" /> Trust Score:{" "}
                  {t.score}%
                </p>
                <Link href="/explore">
                  <Button variant="secondary" size="sm" className="mt-2 w-full">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="text-center mt-12 space-y-4">
        <p className="text-muted-foreground">
          Join the CoinKity community & start discovering new tokens today!
        </p>
        <Link href="/mint">
          <Button size="lg">Mint Your First Token 🚀</Button>
        </Link>
      </footer>
    </main>
  )
}
