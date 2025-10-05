export default function HeroSection() {
  return (
    <section id="heroSection" className="hero--section">
      <div className="hero--section--content--box">
        <div className="hero--section--content">
          <p className="section--title">Hey, I'm Joycee Dabhi</p>
          <h1 className="hero--section--title">
            <span className="hero--section--title--color">Full-Stack</span>
            <br />
            Developer
          </h1>
          <p className="hero--section-description">
            I build fast, clean, and accessible web apps using React/Angular on
            the front end and C#/.NET with SQL/MongoDB on the back end.
            <br />
            Comfortable with CI/CD (Git, Jenkins, Docker) and Agile/TDD—focused
            on shipping reliable features and great UX.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="hero--cta">
          <a className="btn btn-primary" href="#Contact">
            Get In Touch
          </a>
          <a
            className="btn btn-secondary"
            href="/Joycee-Dabhi-CV.pdf"
            download
            aria-label="Download my CV as PDF"
          >
            Download My CV
          </a>
        </div>
      </div>

      <div className="hero--section--img">
        <img
          src="./img/hero_img.png"
          alt="Joycee Dabhi portrait illustration"
        />
      </div>
    </section>
  );
}
