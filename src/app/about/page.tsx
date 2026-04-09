import Navbar from "@/components/Navbar"

export default function About() {
 return (
  <div>
   <Navbar />

   <div className="max-w-4xl mx-auto py-10 px-5 text-center">
    
    <img
     src="/me.jpeg"
     alt="me"
     className="w-30 h-30 mx-auto rounded-full border-4 border-blue-500"
    />

    <h2 className="text-3xl font-bold mt-6">About Me</h2>

    <p className="text-gray-400 mt-4">
     Hi, I'm Ali Ahmad. I'm a passionate developer who builds modern
     websites using Next.js, TypeScript and Tailwind CSS.
    </p>

   </div>
  </div>
 )
}