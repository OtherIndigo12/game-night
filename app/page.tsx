import Link from "next/link";

import Header from "@/components/Header";
import Counter from "@/components/Counter";


export default function Home() {
  return (
    <main>
      <Header />
      <Counter />
      <Link href="/rules" className="mt-15 flex justify-center text-center mt-5 font-bold bg-cyan-500  text-yellow-300 text-2xl border-1 rounded-xl w-fit mx-auto pt-2 pb-2 pr-5 pl-5">The Rules...</Link>
    </main>
  );
}

