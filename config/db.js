import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "info", "warn", "error"] : ["error"],
})


const connectDB = async () => {
    try {
        await prisma.$connect()
        console.log("Database connected")
    } catch (error) {
        console.log(error)
    }
}

const disconnectDB = async () => {
    try {
        await prisma.$disconnect()
        console.log("Database disconnected")
    } catch (error) {
        console.log(error)
    }
}

export { prisma,connectDB, disconnectDB }
