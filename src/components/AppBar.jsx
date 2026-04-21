import { useNavigate } from "react-router-dom";

function AppBar() {
    const navigate = useNavigate();

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 20px",
                borderBottom: "1px solid #eee",
                position: "sticky",
                top: 0,
                background: "white",
                zIndex: 10,
            }}
        >
            {/* 홈 */}
            <div
                onClick={() => navigate("/")}
                style={{
                    fontWeight: "bold",
                    fontSize: "18px",
                    cursor: "pointer"
                }}
            >
                ☕ Cafe App
            </div>

            {/* 즐겨찾기 */}
            <div
                onClick={() => navigate("/favorites")}
                style={{
                    fontSize: "20px",
                    cursor: "pointer"
                }}
            >
                ❤️
            </div>
        </div>
    );
}

export default AppBar;