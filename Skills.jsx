function Skills() {
  const skills = [
    { name: "React", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express.js", icon: "🚀" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Python", icon: "🐍" },
    { name: "JavaScript", icon: "✨" },
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "DSA", icon: "🔧" },
    { name: "GitHub", icon: "💻" },
    { name: "REST API", icon: "🔗" },
    { name: "SQL", icon: "🗄️" },
  ];

  return (
    <section id="skills" className="section skills-section">
      <h2>Skills & Technologies</h2>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-icon">{skill.icon}</span>
            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;