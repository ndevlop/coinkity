// Mock Data
const tokens = [
  { id: 1, name: "KittySwap", symbol: "KSW", price: 0.015, score: 87 },
  { id: 2, name: "MeowChain", symbol: "MEOW", price: 0.002, score: 72 },
  { id: 3, name: "PurrToken", symbol: "PURR", price: 0.045, score: 91 },
]

const users = [
  { id: 1, name: "Majid Nikbakhsh", email: "majid@example.com" },
  { id: 2, name: "Ali Reza", email: "ali@example.com" }
]

const dashboardStats = {
  totalTokens: tokens.length,
  activeUsers: users.length,
  topScore: Math.max(...tokens.map(t => t.score))
}

module.exports = { tokens, users, dashboardStats }
