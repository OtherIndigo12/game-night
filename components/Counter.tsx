"use client"

import { useEffect, useState } from "react";

const Counter = () => {
    console.log("Count is Rendering")

    let [p1Count, setStateCount] = useState(0);
    let [p2Count, setStateCount2] = useState(0);

    const handleClick = () => {
        setStateCount(p1Count + 1);
        console.log("Player Count 1 Rendering");
    }

    const handleClick2 = () => {
        setStateCount2(p2Count + 1);
        console.log("Player Count 2 Rendering");
    }

    const resetClick = () => {
        setStateCount(p1Count = 0);
        setStateCount2(p2Count = 0);
        console.log("Reset Count Rendering");
    }

    useEffect(() => {
        console.log("Player One has Scored. New Point Count is:", p1Count);
    }, [p1Count]);

    useEffect(() => {
        console.log("Player Two has Scored. New Point Count is:", p2Count);
    }, [p2Count]);

    return (
        <div className="mt-10 flex lg:flex-row flex-col justify-center items-center gap-10">
            <div className="text-center">
                <p className="text-2xl font-bold text-yellow-300">Player 1: {p1Count}</p>
                <button onClick={handleClick} className="mt-3 border-1 rounded-xl pt-2 pb-2 pl-6 pr-6 bg-lime-500 text-white border-gray-300">Add Point!</button>
            </div>

            <div className="text-center font-bold">
                <p className="text-2xl text-yellow-300" >Player 2: {p2Count}</p>
                <button onClick={handleClick2} className="mt-3 border-1 rounded-xl pt-2 pb-2 pl-6 pr-6 bg-lime-500 text-white border-gray-300">Add Point!</button>
            </div>

            <div className="font-bold">
                 <p className="text-2xl text-yellow-300">Reset Count</p>
                 <button onClick={resetClick} className="ml-5 mt-3 border-1 rounded-xl pt-2 pb-2 pl-6 pr-6 bg-yellow-500 text-white border-gray-300">Reset</button>
            </div>
        </div>
    )
        
}

export default Counter