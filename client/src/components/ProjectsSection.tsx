import { useScrollReveal } from "@/hooks/useScrollReveal";

type Project = {
  title: string;
  category: string;
  categoryClass: string;
  description: string;
  image: string;
  hoverClass: string;
  buttonClass: string;
  technologies: string[];
};

export default function ProjectsSection() {
  const [titleRef] = useScrollReveal<HTMLDivElement>();
  const [projectsRef] = useScrollReveal<HTMLDivElement>();

  const projects: Project[] = [
    {
      title: "Respondent.ai",
      category: "IA",
      categoryClass: "bg-primary/20 text-primary",
      description: "Plateforme d'interviews payantes alimentée par l'IA, permettant aux experts de monétiser leur temps et leurs connaissances.",
      image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?auto=format&fit=crop&q=80&w=800&h=400",
      hoverClass: "group-hover:text-primary",
      buttonClass: "text-primary hover:text-white hover:bg-primary/20",
      technologies: ["GPT-4", "Supabase", "n8n"],
    },
    {
      title: "DocBot",
      category: "Automatisation",
      categoryClass: "bg-secondary/20 text-secondary",
      description: "Assistant digital intelligent connecté à Supabase et à l'API Telegram pour l'automatisation de la gestion documentaire.",
      image: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=800&h=400",
      hoverClass: "group-hover:text-secondary",
      buttonClass: "text-secondary hover:text-white hover:bg-secondary/20",
      technologies: ["Telegram API", "Supabase", "Claude"],
    },
    {
      title: "ISTIA Web Platform",
      category: "Éducation",
      categoryClass: "bg-accent/20 text-accent",
      description: "Plateforme complète avec système d'admissions assisté par IA, cours en ligne et chatbot intelligent pour étudiants.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800&h=400",
      hoverClass: "group-hover:text-accent",
      buttonClass: "text-accent hover:text-white hover:bg-accent/20",
      technologies: ["Gemini", "JavaScript", "Replit"],
    },
  ];

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      window.scrollTo({
        top: contactSection.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="projets" className="py-20 bg-[#171923]">
      <div className="container mx-auto px-4 md:px-6">
        <div ref={titleRef} className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 inline-block relative gradient-border">
            Projets récents
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Découvrez comment j'ai aidé des entreprises à transformer leurs opérations grâce à l'intelligence artificielle.
          </p>
        </div>

        <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-[#1A202C] rounded-xl overflow-hidden shadow-lg border border-gray-700/50 hover:border-primary/50 transition-all duration-300 group hover:transform hover:scale-[1.02]"
            >
              <div className="h-52 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A202C] to-transparent"></div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className={`text-xl font-bold font-montserrat text-white ${project.hoverClass} transition-colors duration-300`}>
                    {project.title}
                  </h3>
                  <span className={`${project.categoryClass} px-2 py-1 rounded-md text-xs font-medium`}>
                    {project.category}
                  </span>
                </div>

                <p className="text-gray-300 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIdx) => (
                    <span key={techIdx} className="bg-[#171923] text-gray-400 px-2 py-1 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className={`inline-block ${project.buttonClass} py-2 px-4 rounded-lg transition-colors duration-300 text-sm font-medium`}
                >
                  En savoir plus <i className="fas fa-arrow-right ml-1"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
