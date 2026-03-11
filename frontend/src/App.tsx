import { useEffect, useState } from "react"

function App() {

  const [vehicles, setVehicles] = useState<any[]>([])

  const [model, setModel] = useState("")
  const [brand, setBrand] = useState("")
  const [year, setYear] = useState("")
  const [priceDay, setPriceDay] = useState("")

  const fetchVehicles = async () => {
    const res = await fetch("http://localhost:4000/vehicles")
    const data = await res.json()
    setVehicles(data)
  }

  useEffect(() => {
    fetchVehicles()
  }, [])

  const createVehicle = async (e: any) => {
    e.preventDefault()

    await fetch("http://localhost:4000/vehicles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        brand,
        year: Number(year),
        priceDay: Number(priceDay)
      })
    })

    setModel("")
    setBrand("")
    setYear("")
    setPriceDay("")

    fetchVehicles()
  }

  const rentVehicle = async (vehicleId: number) => {

    const clientId = prompt("Ingrese ID del cliente")
    const startDate = prompt("Fecha inicio (YYYY-MM-DD)")
    const endDate = prompt("Fecha fin (YYYY-MM-DD)")

    await fetch("http://localhost:4000/rentals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        vehicleId,
        clientId: Number(clientId),
        startDate,
        endDate
      })
    })

    fetchVehicles()
  }

  return (
    <div className="container">

      <h1 className="title">Sistema de Alquiler de Vehículos</h1>

      <div className="form-card">

        <h2>Registrar Vehículo</h2>

        <form onSubmit={createVehicle} className="vehicle-form">

          <input
            placeholder="Modelo"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          />

          <input
            placeholder="Marca"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />

          <input
            placeholder="Año"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />

          <input
            placeholder="Precio por día"
            value={priceDay}
            onChange={(e) => setPriceDay(e.target.value)}
          />

          <button type="submit" className="btn-primary">
            Guardar
          </button>

        </form>

      </div>

      <h2 className="catalog-title">Vehículos</h2>

      <div className="catalog">

        {vehicles.map((v: any) => (

          <div key={v.id} className="vehicle-card">

            <h3>{v.brand} {v.model}</h3>

            <p><strong>Año:</strong> {v.year}</p>

            <p><strong>Precio día:</strong> ${v.priceDay}</p>

            <p>
              <strong>Estado:</strong>
              <span className={v.status === "Disponible" ? "status-available" : "status-rented"}>
                {v.status}
              </span>
            </p>

            {v.status === "Disponible" ? (
              <button
                className="btn-rent"
                onClick={() => rentVehicle(v.id)}
              >
                Alquilar
              </button>
            ) : (
              <button className="btn-disabled">
                Alquilado
              </button>
            )}

          </div>

        ))}

      </div>

    </div>
  )
}

export default App