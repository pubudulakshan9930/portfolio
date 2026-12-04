const Skills = () => {
  const techStack = [
    "React.JS",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Flutter",
    "Node.JS",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "MongoDB",
    "Git/GitHub",
    "Axios",
  ];
  return (
    <>
      <section id="skills" className="w-full bg-slate-950 py-10 mt-4">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="technologies-font text-center text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-200">
            Technologies I Worked
          </h1>
          {/* <FontAwesomeIcon icon={byPrefixAndName.fab["facebook-f"]} /> */}

          <div className="marquee-container mt-4">
            <div className="marquee-track">
              {/* First set of skills */}
              <div className="marquee-group">
                {techStack.map((skill) => (
                  <span
                    key={skill}
                    className="px-6 py-3
                           text-lg font-medium text-white
                            "
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Duplicate set for seamless animation */}
              <div className="marquee-group" aria-hidden="true">
                {techStack.map((skill) => (
                  <span
                    key={skill}
                    className=" px-6 py-3
                           text-lg font-medium text-white-900
                          "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Skills;
