const chatbotNathanImg = "/attached_assets/CHATBOT_NATHAN_1753102661422.PNG";
const chatbotRagUploaderImg = "/attached_assets/Chatbot_RAG_UPLOADER_1753102661423.PNG";
const docbotImg = "/attached_assets/docbotv1_1753102661423.PNG";
const medibotImg = "/attached_assets/medibot_1753102661423.PNG";
const nathanLinkedinBotImg = "/attached_assets/nathan_linkedin_bot_1753102661423.PNG";
const prospectionNathanImg = "/attached_assets/Prospection Nathan_1753102661424.PNG";
const prospectionNathanIaImg = "/attached_assets/prospection_nathan_IA_1753102661424.PNG";
const rantoConceptionImg = "/attached_assets/Ranto_conception_1753102661424.PNG";
const rantoLinkedin1000Img = "/attached_assets/ranto_linkedin1000_1753102661425.PNG";
const reponseAutoMailImg = "/attached_assets/Repose_auto_mail_1753102661425.PNG";
const saioImg = "/attached_assets/SAIO_1753102661426.PNG";
const saioBotImg = "/attached_assets/saio_bot_1753102661426.PNG";
const sanzaImg = "/attached_assets/sanza_1753102661426.PNG";
const sanzaCapImg = "/attached_assets/sanzaCap_1753102661427.PNG";
const sanZAGImg = "/attached_assets/sanZAG_1753102661427.PNG";
const sanzaImmo1 = "/attached_assets/sanza1_1753104973647.PNG";
const sanzaImmo2 = "/attached_assets/sanza2_1753104973648.PNG";
const sanzaImmo3 = "/attached_assets/sanza3_1753104973649.PNG";
const sanzaImmo4 = "/attached_assets/sanza4_1753104973652.PNG";
const sanzaImmo5 = "/attached_assets/sanza5_1753104973653.PNG";
const sanzaImmo6 = "/attached_assets/sanza6_1753104973653.PNG";
const sanzaImmo7 = "/attached_assets/sanza7_1753104973653.PNG";

import { useState, useEffect } from 'react';

export default function ProjectsSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const sanzaImmoImages = [sanzaImmo1, sanzaImmo2, sanzaImmo3, sanzaImmo4, sanzaImmo5, sanzaImmo6, sanzaImmo7];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % sanzaImmoImages.length
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [sanzaImmoImages.length]);
  
  const projects = [
    {
      id: 1,
      title: "Sanza - Assistant Virtuel Générique",
      description: "Assistant virtuel complet pour remplacer secrétaire et support client 24h/24. Déploiements Telegram & web avec prompts GPT personnalisés et voix ElevenLabs.",
      image: sanzaImg,
      technologies: ["n8n", "Supabase", "GPT", "ElevenLabs", "Telegram"],
      category: "Assistant Virtuel"
    },
    {
      id: 2,
      title: "Sanza Immo - Version Immobilière",
      description: "Version spécialisée immobilière avec collecte de leads automatisée, gestion de visites et dashboard pour agences. Interface Webflow/Lovable.",
      image: sanzaImmo1, // Image principale pour la vue normale
      images: sanzaImmoImages, // Array pour le carrousel
      technologies: ["Webflow", "Lovable", "n8n", "Leads Management", "Dashboard"],
      category: "Immobilier",
      hasCarousel: true
    },
    {
      id: 3,
      title: "ChatBot Nathan",
      description: "Agent IA conversationnel avec mémoire persistante et base de connaissances intégrée pour un support client 24/7.",
      image: chatbotNathanImg,
      technologies: ["OpenAI", "n8n", "Supabase", "Telegram"],
      category: "Chatbot IA"
    },
    {
      id: 4,
      title: "RAG Document Uploader",
      description: "Système de traitement de documents automatisé avec Google Drive et Supabase Vector Store pour l'IA contextuelle.",
      image: chatbotRagUploaderImg,
      technologies: ["Google Drive", "Supabase Vector", "RAG", "OpenAI"],
      category: "Traitement de Documents"
    },
    {
      id: 5,
      title: "DocBot Médical",
      description: "Assistant médical intelligent pour la gestion des dossiers patients et praticiens via Telegram.",
      image: docbotImg,
      technologies: ["Telegram", "n8n", "Base de données", "IA Médicale"],
      category: "Santé"
    },
    {
      id: 6,
      title: "MediBot - Assistant Médical",
      description: "Agent IA spécialisé en médecine chinoise avec gestion des rendez-vous et recommandations de praticiens.",
      image: medibotImg,
      technologies: ["Telegram", "PostgreSQL", "OpenAI", "n8n"],
      category: "Santé"
    },
    {
      id: 7,
      title: "Bot LinkedIn Nathan",
      description: "Automatisation complète de publications LinkedIn avec génération de contenu IA et programmation de posts.",
      image: nathanLinkedinBotImg,
      technologies: ["LinkedIn API", "OpenAI", "Telegram", "Automation"],
      category: "Marketing Digital"
    },
    {
      id: 8,
      title: "Prospection Nathan",
      description: "Agent de prospection B2B automatisé avec scraping Google Maps et envoi d'emails personnalisés.",
      image: prospectionNathanImg,
      technologies: ["Google Maps", "Gmail", "Telegram", "Automation"],
      category: "Prospection B2B"
    },
    {
      id: 9,
      title: "Prospection IA Avancée",
      description: "Système de prospection intelligent avec analyse de leads et génération automatique de contenus personnalisés.",
      image: prospectionNathanIaImg,
      technologies: ["OpenAI", "Scraping", "Gmail", "Analytics"],
      category: "Prospection B2B"
    },
    {
      id: 10,
      title: "Ranto - Conception Workflow",
      description: "Workflow automatisé pour la capture et traitement de leads avec intégration Google Sheets et calendrier.",
      image: rantoConceptionImg,
      technologies: ["Google Sheets", "Calendar", "Webhook", "Automation"],
      category: "Gestion de Leads"
    },
    {
      id: 11,
      title: "Ranto LinkedIn 1000",
      description: "Système d'analyse et recherche LinkedIn avec outils de prospection et d'engagement automatisés.",
      image: rantoLinkedin1000Img,
      technologies: ["LinkedIn", "Analytics", "Automation", "n8n"],
      category: "Marketing Digital"
    },
    {
      id: 12,
      title: "Réponse Auto Mail",
      description: "Agent de réponse automatique aux emails avec analyse du contenu et génération de réponses personnalisées.",
      image: reponseAutoMailImg,
      technologies: ["Gmail", "OpenAI", "n8n", "NLP"],
      category: "Automatisation Email"
    },
    {
      id: 13,
      title: "SAIO - Assistant Prospection",
      description: "Système d'automatisation intelligent pour la prospection avec stockage de leads et suivi des interactions.",
      image: saioImg,
      technologies: ["Telegram", "OpenAI", "Database", "Automation"],
      category: "Prospection B2B"
    },
    {
      id: 14,
      title: "SAIO Bot - Version Webhook",
      description: "Version webhook du système SAIO avec intégration multi-plateformes et gestion avancée des workflows.",
      image: saioBotImg,
      technologies: ["Webhook", "OpenAI", "Multi-platform", "n8n"],
      category: "Automatisation"
    }
  ];

  const categories = ["Tous", "Assistant Virtuel", "Immobilier", "Chatbot IA", "Prospection B2B", "Santé", "Marketing Digital", "Automatisation", "Traitement de Documents", "Gestion de Leads", "Automatisation Email"];

  return (
    <section id="projets" className="py-20 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-6 inline-block relative gradient-border">
            Mes Projets IA
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Découvrez mes réalisations en automatisation et intelligence artificielle. 
            Chaque projet représente une solution concrète pour optimiser les processus métier de mes clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#1A202C] rounded-xl overflow-hidden border border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="relative h-48 overflow-hidden">
                {project.hasCarousel ? (
                  <div className="relative w-full h-full">
                    <img
                      src={project.images[currentImageIndex]}
                      alt={`${project.title} - Interface ${currentImageIndex + 1}`}
                      className="w-full h-full object-cover transition-all duration-500 brightness-100"
                    />
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                      {project.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                            idx === currentImageIndex ? 'bg-primary' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                      {currentImageIndex + 1} / {project.images.length}
                    </div>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => 
                        prev === 0 ? project.images.length - 1 : prev - 1
                      )}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-300"
                    >
                      <i className="fas fa-chevron-left text-sm"></i>
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => 
                        (prev + 1) % project.images.length
                      )}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-300"
                    >
                      <i className="fas fa-chevron-right text-sm"></i>
                    </button>
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 brightness-100"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A202C]/80 via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-primary/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold font-montserrat mb-3 text-white group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="bg-accent/10 text-accent px-2 py-1 rounded-md text-xs font-medium border border-accent/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-[#1A202C] p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold font-montserrat mb-4 text-white">
              Intéressé par mes solutions ?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Ces projets ne sont qu'un aperçu de mes capacités. Contactez-moi pour discuter 
              de vos besoins spécifiques en automatisation et intelligence artificielle.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                const contactSection = document.querySelector("#contact");
                if (contactSection) {
                  window.scrollTo({
                    top: contactSection.getBoundingClientRect().top + window.scrollY - 80,
                    behavior: "smooth",
                  });
                }
              }}
            >
              <i className="fas fa-paper-plane mr-2"></i>
              Démarrer un projet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}