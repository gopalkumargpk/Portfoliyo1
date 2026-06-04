import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          WELCOME TO MY PORTFOLIO 👋
        </span>

        <h1>
          Hi, I'm <br />
          <span>Gopal Kumar</span>
        </h1>

        <h2>AI/ML Engineer & MERN Stack Developer</h2>

        <p>
          Passionate AI/ML Engineer and MERN Stack Developer
          creating modern, user-friendly, and scalable web applications.
        </p>

        <div className="hero-buttons">
          <a
            href="https://github.com/gopalkumargpk"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            View GitHub
          </a>

          <a
            href="https://linkedin.com/in/gopal-kumar-4b3804280"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            Connect on LinkedIn
          </a>
        </div>

      
      </div>

      <div className="hero-image">
        <img
          src={profile}
          alt="Gopal Kumar"
          className="profile-img"
        />
      </div>
    </section>
  );
}

export default Hero;