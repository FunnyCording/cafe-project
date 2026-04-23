// src/components/CafeCard.jsx
function CafeCard({ cafe, liked, highlight, onToggleLike }) {
  return (
    <div
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        background: "white",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        marginBottom: "16px",
        cursor: "pointer",
        transition: "transform 0.15s ease",
        border: highlight ? "2px solid gold" : "none",
      }}
    >
      {/* 이미지 */}
      <div style={{ position: "relative" }}>
        <img
          src={cafe.image}
          alt={cafe.name}
          style={{
            width: "100%",
            height: "160px",
            objectFit: "cover",
          }}
        />

        {/* ❤️ 좋아요 버튼 */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleLike(cafe.id)
          }}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "white",
            borderRadius: "50%",
            border: "none",
            width: "36px",
            height: "36px",
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          {(liked?.[cafe.id] ?? false) ? "❤️" : "🤍"}
        </button>
      </div>

      {/* 내용 */}
      <div style={{ padding: "12px" }}>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "600",
            marginBottom: "4px",
          }}
        >
          {cafe.name}
        </h3>

        <p
          style={{
            fontSize: "14px",
            color: "#666",
            marginBottom: "8px",
          }}
        >
          📍 {cafe.location}
        </p>

        {/* 태그 */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {cafe.tags?.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "12px",
                background: "#f1f1f1",
                padding: "4px 8px",
                borderRadius: "8px",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CafeCard