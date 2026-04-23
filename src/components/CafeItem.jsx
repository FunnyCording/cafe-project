// src/components/CafeItem.jsx
import { useNavigate } from "react-router-dom"
import { useContext } from "react"
import { CafeContext } from "../context/CafeContext"
import CafeCard from "./CafeCard"

function CafeItem({ cafe, highlight }) {
    const navigate = useNavigate();
    const { setSelectedCafe } = useContext(CafeContext);

    return (
        <div
            onClick={() => {
                setSelectedCafe(cafe);
                navigate(`/detail/${cafe.id}`);
            }}
            style={{
                position: "relative",
                border: highlight ? "2px solid gold" : "none",
                borderRadius: "16px",
            }}
        >
            {cafe.score > 0 && (
                <div
                    style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        background: "#ffcc00",
                        padding: "4px 8px",
                        borderRadius: "8px",
                        fontSize: "11px",
                        zIndex: 10,
                    }}
                >
                    ✨ 추천 ({cafe.score})
                </div>
            )}

            <CafeCard cafe={cafe} />
        </div>
    );
}   
export default CafeItem