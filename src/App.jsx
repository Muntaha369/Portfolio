import React from 'react';

// --- Data ---
const portfolioData = {
  name: "Muntaha Sayed",
  title: "Full Stack & DevOps Engineer",
  avatar: "https://avatars.githubusercontent.com/u/155891363?s=400&u=ead8d8b321680f38d7d08ba68f46d76e0179758f&v=4", // Random professional photo
  education: {
    degree: "B.Tech in Engineering",
    school: "Rizvi College of Engineering (RCOE), Mumbai",
    status: "Pursuing"
  },
  skills: [
    { category: "Languages", items: ["JavaScript", "TypeScript"] },
    { category: "Frontend", items: ["React.js", "Next.js"] },
    { category: "Backend", items: ["Node.js", "Express.js", "REST API", "WebSocket"] },
    { category: "Databases", items: ["MongoDB", "MySQL", "Redis"] },
    { category: "DevOps & Cloud", items: ["Docker", "Kubernetes", "Jenkins", "ArgoCD", "Helm", "Kustomize", "Linux"] }
  ],
  projects: [
    {
      title: "ChatMe",
      tech: "Node.js · React · MongoDB · WebSocket · Express · Docker · JWT · bcrypt",
      link: "#",
      desc: [
        "Full-stack real-time chat web app with end-to-end authentication using bcrypt password hashing and JWT.",
        "Supports media uploads (images/files) within chats for a richer messaging experience.",
        "Group management: create/delete groups, assign admins, add or remove members, and manage personal contact lists.",
        "Containerized with Docker for consistent development and deployment environments."
      ]
    },
    {
      title: "QuickKart",
      tech: "Node.js · React · MongoDB · Razorpay · Multer · Docker · JWT · Nodemailer",
      link: "#",
      desc: [
        "Built a full-stack e-commerce platform with end-to-end authentication including email verification for signup using Nodemailer.",
        "Admin panel with product management powered by Multer for image/file uploads.",
        "Integrated Razorpay payment gateway for secure online transactions.",
        "Containerized using Docker for reliable and portable deployments."
      ]
    },
    {
      title: "todo_K8s",
      tech: "Docker · Kubernetes · Jenkins · ArgoCD · Helm · Kustomize · ArgoCD Image Updater",
      link: "#",
      desc: [
        "Focused on fully automating CI/CD pipelines on a Kubernetes cluster using GitOps principles.",
        "Set up Jenkins for continuous integration and ArgoCD for GitOps-based continuous delivery.",
        "Leveraged Helm and Kustomize for templated and environment-specific Kubernetes manifest management.",
        "Configured ArgoCD Image Updater to automatically detect and deploy new container image versions."
      ]
    }
  ]
};

// --- Components ---

// Navigation
const Navbar = () => {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-rich-black/90 backdrop-blur-md border-b border-walnut' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="font-display text-2xl font-bold text-gold hover:text-champagne transition-colors">
          MS
        </a>
        <div className="flex gap-8 text-sm font-light tracking-wider">
          <a href="#about" className="hover:text-gold transition-colors duration-300 hidden md:block">About</a>
          <a href="#skills" className="hover:text-gold transition-colors duration-300">Skills</a>
          <a href="#projects" className="hover:text-gold transition-colors duration-300">Projects</a>
          <a href="#education" className="hover:text-gold transition-colors duration-300">Education</a>
        </div>
      </div>
    </nav>
  );
};

// Hero Section
const Hero = () => (
  <section id="about" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-6 bg-gradient-to-b from-bistre to-rich-black">
    {/* Decorative blurs */}
    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-bronze/10 rounded-full blur-3xl"></div>
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
    
    <div className="text-center z-10 animate-fade-in">
      
      {/* Profile Image */}
      <div className="mb-8 relative inline-block">
        <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-walnut shadow-2xl relative z-10">
          <img 
            src={portfolioData.avatar} 
            alt="Muntaha Sayed" 
            className="w-full h-full object-cover"
          />
        </div>
        {/* Gold Ring Decoration */}
        <div className="absolute inset-0 rounded-full border-2 border-gold/50 transform scale-110 z-0"></div>
      </div>

      <h1 className="font-display text-5xl md:text-7xl font-bold text-champagne mb-4 tracking-tight">
        {portfolioData.name}
      </h1>
      <div className="w-24 h-[2px] bg-gold mx-auto mb-6"></div>
      <p className="text-lg md:text-xl text-champagne/70 tracking-[0.2em] uppercase font-light">
        {portfolioData.title}
      </p>
      
      <div className="mt-12">
        <a href="#projects" className="group relative inline-block">
          <span className="relative z-10 px-8 py-3 border border-gold text-gold text-sm tracking-widest uppercase transition-colors duration-300 group-hover:text-rich-black block">
            View Work
          </span>
          <span className="absolute inset-0 bg-gold transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
        </a>
      </div>
    </div>
    
    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gold to-transparent"></div>
    </div>
  </section>
);

// Section Wrapper
const Section = ({ id, title, children, className = "" }) => (
  <section id={id} className={`py-24 px-6 ${className}`}>
    <div className="max-w-6xl mx-auto">
      <div className="mb-16 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-champagne mb-2">{title}</h2>
        <div className="w-16 h-[1px] bg-gold mx-auto mt-4"></div>
      </div>
      {children}
    </div>
  </section>
);

// Education Component
const Education = () => (
  <Section id="education" title="Education">
    <div className="bg-walnut/20 border border-walnut rounded-sm p-8 md:p-12 relative overflow-hidden group hover:border-bronze transition-all duration-500">
      <div className="absolute top-0 left-0 w-1 h-full bg-gold/50 group-hover:h-full transition-all duration-500"></div>
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl md:text-3xl text-champagne font-semibold mb-1">
            {portfolioData.education.degree}
          </h3>
          <p className="text-champagne/60 text-lg font-light">
            {portfolioData.education.school}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
          <span className="text-gold font-medium tracking-wider uppercase text-sm">
            {portfolioData.education.status}
          </span>
        </div>
      </div>
    </div>
  </Section>
);

// Skills Component
const Skills = () => (
  <Section id="skills" title="Technical Skills" className="bg-bistre/50">
    <div className="grid gap-8">
      {portfolioData.skills.map((skillGroup, idx) => (
        <div key={idx} className="border-b border-walnut pb-6 last:border-b-0 last:pb-0">
          <h3 className="font-display text-xl text-gold mb-4 tracking-wide">{skillGroup.category}</h3>
          <div className="flex flex-wrap gap-3">
            {skillGroup.items.map((skill, i) => (
              <span 
                key={i}
                className="px-4 py-2 bg-walnut/40 text-champagne/80 border border-walnut text-sm rounded-sm hover:border-bronze hover:text-gold hover:bg-bronze/10 transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

// Github Icon
const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

// Project Card
const ProjectCard = ({ project, index }) => (
  <div className="group relative bg-walnut/10 border border-walnut hover:border-bronze transition-all duration-500 rounded-sm overflow-hidden">
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-display text-2xl md:text-3xl text-champagne font-semibold group-hover:text-gold transition-colors duration-300">
          {project.title}
        </h3>
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-champagne/40 hover:text-gold transition-colors p-1"
          aria-label={`View ${project.title} on GitHub`}
        >
          <GithubIcon />
        </a>
      </div>
      
      {/* Tech Stack */}
      <p className="text-xs text-bronze/80 font-medium tracking-wider uppercase mb-6">
        {project.tech}
      </p>
      
      {/* Description List */}
      <ul className="space-y-3 text-sm text-champagne/70 font-light leading-relaxed">
        {project.desc.map((point, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-gold mt-1.5">•</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
    
    {/* Bottom Accent Line */}
    <div className="h-[2px] w-0 group-hover:w-full bg-gold transition-all duration-500"></div>
  </div>
);

// Projects Component
const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid md:grid-cols-2 gap-8">
      {portfolioData.projects.map((project, index) => (
        <ProjectCard key={index} project={project} index={index} />
      ))}
    </div>
  </Section>
);

// Footer
const Footer = () => (
  <footer className="py-8 border-t border-walnut">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <p className="text-champagne/40 text-sm font-light">
        Designed & Built by Muntaha Sayed
      </p>
    </div>
  </footer>
);

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-rich-black font-body">
      <Navbar />
      <Hero />
      <Education />
      <Skills />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;