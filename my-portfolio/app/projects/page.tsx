import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">My Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProjectCard
          title="Portfolio Website"
          description="A personal portfolio built with Next.js and Tailwind CSS."
          image="/portfolio.jpg"
        />
        <ProjectCard
          title="Mobile App Prototype"
          description="A cross-platform app prototype using React Native."
          image="/mobile-app.jpg"
        />
        <ProjectCard
          title="API Integration Project"
          description="A project showcasing REST API integration and SSR."
          image="/api-project.jpg"
        />
      </div>
    </div>
  );
}
