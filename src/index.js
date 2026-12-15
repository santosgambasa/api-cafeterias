import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { usersRouter } from "./routes/usersRouter.js"
import { connectMongoDb } from "./config/connectMongoDb.js"
import { cafesRouter } from "./routes/cafesRouter.js"
import { authMiddleware } from "./middleware/authMiddleware.js"
dotenv.config()

const PORT = process.env.PORT
const URI_DB = process.env.URI_DB

const app = express()
app.use(express.json())
app.use(cors())


app.get("/", (req, res) => {
  res.json({
    status: {
      ok: true,
      description: "All Systems Operational"
    }
  })
})
app.use("/users", usersRouter)
app.use("/cafes", authMiddleware, cafesRouter)

const errorMiddleware = (err, req, res, next) => {
  console.log(err)

  if (res.headersSent) return next(err)

  res.status(err.status || 500).json({ error: "Error interno del servidor" })
}

app.use(errorMiddleware)

app.listen(PORT, () => {
  connectMongoDb(URI_DB)
  console.log(`Servidor en escucha por el puerto http://localhost:${PORT}`)
})