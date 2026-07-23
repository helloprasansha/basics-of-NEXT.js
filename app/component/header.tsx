'use client'

import Link from "next/link";

export default function Header() {
    return (
      <div className="bg-blue-500 text-white p-4">
        <Link href="/About">
        <button className="rounded bg-amber-200 text-black w-20 hover:bg-cyan-300"> Click Me </button>


        </Link>
        <h1 className="text-2xl font-bold">My Website</h1>
      </div>
    );
  }