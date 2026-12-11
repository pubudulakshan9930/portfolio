const ProjectCard = ({ project }) => {
  return (
    <>
      <article
        id="project-card"
        className="w-full border rounded-md border-white/10  shadow-[0_0_15px_rgba(0,0,0,0.15)] appear "
      >
        <div id="card-container" className="bg-transparent">
          <div
            id="image-container"
            className="bg-sky-300 aspect-video overflow-hidden rounded-t-md"
          >
            <img
              src={project.image}
              alt="project-image"
              className=" block object-cover rounded-t-md w-full h-full"
            />
          </div>
          <div className="p-3 ">
            <div id="project-description">
              <h1 className="text-xl md:text-2xl font-semibold mb-2">
                {project.title}
              </h1>
              <p className="text-sm md:text-base">{project.description}</p>
            </div>
            <div
              id="technology-stack"
              className="flex flex-wrap gap-2 items-center py-4"
            >
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="px-1 py-1 bg-sky-400 rounded-md text-xs md:text-sm"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
};
export default ProjectCard;
