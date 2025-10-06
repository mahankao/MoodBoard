import { motion } from "framer-motion";
import { useMemo } from "react";

interface MoodDecorProps {
    mood: string;
}

const MoodDecor: React.FC<MoodDecorProps> = ({ mood }) => {
    const items = useMemo(() => Array.from({ length: 100 }), []);

    const decorMap: Record<string, { icon: string; color: string }> = {
        joy: { icon: "🌟", color: "text-yellow-300" },
        calm: { icon: "☁️", color: "text-blue-300" },
        sad: { icon: "💧", color: "text-slate-200" },
        energetic: { icon: "⚡", color: "text-yellow-400" },
        focus: { icon: "🟣", color: "text-indigo-300" },
        love: { icon: "❤️", color: "text-pink-400" },
        curiosity: { icon: "🔍", color: "text-blue-400" },
        motivation: { icon: "🔥", color: "text-orange-400" },
        relax: { icon: "🌸", color: "text-green-400" },
    };

    const { icon, color } = decorMap[mood] || { icon: "✨", color: "text-white" };

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
            {items.map((_, i) => {
                const startX = Math.random() * 100;
                const startY = Math.random() * 100;
                const size = 14 + Math.random() * 18;
                const duration = 8 + Math.random() * 6;
                const delay = Math.random() * duration;
                const drift = Math.random() * 30 - 7;

                return (
                    <motion.div
                        key={i}
                        initial={{
                            x: `${startX}vw`,
                            y: `${startY}vh`,
                        }}
                        animate={{
                            y: ["110vh", "-10vh"],
                            x: [
                                `${startX}vw`,
                                `${startX + drift}vw`,
                                `${startX - drift / 2}vw`,
                                `${startX}vw`,
                            ],
                        }}
                        transition={{
                            duration,
                            ease: "linear",
                            repeat: Infinity,
                            repeatType: "loop",
                            delay,
                        }}
                        className={`absolute ${color}`}
                        style={{
                            left: 0,
                            top: 0,
                            fontSize: `${size}px`,
                            opacity: 0.9,
                            transformOrigin: "center",
                        }}
                    >
                        {icon}
                    </motion.div>
                );
            })}
        </div>
    );
};

export default MoodDecor;
