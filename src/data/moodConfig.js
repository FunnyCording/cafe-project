// src/data/moodConfig.js
export const moodConfig = {
  food: {
    emoji: "🍳",
    text: "맛있는 브런치 카페",
    filter: (cafe) => cafe.tags.includes("food"),
  },
  chat: {
    emoji: "🗣️",
    text: "수다 떨기 좋은 카페",
    filter: (cafe) => cafe.tags.includes("chat"),
  },
  focus: {
    emoji: "📚",
    text: "조용히 책 읽기 좋은 카페",
    filter: (cafe) => cafe.tags.includes("study") && cafe.tags.includes("focus"),
  },
  work: {
    emoji: "💻",
    text: "작업하기 좋은 카페 (콘센트 & 와이파이)",
    filter: (cafe) => cafe.tags.includes("work") && cafe.tags.includes("power"),
  },
  date: {
    emoji: "💑",
    text: "데이트하기 좋은 카페",
    filter: (cafe) => cafe.tags.includes("date"),
  },
  
  relaxing: {
    emoji: "🌿",
    text: "힐링하기 좋은 카페",
    filter: (cafe) => cafe.tags.includes("quiet") && cafe.tags.includes("relaxing"),
  },

};