'use client'

import { useState } from "react";
import MoodSelector from "./components/MoodSelector";
import MoodDisplay from "./components/MoodDisplay";
import { MoodKey } from "./moods";

function App() {
    const [selectedMood, setSelectedMood] = useState<MoodKey | null>(null);

    return (
        <div className="w-screen h-screen flex flex-col items-center justify-center bg-gray-200 relative">
            {!selectedMood && (
                <h1 className="absolute top-4 left-1/2 -translate-x-1/2
                       text-black text-3xl sm:text-5xl md:text-6xl font-bold
                       bg-transparent bg-opacity-60 px-4 sm:px-6 py-2 rounded-lg text-center">
                    Choose your mood today!
                </h1>
            )}

            {selectedMood ? (
                <MoodDisplay mood={selectedMood} onBack={() => setSelectedMood(null)} />
            ) : (
                <MoodSelector onSelect={(mood) => setSelectedMood(mood)} />
            )}
        </div>

    );
}

export default App;
