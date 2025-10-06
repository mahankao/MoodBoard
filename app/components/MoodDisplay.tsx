import { FC } from "react";
import { moods, MoodKey } from "../moods";
import { motion } from "framer-motion";
import MoodDecor from "../decor/MoodDecor";


interface Props {
    mood: MoodKey;
    onBack: () => void;
}

const MoodDisplay: FC<Props> = ({ mood, onBack }) => {
    const { color, emoji, quote } = moods[mood];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-br ${color} text-white p-4 sm:p-8 `}
        >
            <MoodDecor mood={mood} />

            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
                className="text-[6rem] sm:text-[10rem] md:text-[14rem] lg:text-[16rem] mb-4 filter drop-shadow-lg select-none pointer-events-none -translate-y-20"
            >
                {emoji}
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold max-w-lg sm:max-w-xl md:max-w-2xl mb-6 -translate-y-22"
            >
                {quote}
            </motion.p>

            <button
                onClick={onBack}
                className="mt-4 px-6 py-3 sm:px-10 sm:py-5 md:px-12 md:py-6 bg-white/30 backdrop-blur-md rounded-full hover:bg-white/50 transition text-xl sm:text-2xl md:text-3xl -translate-y-22"
            >
                Change Mood
            </button>
        </motion.div>
    );
};

export default MoodDisplay;
