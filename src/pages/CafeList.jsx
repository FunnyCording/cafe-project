// src/pages/CafeList.jsx
import "../styles/CafeList.css";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { CafeContext } from "../context/CafeContext"
import { useContext } from "react"

import CafeItem from "../components/CafeItem"
import CafeCard from "../components/CafeCard";
import AppBar from "../components/AppBar";

function CafeList() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("default");

    const { type } = useParams();
    const { cafes } = useContext(CafeContext)               //URL에서 값 받기
    const decodedType = decodeURIComponent(type || "");     //디코딩

    const [liked, setLiked] = useState(() => {
        const saved = localStorage.getItem("liked");
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem("liked", JSON.stringify(liked));
    }, [liked]);

    // mood → tags 매핑
    const moodTagMap = {
        food: ["food"],
        focus: ["study", "focus"],
        work: ["work", "power"],
        chat: ["chat"],
        date: ["date"],
        relaxing: ["quiet", "relaxing"],
    };

    // 검색 필터
    const filteredCafes = cafes.filter((cafe) =>
        cafe.name.toLowerCase().includes(search.toLowerCase())
    );

    // 선택된 mood 태그
    const selectedMoodTags = moodTagMap[decodedType] || [];

    console.log("decodedType:", decodedType)
    console.log("selectedMoodTags:", selectedMoodTags)
    console.log("cafe tags:", cafes[0]?.tags)

    // 점수 계산
    const getScore = (cafe) => {
        const tagScore = cafe.tags?.filter(tag => selectedMoodTags.includes(tag)).length || 0;
        const likeScore = liked[cafe.id] ? 2 : 0; // 좋아요 가중치

        console.log(`getScore - Cafe: ${cafe.name}, Tag Score: ${tagScore}, Like Score: ${likeScore}`)

        return (tagScore * 3) + likeScore; // 단순히 태그 매칭 수 + 좋아요 여부
    }

    // 전체 리스트 + 점수
    const scoredCafes = cafes.map((cafe) => ({
        ...cafe,
        score: getScore(cafe),
    }));

    // 정렬
    const sortedCafes = [...scoredCafes].sort((a, b) => b.score - a.score);

    // 🔥 TOP3
    const topCafes = sortedCafes.filter(c => c.score > 0).slice(0, 3);
    console.log("Top Cafes:", topCafes)

    // ✨ 추천 리스트 (TOP3 제외)
    const recommendCafes = sortedCafes.filter(
        c => c.score > 0 && !topCafes.includes(c)
    );

    // 📍 나머지
    const normalCafes = sortedCafes.filter(c => c.score === 0);

    return (
        <div>
            <AppBar /> {/* ⭐ 상단 앱 바 */}

            {cafes.length === 0 ? (
                <div style={{ padding: "20px" }}>로딩 중</div>
            ) : (
                <div style={{ padding: "20px" }}>
                    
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
                        <div style={{ padding: "20px" }}>

                            {/* 제목 */}
                            {decodedType && (
                                <h2 style={{ marginBottom: "16px" }}>
                                    ☕ "{decodedType}" 추천 카페
                                </h2>
                            )}

                            {/* 🔥 TOP 3 */}
                            {topCafes.length > 0 && (
                                <>
                                    <h3>🔥 오늘의 추천 TOP 3</h3>
                                    {topCafes.map((cafe) => (
                                        <CafeCard
                                            key={cafe.id}
                                            cafe={cafe}
                                            liked={liked}
                                            highlight
                                            onToggleLike={(id) =>
                                                setLiked((prev) => ({
                                                    ...prev,
                                                    [id]: !(prev?.[id] ?? false),
                                                }))
                                            }
                                        />
                                    ))}
                                </>
                            )}

                            {/* ✨ 추천 */}
                            {recommendCafes.length > 0 && (
                                <>
                                    <h3 style={{ marginTop: "20px" }}>✨ 추천 카페</h3>
                                    {recommendCafes.map((cafe) => (
                                        <CafeCard kkey={cafe.id}
                                            cafe={cafe}
                                            liked={liked}
                                            highlight={false}
                                            onToggleLike={(id) =>
                                                setLiked((prev) => ({
                                                    ...prev,
                                                    [id]: !(prev?.[id] ?? false),
                                                }))
                                            } 
                                        />
                                    ))}
                                </>
                            )}

                            {/* 📍 전체 */}
                            <h3 style={{ marginTop: "20px" }}>📍 전체 카페</h3>
                            {normalCafes.map((cafe) => (
                                <CafeCard 
                                    key={cafe.id}
                                    cafe={cafe}
                                    liked={liked}
                                    highlight={false}
                                    onToggleLike={(id) =>
                                        setLiked((prev) => ({
                                            ...prev,
                                            [id]: !(prev?.[id] ?? false),
                                        }))
                                    }
                                />
                            ))}

                        </div>
                    )}
                </div>
            )}
        </div >
    );
}
export default CafeList;