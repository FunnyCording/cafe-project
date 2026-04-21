//... src/pages/Map.jsx
import { useEffect, useRef, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { CafeContext } from "../context/CafeContext"
import AppBar from "../components/AppBar"

function Map() {
    const { cafes, setCafes, selectedCafe } = useContext(CafeContext)
    const navigate = useNavigate()

    const mapRef = useRef(null)
    const markersRef = useRef([]) // ⭐ 여러 마커 관리

    // ✅ 지도 생성
    useEffect(() => {
        const map = new window.google.maps.Map(
            document.getElementById("map"),
            {
                center: { lat: 35.6895, lng: 139.6917 },
                zoom: 14,
            }
        )
        mapRef.current = map
    }, [])

    // ⭐ 카페 데이터 가져오기 (핵심)
    useEffect(() => {
        if (!mapRef.current) return

        const service = new window.google.maps.places.PlacesService(mapRef.current)

        service.nearbySearch(
            {
                location: { lat: 35.6895, lng: 139.6917 },
                radius: 1000,
                type: "cafe",
            },
            (results, status) => {
                if (status === window.google.maps.places.PlacesServiceStatus.OK) {

                    const mapped = results.map((place, i) => ({
                        id: i + 1,
                        name: place.name,
                        location: place.vicinity,
                        lat: place.geometry.location.lat(),
                        lng: place.geometry.location.lng(),
                        image: place.photos?.[0]?.getUrl() || "",
                    }))

                    setCafes(mapped) // ⭐ 핵심
                }
            }
        )
    }, [setCafes])

    // ✅ 전체 카페 마커
    useEffect(() => {
        if (!mapRef.current || cafes.length === 0) return

        // 👉 기존 마커 제거 (핵심)
        markersRef.current.forEach((m) => m.setMap(null))
        markersRef.current = []

        cafes.forEach((cafe) => {
            const marker = new window.google.maps.Marker({
                position: { lat: cafe.lat, lng: cafe.lng },
                map: mapRef.current,
                title: cafe.name,
            })

            marker.addListener("click", () => {
                navigate(`/detail/${cafe.id}`)
            })

            markersRef.current.push(marker)
        })
    }, [cafes, navigate])

    // ✅ 선택 카페로 이동
    useEffect(() => {
        if (!selectedCafe || !mapRef.current) return

        const position = {
            lat: selectedCafe.lat,
            lng: selectedCafe.lng,
        }

        mapRef.current.panTo(position)
    }, [selectedCafe])

    return (
        <div>
            <AppBar />

            <div
                id="map"
                style={{ width: "100%", height: "500px" }}
            />

            {/* ✅ 카드 UI (완전 정리된 버전) */}
            {selectedCafe && (
                <div
                    style={{
                        position: "absolute",
                        bottom: "20px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "white",
                        padding: "12px",
                        borderRadius: "16px",
                        width: "280px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    }}
                >
                    <img
                        src={selectedCafe.image}
                        style={{
                            width: "100%",
                            height: "120px",
                            objectFit: "cover",
                            borderRadius: "10px",
                            marginBottom: "8px",
                        }}
                    />

                    <h3 style={{ fontSize: "16px", marginBottom: "4px" }}>
                        {selectedCafe.name}
                    </h3>

                    <p style={{ fontSize: "14px", color: "#666" }}>
                        {selectedCafe.location}
                    </p>

                    <button
                        onClick={() =>
                            window.open(
                                `https://www.google.com/maps/search/?api=1&query=${selectedCafe.name}`
                            )
                        }
                        style={{
                            marginTop: "10px",
                            width: "100%",
                            padding: "8px",
                            borderRadius: "8px",
                            border: "none",
                            background: "#333",
                            color: "white",
                            cursor: "pointer",
                        }}
                    >
                        구글 지도에서 보기
                    </button>
                </div>
            )}
        </div>
    )
}

export default Map