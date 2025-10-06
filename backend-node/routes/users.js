const express = require("express")
const router = express.Router()
const { users } = require("../utils/db")

router.get("/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id)
  res.json(user || {})
})

module.exports = router
