"use client"

import { useEffect } from "react";

export default function Header() {
    console.log("Header Rendering");

    useEffect(() => {
        console.log("Scoreboard Mounted");
    }, []);

    return <div className="text-center">
        <h1 className="mt-30 lg:text-3xl text-2xl font-bold text-cyan-400">Game Night</h1>
        <h2 className="lg:text-6xl text-5xl font-bold text-yellow-300">Flashlight Tag!</h2>
        <p className="mt-3 font-semibold text-white">Tag, but Cooler</p>
    </div>
    
    
}