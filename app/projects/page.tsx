import Link from "next/link";

const projects = [
  { id: "p1", title: "Проект 1" },
  { id: "p2", title: "Проект 2" },
  { id: "p3", title: "Проект 3" },
];

export default function ProjectsPage() {
  return (
    <div className="projects-list">
      <h2>проекты</h2>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <Link href={`/projects/${project.id}`}>
              {project.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
