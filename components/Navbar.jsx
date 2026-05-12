import Link from "next/link";

export default function Navbar() {
      return (
            <nav className="flex justify-between items-center px-10 py-5 border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
                  {/* Logo */}
                  <h1 className="text-2xl font-bold tracking-tight">
                        Agent1
                  </h1>

                  {/* Link */}
                  <div className="flex gap-8 text-sm font-medium">
                        <Link href="/" className="hover:text-black text-gray-600">
                              Home
                        </Link>
                        <Link href="/properties" className="hover:text-black text-gray-600">
                        Properties
                        </Link>
                  </div>

                  {/* CTA Button */}
                  <button className="bg-black text-white px-4 py-2 rounded-full text-sm hover:opacity-80 transition">
                        List Property
                  </button>
            </nav>
      )
}