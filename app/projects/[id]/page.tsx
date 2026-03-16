import Image from "next/image";
const projects = [
    { id: "p1", title: "Проект 1", description: "Первый учебный проект", imgg: "/image/klu.jpg" },
    { id: "p2", title: "Проект 2", description: "Второй учебный проект", imgg: "/image/kot.jpg" },
    { id: "p3", title: "Проект 3", description: "Третий учебный проект", imgg: "/image/kon.jpg" },
  ];
  
  export default function ProjectPage({ params }: { params: { id: string } }) {
    const project = projects.find(p => p.id === params.id);
    
    if (!project) {
      return <div>Проект не найден</div>;
    }
    return (
      <div className="project-detail">
        <h2>{project.title}</h2>
        <p>ID: {params.id}</p>
        <p>Описание: {project.description}</p>
        <Image
    src={project.imgg}
    width={200}
    height={200}
    alt=""
  />
  <a href="/projects" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue600 transition">
 подробнее
</a>
      </div>

      
    );
  }
  