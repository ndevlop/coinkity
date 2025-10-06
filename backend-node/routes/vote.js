const express = require("express")
const router = express.Router()
const { tokens } = require("../utils/db")

router.post("/:id", (req, res) => {
  const { vote } = req.body
  const token = tokens.find(t => t.id == req.params.id)
  if (!token) return res.status(404).json({ message: "Token not found" })

  if (vote === "up") token.score += 1
  if (vote === "down") token.score -= 1

  res.json({ id: token.id, newScore: token.score })
})

module.exports = router
