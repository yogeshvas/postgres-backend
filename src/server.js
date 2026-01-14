import express from "express"
import dotenv from "dotenv"

// routes import 
import movieRoutes from "./routes/movieRoutes.js"
import { connectDB, disconnectDB     } from "../config/db.js"

dotenv.config()
connectDB()
const app = express()

app.use("/movies", movieRoutes)

const PORT = 8080
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})


process.on("uncaughtRejection", (err) => {
    console.log(err)
    disconnectDB()
    process.exit(1)
})
process.on("uncaughtException", (err) => {
    console.log(err)
    disconnectDB()
    process.exit(1)
})

process.on("SIGTERM", () => {
    disconnectDB()
    process.exit(0)
})
