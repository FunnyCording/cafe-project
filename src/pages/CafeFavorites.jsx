// src/pages/CafeFavorites.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CafeList.css";
import CafeCard from "../components/CafeCard";
import AppBar from "../components/AppBar";

function CafeFavorites() {
    const navigate = useNavigate();

    // ✅ localStorage에서 초기값 바로 가져오기
    const liked = JSON.parse(localStorage.getItem("liked") || "{}");

    const [cafes, setCafes] = useState([]);
    const [loading, setLoading] = useState(true);

    // 카페 데이터 불러오기
    useEffect(() => {
        // ✅ API 연습
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                const mappedData = data.map((user) => ({
                    id: user.id,
                    name: user.name,
                    location: user.address.city, 
                    image: `https://picsum.photos/id/${user.id}/300/200`, 
                }));

                setCafes(mappedData);
                setLoading(false);
            });
    }, []);

    // liked한 카페만 필터링
    const favoriteCafes = cafes.filter((cafe) => liked[cafe.id]);

    return (
        <div>
            <AppBar /> {/* ⭐ 상단 앱 바 */} 

            { loading ? (
                <div style={{ padding: "20px" }}>Loading...</div>
            ) : (favoriteCafes.length === 0) ? (
                <div style={{ padding: "20px" }}>즐겨찾기한 카페가 없습니다.</div>
            ) : (
                <div style={{ padding: "20px" }}>
                    <div className="container">
                        {favoriteCafes.map((cafe) => (
                            <CafeCard
                                key={cafe.id}
                                cafe={cafe}
                                liked={liked}
                                onClick={() => navigate(`/cafe/${cafe.id}`)}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default CafeFavorites;