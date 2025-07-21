type WorkflowService = {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
  features: string[];
  useCases: string[];
  technologies: string[];
  deliveryTime: string;
  price: string;
  complexityLevel: "Débutant" | "Intermédiaire" | "Avancé";
  status: "Prêt à déployer" | "Sur mesure" | "Template disponible";
};

export default function ServicesSection() {
  const workflowServices: WorkflowService[] = [
    {
      id: 1,
      title: "Agent Commercial WhatsApp",
      description: "Chatbot IA commercial intégré à WhatsApp avec base de connaissances vectorielle pour répondre aux prospects 24/7.",
      icon: "fas fa-comments-dollar",
      category: "Vente & Marketing",
      features: [
        "Intégration WhatsApp Business",
        "Base vectorielle automatisée",
        "Mémoire conversationnelle",
        "Traitement de fichiers PDF"
      ],
      useCases: [
        "Conciergerie et services",
        "E-commerce",
        "Secteur touristique",
        "Services professionnels"
      ],
      technologies: ["n8n", "OpenAI", "WhatsApp API", "Supabase"],
      deliveryTime: "3-5 jours",
      price: "800€ - 1500€",
      complexityLevel: "Intermédiaire",
      status: "Prêt à déployer"
    },
    {
      id: 2,
      title: "Assistant Personnel IA",
      description: "Agent d'agenda intelligent connecté à Google Calendar pour gérer rendez-vous et événements par simple conversation.",
      icon: "fas fa-calendar-alt",
      category: "Productivité",
      features: [
        "Gestion Google Calendar",
        "Interface chat intégrée",
        "Commandes en langage naturel",
        "Création/consultation d'événements"
      ],
      useCases: [
        "Assistants virtuels",
        "Gestion d'équipe",
        "Planification personnelle",
        "Coordination de projets"
      ],
      technologies: ["n8n", "Google Calendar API", "OpenAI", "Chat Interface"],
      deliveryTime: "2-3 jours",
      price: "600€ - 1000€",
      complexityLevel: "Débutant",
      status: "Template disponible"
    },
    {
      id: 3,
      title: "Agent de Support Client",
      description: "Système de support automatisé avec formation de produits via URL et réponses personnalisées via WhatsApp.",
      icon: "fas fa-headset",
      category: "Support Client",
      features: [
        "Formation automatique par URL",
        "Base de données Google Sheets",
        "Extraction de contenu web",
        "Réponses contextuelles"
      ],
      useCases: [
        "E-commerce",
        "SaaS",
        "Services en ligne",
        "Support technique"
      ],
      technologies: ["n8n", "Google Sheets", "OpenAI", "Web Scraping"],
      deliveryTime: "4-6 jours",
      price: "1000€ - 1800€",
      complexityLevel: "Avancé",
      status: "Prêt à déployer"
    },
    {
      id: 4,
      title: "Générateur de Contenu Vidéo",
      description: "Pipeline automatisé de création de vidéos avec IA : génération d'images, animation vidéo et voix-off.",
      icon: "fas fa-video",
      category: "Création Contenu",
      features: [
        "Génération d'images IA",
        "Animation image-to-video",
        "Synthèse vocale",
        "Pipeline automatisé complet"
      ],
      useCases: [
        "Marketing digital",
        "Réseaux sociaux",
        "E-learning",
        "Communication interne"
      ],
      technologies: ["n8n", "Flux AI", "Kling Video", "ElevenLabs"],
      deliveryTime: "5-8 jours",
      price: "1500€ - 2500€",
      complexityLevel: "Avancé",
      status: "Sur mesure"
    },
    {
      id: 5,
      title: "Chatbot RAG Documentaire",
      description: "Assistant conversationnel avec accès à vos documents via base vectorielle pour réponses précises et contextuelles.",
      icon: "fas fa-file-alt",
      category: "Gestion Documentaire",
      features: [
        "Upload automatique Google Drive",
        "Base vectorielle Supabase",
        "Interface webhook",
        "Recherche sémantique"
      ],
      useCases: [
        "Documentation technique",
        "Base de connaissances",
        "Formation interne",
        "Support client avancé"
      ],
      technologies: ["n8n", "Supabase Vector", "OpenAI", "Google Drive"],
      deliveryTime: "3-4 jours",
      price: "700€ - 1200€",
      complexityLevel: "Intermédiaire",
      status: "Template disponible"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Prêt à déployer":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Template disponible":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Sur mesure":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getComplexityColor = (level: string) => {
    switch (level) {
      case "Débutant":
        return "text-green-400";
      case "Intermédiaire":
        return "text-yellow-400";
      case "Avancé":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-6 inline-block relative gradient-border">
            Workflows IA Prêts à Déployer
          </h2>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto">
            Solutions n8n clés en main pour automatiser vos processus métier. 
            Chaque workflow est testé, documenté et livré avec support technique complet.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {workflowServices.map((service) => (
            <div
              key={service.id}
              className="bg-[#1A202C] rounded-xl p-8 border border-gray-700 hover:border-primary/50 transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-primary/20 rounded-lg p-3 mr-4">
                    <i className={`${service.icon} text-primary text-2xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-montserrat text-white mb-1">
                      {service.title}
                    </h3>
                    <span className="text-sm text-gray-400">{service.category}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(service.status)}`}>
                  {service.status}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-white mb-3">Fonctionnalités clés :</h4>
                <ul className="grid grid-cols-1 gap-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-300">
                      <i className="fas fa-check text-primary mr-2 text-xs"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-white mb-3">Technologies :</h4>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-accent/10 text-accent px-2 py-1 rounded-md text-xs font-medium border border-accent/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Use Cases */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-white mb-3">Cas d'usage :</h4>
                <div className="flex flex-wrap gap-2">
                  {service.useCases.map((useCase, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-700/50 text-gray-300 px-2 py-1 rounded-md text-xs"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Info */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-700">
                <div className="flex flex-col space-y-1">
                  <div className="flex items-center text-sm">
                    <i className="fas fa-clock text-gray-400 mr-2"></i>
                    <span className="text-gray-300">{service.deliveryTime}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-layer-group text-gray-400 mr-2"></i>
                    <span className={`font-medium ${getComplexityColor(service.complexityLevel)}`}>
                      {service.complexityLevel}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary mb-1">{service.price}</div>
                  <a
                    href="#contact"
                    onClick={scrollToContact}
                    className="inline-flex items-center bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                  >
                    <i className="fas fa-paper-plane mr-2"></i>
                    Commander
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="bg-[#1A202C] p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold font-montserrat mb-4 text-white">
              Besoin d'un workflow personnalisé ?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Ces templates ne sont qu'un aperçu de mes capacités. Je peux créer des workflows n8n sur mesure 
              pour répondre à vos besoins spécifiques d'automatisation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="inline-flex items-center bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
              >
                <i className="fas fa-comments mr-2"></i>
                Discuter de votre projet
              </a>
              <a
                href="#projets"
                className="inline-flex items-center bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-full font-medium transition-all duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  const projectsSection = document.querySelector("#projets");
                  if (projectsSection) {
                    window.scrollTo({
                      top: projectsSection.getBoundingClientRect().top + window.scrollY - 80,
                      behavior: "smooth",
                    });
                  }
                }}
              >
                <i className="fas fa-folder-open mr-2"></i>
                Voir mes autres projets
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}