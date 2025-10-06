const express = require("express")
const router = express.Router()

router.post("/", (req, res) => {
  const { name } = req.body
  // فقط Mock → اضافه شد به DB واقعی بعداً
  res.json({ message: `Token ${name} minted successfully!` })
})

module.exports = router
