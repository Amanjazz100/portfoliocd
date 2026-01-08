import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

// --- All Styles ---
// This injects all the necessary CSS directly into the page.
const portfolioStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');
    :root { --bg-color: #121212; --primary-color: #1a1a1a; --secondary-color: #242424; --accent-color: #bb86fc; --text-color: #e0e0e0; --text-secondary: #a0a0a0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Poppins', sans-serif; background-color: var(--bg-color); color: var(--text-color); line-height: 1.6; }
    .App { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
    section { padding: 6rem 0; border-bottom: 1px solid var(--secondary-color); }
    h1, h2, h3 { font-weight: 600; color: var(--accent-color); }
    h2 { font-size: 2.5rem; margin-bottom: 2rem; text-align: center; }
    .header { position: fixed; top: 0; left: 0; width: 100%; padding: 1rem 5%; background: rgba(18, 18, 18, 0.8); backdrop-filter: blur(10px); z-index: 100; display: flex; justify-content: space-between; align-items: center; }
    .header-logo { font-size: 1.5rem; font-weight: 700; color: var(--accent-color); text-decoration: none; }
    .header-nav a { color: var(--text-color); text-decoration: none; margin-left: 2rem; font-weight: 400; transition: color 0.3s ease; }
    .header-nav a:hover { color: var(--accent-color); }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
    .hero h1 { font-size: 4rem; margin-bottom: 0.5rem; color: #fff; }
    .hero .subtitle { font-size: 1.5rem; color: var(--accent-color); margin-bottom: 2rem; }
    .hero .links a { color: var(--text-color); margin: 0 1rem; font-size: 1.5rem; transition: color 0.3s ease; }
    .hero .links a:hover { color: var(--accent-color); }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; }
    .project-card { background: var(--primary-color); border-radius: 10px; overflow: hidden; border: 1px solid var(--secondary-color); padding: 1.5rem; transition: transform 0.3s ease, box-shadow 0.3s ease; }
    .project-card:hover { transform: translateY(-10px); box-shadow: 0 10px 20px rgba(0,0,0,0.2); }
    .project-card h3 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    .project-card .role { color: var(--accent-color); font-style: italic; margin-bottom: 1rem; }
    .project-card p { color: var(--text-secondary); margin-bottom: 1.5rem; }
    .project-card .live-link { display: inline-block; background: var(--accent-color); color: var(--bg-color); padding: 0.5rem 1rem; border-radius: 5px; text-decoration: none; font-weight: 600; transition: background-color 0.3s ease; }
    .project-card .live-link:hover { background: #a966fa; }
    .skills-container { display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem; }
    .skill-tag { background: var(--primary-color); border: 1px solid var(--accent-color); color: var(--accent-color); padding: 0.75rem 1.5rem; border-radius: 25px; font-size: 1rem; font-weight: 600; }
    .experience, .contact { text-align: center; }
    .experience-item p, .contact p { color: var(--text-secondary); font-size: 1.1rem; }
    .contact-links a { color: var(--accent-color); margin: 0 1rem; font-size: 2rem; transition: color 0.3s ease; }
    .contact-links a:hover { color: #fff; }
`;

// --- All Components ---

const Header = () => (
  <motion.header className="header" initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
    <a href="#home" className="header-logo">AJ.</a>
    <nav className="header-nav">
      <a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
    </nav>
  </motion.header>
);

const Hero = () => {
    const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.3 } } };
    const item = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.5 } } };
    return(
        <section id="home" className="hero">
            <motion.div variants={container} initial="hidden" animate="show">
                <motion.h1 variants={item}>Aman Jaiswal</motion.h1>
                <motion.p variants={item} className="subtitle">MERN Stack Developer | React Enthusiast</motion.p>
                <motion.div variants={item} className="links">
                    <a href="https://github.com/Amanjazz100" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/aman-jaiswal-5078a8267" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </motion.div>
            </motion.div>
        </section>
    );
};

const projectData = [
  { title: 'Interactive Fan Website', role: 'Hackathon Project', description: 'A dynamic front-end built with React.js, Framer Motion & GSAP, and Tailwind CSS.', liveLink: 'https://carry-verse.vercel.app' },
  { title: 'Hospital Management System', role: 'Project Lead', description: 'Led a team to develop a full-stack system, spearheading back-end development and deployment.', liveLink: 'https://lnkd.in/gPcw9YGr' },
  { title: 'Labour Management System', role: 'Team Project', description: 'Collaborated on a web-based system, designing the database and back-end logic with PHP and MySQL.', liveLink: '#' }
];

const Projects = () => {
    const cardVariants = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
    return(
        <section id="projects">
            <h2>My Projects</h2>
            <div className="projects-grid">
                {projectData.map((p, i) => (
                <motion.div className="project-card" key={i} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
                    <h3>{p.title}</h3><p className="role">{p.role}</p><p>{p.description}</p>
                    <a href={p.liveLink} className="live-link" target="_blank" rel="noopener noreferrer">View Live</a>
                </motion.div>
                ))}
            </div>
        </section>
    );
};

const skillsData = ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'GSAP', 'Framer Motion', 'PHP', 'MySQL', 'Git & GitHub', 'Postman', 'Vercel'];

const Skills = () => {
    const tagVariants = { hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } } };
    return(
        <section id="skills">
            <h2>Technical Skills</h2>
            <div className="skills-container">
                {skillsData.map((skill, i) => (
                    <motion.div className="skill-tag" key={i} variants={tagVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>{skill}</motion.div>
                ))}
            </div>
        </section>
    );
};

const Experience = () => (
    <motion.section id="experience" className="experience" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
      <h2>Experience</h2>
      <div className="experience-item">
        <h3>OctaNet | Web Development Intern</h3><p>June 2023 – July 2023</p><p>Developed and maintained client websites using HTML, CSS, and PHP.</p>
      </div>
    </motion.section>
);

const Contact = () => (
    <motion.section id="contact" className="contact" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
      <h2>Get In Touch</h2>
      <p>I'm currently open to new opportunities. Feel free to reach out!</p><p><strong>amanjaiswal262001@gmail.com</strong></p>
      <div className="contact-links" style={{marginTop: '2rem'}}>
          <a href="https://github.com/Amanjazz100" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/aman-jaiswal-5078a8267" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </motion.section>
);


// --- Main App ---
function App() {
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.innerHTML = portfolioStyles;
    document.head.appendChild(styleElement);
    return () => { document.head.removeChild(styleElement); };
  }, []);

  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

export default App;
