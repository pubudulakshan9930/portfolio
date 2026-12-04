import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

const Projects = () => {
  return (
    <>
      <section id="projects" className="w-full bg-tranparent mt-6">
        <div
          id="project-card-container"
          className="grid grid-cols-1 gap-3 md:grid-cols-3 max-w-6xl mx-auto px-4 "
        >
          <h1 className="text-2xl text-center">Projects</h1>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  );
};
export default Projects;
