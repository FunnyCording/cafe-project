// src/pages/Mood.jsx          
import { useNavigate } from "react-router-dom";
import { moodConfig } from "../data/moodConfig";
import AppBar from "../components/AppBar";

function Mood() {
    const navigate = useNavigate();
    
    const moods = Object.entries(moodConfig).map(([type, config]) => ({
        type, 
        emoji: config.emoji,
        label: config.text,
    }));

    return (
        <div>
            <AppBar /> {/* ⭐ 상단 앱 바 */}
            <div style={{ padding: "20px", textAlign: "center" }}>
                <h2>오늘은 어떤 카페에 가고 싶어요?</h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)", // 2칸
                        gap: "20px",
                        marginTop: "30px",
                    }}
                >
                    {moods.map((mood) => (
                        <div
                            key={mood.type}
                            onClick={() => navigate(`/mood/${mood.type}`)}
                            
                            style={{
                                background: "#222",
                                padding: "20px",
                                borderRadius: "16px",
                                textAlign: "center",
                                cursor: "pointer",
                            }}
                        >
                            <div style={{ fontSize: "40px" }}>{mood.emoji}</div>
                            <div style={{ fontSize: "14px", marginTop: "10px" }}>
                                {mood.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Mood;