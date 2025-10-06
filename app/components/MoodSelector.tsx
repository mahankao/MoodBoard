import { FC } from "react";
import { moods, MoodKey } from "../moods";
import { motion } from "framer-motion";

interface Props {
    onSelect: (mood: MoodKey) => void;
}

const MoodSelector: FC<Props> = ({ onSelect }) => {
    return (
        <div className="w-screen h-screen flex items-center justify-center bg-gray-200 p-4 sm:p-6 md:p-8">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 w-full max-w-5xl">
                {Object.entries(moods).map(([key, mood]) => (
                    <motion.div
                        key={key}
                        whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(0,0,0,0.3)" }}
                        className="cursor-pointer rounded-xl flex flex-col items-center justify-center
                                   bg-white p-4 sm:p-6 md:p-10 min-h-[80px] sm:min-h-[120px] md:min-h-[180px] lg:min-h-[220px]
                                   transition-all"
                        onClick={() => onSelect(key as MoodKey)}
                    >
                        <span className="mt-2 font-semibold capitalize text-base sm:text-lg md:text-2xl lg:text-3xl text-center">
                            {key}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MoodSelector;
