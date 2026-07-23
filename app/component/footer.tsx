import Link from "next/link";

export default function Footer() {
    return (
      <div className="bg-gray-800 text-white p-4 text-center">
        <Link href="/blog/first">
        <button className="rounded bg-amber-200 text-black w-20 hover:bg-cyan-300"> Click Me </button>
        </Link>
        <p> My Website</p>
</div>
    );
  }