import Navbar from "@/components/Navbar"

export default function Home() {
 return (
  <div>
   <Navbar />

   <div className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
    
    <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
     Ali Ahmad
    </h1>

    <p className="mt-4 text-gray-400 text-lg">
     I build modern web applications using Next.js & TypeScript
    </p>

    <div className="flex gap-4 mt-6">
     <a href="/projects" className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700">
      View Projects
     </a>

     <a href="/contact" className="border border-gray-600 px-6 py-2 rounded-lg hover:bg-gray-800">
      Contact Me
     </a>
    </div>

   </div>
  </div>
 )
}