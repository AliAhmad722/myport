import Navbar from "@/components/Navbar"

export default function Contact() {
 return (
  <div>
   <Navbar />

   <div className="max-w-xl mx-auto py-10 px-5">
    
    <h2 className="text-3xl font-bold text-center">Contact Me</h2>

    <div className="mt-6 space-y-4 text-center">
     
     <a href="https://www.facebook.com/share/1GJXb2417L/" className="block text-blue-500">
      Facebook
     </a>

     <a href="https://github.com/AliAhmad722" className="block text-gray-300">
      GitHub
     </a>

     <a href="https://www.instagram.com/aliahmad72_?igsh=MWIwOXhqcHh5Nmx3eg==" className="block text-pink-500">
      Instagram
     </a>

    </div>

   </div>
  </div>
 )
}