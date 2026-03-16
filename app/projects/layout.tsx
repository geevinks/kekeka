export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
    return (
      <div className="projects-layout">
          <h1>Проекты</h1>
          {children}
      </div>
    );
  }
  