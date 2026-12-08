import Link from "next/link";

const Rules = () => {
    console.log("Rules Page is Rendering")
    return (
        <main className="text-center ">
            <h1 className="mt-30 text-5xl font-bold text-yellow-300 font-bold">The Rules:</h1>
            <div className="text-cyan-400 font-semibold mt-5">
                <p>Rule 1: The Game Must Be Played in the Dark</p>
                <p>Rule 2: Use Flashlights to Tag Each Other</p>
                <p>Rule 3: Shining the Light on Someone Tags Them.</p>
                <p>Rule 4: Whoever is the last Tagged person loses</p>
            </div>

            <div className="mt-15">
                <Link className="text-yellow-300 bg-cyan-500 font-bold text-xl border-1 rounded-xl pt-2 pb-2 pl-5 pr-5" href="/">Back to Main Page</Link>
            </div>
        </main>
    )
}

export default Rules