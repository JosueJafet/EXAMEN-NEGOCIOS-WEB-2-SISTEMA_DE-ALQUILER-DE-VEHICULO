import express from "express"
import cors from "cors"
import { PrismaClient } from "@prisma/client"

const app = express()
const prisma = new PrismaClient()

app.use(cors())
app.use(express.json())

// Ruta de prueba
app.get("/", (req, res) => {
 res.send("API funcionando")
})

/* ---------------- VEHICLES ---------------- */

// Crear vehículo
app.post("/vehicles", async (req, res) => {

 const { model, brand, year, priceDay } = req.body

 const vehicle = await prisma.vehicle.create({
  data: {
   model,
   brand,
   year,
   priceDay
  }
 })

 res.json(vehicle)

})

// Obtener TODOS los vehículos (disponibles y alquilados)
app.get("/vehicles", async (req, res) => {

 const vehicles = await prisma.vehicle.findMany()

 res.json(vehicles)

})

/* ---------------- CLIENTS ---------------- */

// Crear cliente
app.post("/clients", async (req, res) => {

 const { name, phone, email, license } = req.body

 const client = await prisma.client.create({
  data: {
   name,
   phone,
   email,
   license
  }
 })

 res.json(client)

})

// Obtener clientes
app.get("/clients", async (req, res) => {

 const clients = await prisma.client.findMany()

 res.json(clients)

})

/* ---------------- RENTALS ---------------- */

app.post("/rentals", async (req, res) => {

 const { vehicleId, clientId, startDate, endDate } = req.body

 const vehicle = await prisma.vehicle.findUnique({
  where: { id: vehicleId }
 })

 if (!vehicle) {
  return res.status(404).json({ error: "Vehículo no encontrado" })
 }

 if (vehicle.status === "Alquilado") {
  return res.status(400).json({ error: "Vehículo ya está alquilado" })
 }

 const days =
  (new Date(endDate).getTime() - new Date(startDate).getTime()) /
  (1000 * 60 * 60 * 24)

 const total = days * vehicle.priceDay

 const rental = await prisma.rental.create({
  data: {
   vehicleId,
   clientId,
   startDate: new Date(startDate),
   endDate: new Date(endDate),
   totalPaid: total
  }
 })

 await prisma.vehicle.update({
  where: { id: vehicleId },
  data: { status: "Alquilado" }
 })

 res.json(rental)

})

app.listen(4000, () => {
 console.log("Servidor corriendo en puerto 4000")
})