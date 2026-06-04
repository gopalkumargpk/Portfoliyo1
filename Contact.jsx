import emailjs from "@emailjs/browser";

function Contact() {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_12pybhf",
        "template_tsi0iih",
        e.target,
        "I9ssy5ipBxeX0X-9l"
      )
      .then(() => {
        alert("Message Sent Successfully!");
        e.target.reset();
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message!");
      });
  };

  return (
    <section id="contact" className="section contact-section">
      <h2>Let's Connect</h2>

      <p className="contact-subtitle">
        Have a project, internship, or job opportunity?
        Feel free to reach out.
      </p>

      <div className="contact-container">

        {/* Contact Info */}
        <div className="contact-card">
          <h3>Contact Information</h3>

          <p>📧 gopalkumar0101@gmail.com</p>
          <p>📱 +91 6204421818</p>
          <p>📍 Dhanbad, India</p>

          <div className="social-links">
            <a
              href="https://github.com/gopalkumargpk"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/gopal-kumar-4b3804280"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={sendEmail}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;