// src/pages/CafeList.jsx
import "../styles/CafeList.css";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useParams } from "react-router-dom";
import { moodConfig } from "../data/moodConfig";

import { CafeContext } from "../context/CafeContext"
import { useContext } from "react"

import CafeCard from "../components/CafeCard";
import AppBar from "../components/AppBar";

function CafeList() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("default");

    const { type } = useParams();                           //URL에서 값 받기
    const decodedType = decodeURIComponent(type || "");     //디코딩
    const config = moodConfig[decodedType];                 //config에서 필터 함수 가져오기   

    const [liked, setLiked] = useState(() => {
        const saved = localStorage.getItem("liked");
        return saved ? JSON.parse(saved) : {};
    });

    const { cafes, setSelectedCafe } = useContext(CafeContext)

    useEffect(() => {
        localStorage.setItem("liked", JSON.stringify(liked));
    }, [liked]);

    // ✅ 필터는 return 밖에서
    const filteredCafes = cafes.filter((cafe) => {
        if (!decodedType) {
            return cafe.name.toLowerCase().includes(search.toLowerCase());
        }

        return config ? config.filter(cafe) : true;
    });

    let sortedCafes = [...filteredCafes];

    if (sort === "name") {
        sortedCafes.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "liked") {
        sortedCafes.sort((a, b) => (liked[b.id] ? 1 : 0) - (liked[a.id] ? 1 : 0));
    }

    return (
        <div>
            <AppBar /> {/* ⭐ 상단 앱 바 */}

            {cafes.length === 0 ? (
                <div style={{ padding: "20px" }}>로딩 중</div>
            ) : (

                <div style={{ padding: "20px" }}>
                    {/* ⭐ 추천 설명 */}
                    {config && (
                        <h3 style={{ marginBottom: "10px" }}>
                            {config.emoji} {config.text}
                        </h3>
                    )}

                    {/* ⭐ 오늘 기분으로 추천받기 */}
                    <button
                        onClick={() => navigate("/mood/")}
                        style={{
                            background: "#333",
                            color: "white",
                            padding: "30px",
                            borderRadius: "16px",
                            textAlign: "center",
                            fontSize: "18px",
                            marginBottom: "20px",
                            cursor: "pointer"
                        }}
                    >
                        오늘 기분으로 추천받기 ☕️
                    </button>

                    {/* ⭐ input 전용 wrapper */}
                    <div style={{ position: "relative" }}>
                        {/* 🔍 아이콘 */}
                        <span
                            style={{
                                position: "absolute",
                                left: "10px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                fontSize: "14px",
                                color: "#888",
                            }}
                        >
                            🔍
                        </span>

                        {/* ✅ input은 return 안 */}
                        <input
                            type="text"
                            placeholder="카페 검색..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "10px 10px 10px 32px", // ⭐ 아이콘 자리 확보 왼쪽 패딩 중요 
                                borderRadius: "10px",
                                border: "1px solid #ddd",
                                boxSizing: "border-box",
                                outline: "none", // 기본 파란 테두리 제거
                            }}
                        />

                        {/* ❌ 버튼 */}
                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    border: "none",
                                    backgroundColor: "transparent",
                                    cursor: "pointer",
                                    fontSize: "16px",
                                }}
                            >
                                ❌
                            </button>
                        )}
                    </div>

                    {/* select */}
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        style={{
                            marginTop: "10px",
                            width: "100%",
                            padding: "8px",
                            borderRadius: "8px",
                        }}
                    >
                        <option value="default">기본순...</option>
                        <option value="name">이름순...</option>
                        <option value="liked">좋아요순...</option>
                    </select>

                    {/* 리스트 */}
                    {search && filteredCafes.length === 0 ? (
                        <div style={{ padding: "20px" }}>검색 결과 없음</div>
                    ) : (
                        <div className="container">
                            {sortedCafes.map((cafe) => (
                                <div
                                    key={cafe.id}
                                    onClick={() => {
                                        setSelectedCafe(cafe)   // ⭐ 핵심
                                        navigate(`/detail/${cafe.id}`)
                                    }}
                                >
                                    <CafeCard
                                        key={cafe.id}
                                        cafe={cafe}
                                        liked={liked}
                                        onToggleLike={(id) =>
                                            setLiked({
                                                ...liked,
                                                [id]: !liked[id],
                                            })
                                        }
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div >
    );
}
export default CafeList;