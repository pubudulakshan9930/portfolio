import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

const Projects = () => {
  return (
    <>
      <section id="projects" className="w-full bg-tranparent mt-6">
        <h1 className="text-2xl font-bold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-200">
          Projects
        </h1>
        <div
          id="project-card-container"
          className="grid grid-cols-1 gap-3 md:grid-cols-3 max-w-6xl mx-auto px-4 "
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  );
};
export default Projects;
