//... src/pages/CafeDetail.jsx
import { useParams } from "react-router-dom"
import { useContext } from "react"
import { CafeContext } from "../context/CafeContext"
import AppBar from "../components/AppBar"

function CafeDetail() {
  const { id } = useParams()
  const { cafes } = useContext(CafeContext)

  const cafe = cafes.find((c) => c.id === Number(id))

  if (!cafe) return <div>데이터 없음</div>

  return (
    <div>
      <AppBar />

      <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
        <img
          src={cafe.image}
          style={{
            width: "100%",
            borderRadius: "16px",
            objectFit: "cover",
          }}
        />

        <h1 style={{ marginTop: "16px" }}>{cafe.name}</h1>

        <p style={{ color: "gray" }}>📍 {cafe.location}</p>
      </div>
    </div>
  )
}

export default CafeDetail