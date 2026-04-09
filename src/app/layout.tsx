import "./globals.css"

export const metadata = {
 title: "Ali Ahmad Portfolio",
 description: "My personal portfolio website showcasing my projects and skills",
}

export default function RootLayout({
 children,
}: {
 children: React.ReactNode
}) {
 return (
  <html lang="en">
   <body className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen">

    {/* Main Container */}
    <main className="max-w-7xl mx-auto">
     {children}
    </main>

   </body>
  </html>
 )
}