import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm px-6 py-4">
      <div className="max-w-5xl mx-auto flex justify-center items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Task Manager
        </Link>
      </div>
    </nav>
  );
}