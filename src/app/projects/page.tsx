import Navbar from "@/components/Navbar"
import ProjectCard from "@/components/ProjectCard"

const projects = [
 {
  title: "Alyy Gpt",
  image: "/alyy.jpeg",
  link: "https://alyy-nine.vercel.app/",
 },
 {
  title: "Amazon Clone",
  image: "/clone.png",
  link: "https://well4.vercel.app/#",
 },
 {
  title: "MY Store",
  image: "/1st.png",
  link: "https://sir-fawn.vercel.app/",
 },
 {
  title: "Contact App",
  image: "/p4.png",
  link: "https://yourlink.com",
 },
]

export default function Projects() {
 return (
  <div>
   <Navbar />

   <div className="p-2 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto py-8">
    {projects.map((p, i) => (
     <ProjectCard key={i} {...p} />
    ))}
   </div>
  </div>
 )
}