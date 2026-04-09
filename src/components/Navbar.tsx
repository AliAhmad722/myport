import Link from "next/link"

export default function Navbar() {
 return (
  <div className="flex justify-between items-center p-5 border-b border-gray-800">
   <h1 className="text-2xl font-bold text-blue-500">Ali.dev</h1>

   <div className="flex gap-6">
    <Link href="/">Home</Link>
    <Link href="/about">About</Link>
    <Link href="/projects">Projects</Link>
    <Link href="/contact">Contact</Link>
   </div>
  </div>
 )
}