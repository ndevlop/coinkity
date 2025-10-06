const express = require("express")
const router = express.Router()
const { dashboardStats } = require("../utils/db")

router.get("/", (req, res) => {
  res.json(dashboardStats)
})

module.exports = router
