//... src/context/CafeProvider.jsx
import { useState, useEffect } from "react"
import { CafeContext } from "./CafeContext"  // ⭐ 여기만 import

export function CafeProvider({ children }) {
    const [cafes, setCafes] = useState([])
    const [selectedCafe, setSelectedCafe] = useState(null)

    // ⭐ 여기 추가 (핵심)
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                const mappedData = data.map((user) => ({
                    id: user.id,
                    name: user.name,
                    location: user.address.city,
                    image: `https://picsum.photos/id/${user.id}/300/200`,
                    lat: 35.68 + user.id * 0.01,
                    lng: 139.76 + user.id * 0.01,
                }))

                setCafes(mappedData)
            })
    }, [])

    return (
        <CafeContext.Provider
            value={{
                cafes,
                setCafes,
                selectedCafe,
                setSelectedCafe,
            }}
        >
            {children}
        </CafeContext.Provider>
    )
}