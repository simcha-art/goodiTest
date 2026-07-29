import express from "express";
import env from "dotenv/config"
import { errorHandler, logger } from "./middleware.js";
import soldiersRouter from "./routes/soldiers.js"
import budgetRouter from "./routes/budget.js"
const PORT = process.env.PORT

const app = express()

app.use(express.json())
app.use(logger)
app.use("/soldiers", soldiersRouter)
app.use("/budget", budgetRouter)

app.get("/health", (req, res, next) => {
    res.end("Server is on")
})









app.use(errorHandler)

app.listen(PORT, () => console.log(`Listening on port ${PORT}`))