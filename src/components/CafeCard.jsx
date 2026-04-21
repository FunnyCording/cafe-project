//../components/CafeCard.jsx
import { useNavigate } from "react-router-dom";

function CafeCard({ cafe, liked, onToggleLike }) {
    const navigate = useNavigate();
    const tagLabels = {
        food: "🍳 브런치",
        chat: "🗣️ 수다",
        study: "📚 독서",
        work: "💻 작업",
        power: "🔌 콘센트",
        date: "💑 데이트",
    };

    if (!cafe) return null;

    return (
        <div 
        className="card"
            style={{ position: "relative" }}
        >
            <img 
                src={cafe.image} 
                className="image"
                onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/detail/${cafe.id}`);
                }}
                style={{ cursor: "pointer" }}
            />

            {/* ❤️ liked button */}    
            {onToggleLike && (
                <button
                    className={`heart ${liked[cafe.id] ? "liked" : ""}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(cafe.id);
                    }}

                    style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        background: "white",
                        border: "none",
                        borderRadius: "50%",
                        padding: "6px 8px",                   
                        fontSize: "16px",
                        cursor: "pointer"
                    }}
                >
                    {liked?.[cafe.id] ? "❤️" : "🤍"}
                </button>
            )}

            <div className="content">
                <div className="name">{cafe.name}</div>
                <div
                    className="location"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/map`, { state: { cafe } });
                    }}
                    style={{ cursor: "pointer" }}
                >
                    📍 {cafe.location}
                </div>
                <div style={{ marginTop: "6px" }}>
                {cafe.tags?.slice(0, 2).map((tag) => (
                    <span
                        key={tag}
                        style={{
                            fontSize: "12px",
                            background: "#eee",
                            padding: "2px 6px",
                            borderRadius: "6px",
                            marginRight: "4px",
                        }}
                    >
                        {tagLabels[tag]}
                    </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default CafeCard;
