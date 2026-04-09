interface Props {
 title: string
 image: string
 link: string
}

export default function ProjectCard({ title, image, link }: Props) {
 return (
  <a href={link} target="_blank">
   <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
    <img src={image} className="h-40 w-full object-cover" />
    <h2 className="p-3 font-semibold">{title}</h2>
   </div>
  </a>
 )
}