function Projects() {
  const projects = [
    {
      title: "AI Based Hostel Complaint Portal",
      description:
        "Smart complaint management system with AI chatbot support for hostel students.",
      
      github: "#",
      demo: "#",
    },
    {
      title: "Website Monitoring System",
      description:
        "Real-time website monitoring and incident detection platform with automated alerts.",
     
      github: "#",
      demo: "#",
    },
    {
      title: "AI Chatbot Application",
      description:
        "Intelligent chatbot with API integration and natural language interaction.",
      
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="section projects-section">
      <h2>Projects</h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span className="project-tech">
              {project.tech}
            </span>

            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="project-btn-outline"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;