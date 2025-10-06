export const moods = {
    joy: {
        color: "from-red-200 to-yellow-500",
        emoji: "😄",
        quote: "Happiness is not by chance, but by choice."
    },
    calm: {
        color: "from-blue-200 to-purple-300",
        emoji: "🧘",
        quote: "Peace comes from within."
    },
    sad: {
        color: "from-slate-400 to-gray-600",
        emoji: "😢",
        quote: "Even the darkest night will end and the sun will rise."
    },
    energetic: {
        color: "from-pink-400 to-red-500",
        emoji: "⚡",
        quote: "Energy flows where attention goes."
    },
    focus: {
        color: "from-purple-400 to-indigo-600",
        emoji: "🎯",
        quote: "Focus on being productive instead of busy."
    },
    love: {
        color: "from-pink-300 to-red-400",
        emoji: "❤️",
        quote: "Love yourself first, and everything else falls into line."
    },
    curiosity: {
        color: "from-teal-300 to-blue-500",
        emoji: "🧐",
        quote: "Stay curious, and keep learning."
    },
    motivation: {
        color: "from-orange-300 to-red-400",
        emoji: "💪",
        quote: "Push yourself, because no one else is going to do it for you."
    },
    relax: {
        color: "from-green-200 to-green-400",
        emoji: "🌿",
        quote: "Take it easy, and let life flow."
    }
} as const;

export type MoodKey = keyof typeof moods;
