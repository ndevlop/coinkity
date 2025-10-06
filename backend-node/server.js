const express = require("express")
const cors = require("cors")

const tokenRoutes = require("./routes/tokens")
const userRoutes = require("./routes/users")
const dashboardRoutes = require("./routes/dashboard")
const mintRoutes = require("./routes/mint")
const voteRoutes = require("./routes/vote")

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/tokens", tokenRoutes)
app.use("/api/users", userRoutes)
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/mint", mintRoutes)
app.use("/api/vote", voteRoutes)

const PORT = 5000
app.listen(PORT, () => console.log(`Node API running on http://localhost:${PORT}`))
