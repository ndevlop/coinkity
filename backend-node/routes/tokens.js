const express = require("express")
const router = express.Router()
const { tokens } = require("../utils/db")

router.get("/", (req, res) => {
  res.json(tokens)
})

module.exports = router
