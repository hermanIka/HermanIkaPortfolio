import { useScrollReveal } from "@/hooks/useScrollReveal";

type Service = {
  title: string;
  description: string;
  icon: string;
  bgClass: string;
  hoverBgClass: string;
  iconClass: string;
  hoverTextClass: string;
  buttonClass: string;
  checkClass: string;
  features: string[];
};

export default function ServicesSection() {
  const [titleRef] = useScrollReveal<HTMLDivElement>();
  const [servicesRef] = useScrollReveal<HTMLDivElement>();

  const services: Service[] = [
    {
      title: "Création d'agents IA",
      description:
        "Développement d'assistants intelligents personnalisés pour automatiser vos tâches répétitives et augmenter la productivité de votre équipe.",
      icon: "fas fa-robot",
      bgClass: "bg-primary/20",
      hoverBgClass: "group-hover:bg-primary/30",
      iconClass: "text-primary",
      hoverTextClass: "group-hover:text-primary",
      buttonClass: "bg-primary hover:bg-primary/90",
      checkClass: "text-primary",
      features: [
        "Agents conversationnels avancés",
        "Assistants documentaires intelligents",
        "Systèmes de réponse automatisés",
      ],
    },
    {
      title: "Automatisation avec n8n",
      description:
        "Création de workflows automatisés pour connecter vos applications et services, éliminant les tâches manuelles et réduisant les erreurs.",
      icon: "fas fa-cogs",
      bgClass: "bg-secondary/20",
      hoverBgClass: "group-hover:bg-secondary/30",
      iconClass: "text-secondary",
      hoverTextClass: "group-hover:text-secondary",
      buttonClass: "bg-secondary hover:bg-secondary/90",
      checkClass: "text-secondary",
      features: [
        "Intégration multi-services",
        "Workflows sur mesure",
        "Monitoring et optimisation",
      ],
    },
    {
      title: "Plateformes IA",
      description:
        "Développement de plateformes complètes alimentées par l'IA pour transformer vos processus d'entreprise et améliorer l'expérience client.",
      icon: "fas fa-code-branch",
      bgClass: "bg-accent/20",
      hoverBgClass: "group-hover:bg-accent/30",
      iconClass: "text-accent",
      hoverTextClass: "group-hover:text-accent",
      buttonClass: "bg-accent hover:bg-accent/90",
      checkClass: "text-accent",
      features: [
        "Interfaces intuitives",
        "Architecture scalable",
        "Intégration API complète",
      ],
    },
    {
      title: "Conseil IA pour PME",
      description:
        "Accompagnement stratégique pour PME africaines et européennes souhaitant adopter l'IA et l'automatisation dans leur modèle d'affaires.",
      icon: "fas fa-lightbulb",
      bgClass: "bg-primary/20",
      hoverBgClass: "group-hover:bg-primary/30",
      iconClass: "text-primary",
      hoverTextClass: "group-hover:text-primary",
      buttonClass: "bg-primary hover:bg-primary/90",
      checkClass: "text-primary",
      features: [
        "Analyse des besoins spécifiques",
        "Stratégie d'implémentation",
        "Formation des équipes",
      ],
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
    <section id="services" className="py-20 bg-[#121212]">
      <div className="container mx-auto px-4 md:px-6">
        <div ref={titleRef} className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 inline-block relative gradient-border">
            Services
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Des solutions sur mesure pour transformer votre entreprise grâce à l'intelligence artificielle et l'automatisation.
          </p>
        </div>

        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#171923] rounded-xl p-8 shadow-lg border border-gray-700/50 hover:border-primary/50 transition-all duration-300 group"
            >
              <div
                className={`rounded-full w-16 h-16 ${service.bgClass} flex items-center justify-center mb-6 ${service.hoverBgClass} transition-colors duration-300`}
              >
                <i className={`${service.icon} ${service.iconClass} text-2xl`}></i>
              </div>
              <h3
                className={`text-xl font-bold font-montserrat mb-4 ${service.hoverTextClass} transition-colors duration-300`}
              >
                {service.title}
              </h3>
              <p className="text-gray-300 mb-4">{service.description}</p>
              <ul className="space-y-2 mb-6 text-gray-300">
                {service.features.map((feature, featureIdx) => (
                  <li key={featureIdx} className="flex items-start">
                    <i className={`fas fa-check ${service.checkClass} mt-1 mr-2`}></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={scrollToContact}
                className={`inline-block text-white ${service.buttonClass} py-2 px-6 rounded-lg transition-colors duration-300 text-sm font-medium`}
              >
                Demander un devis
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
