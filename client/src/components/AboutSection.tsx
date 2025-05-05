import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function AboutSection() {
  const [aboutImageRef] = useScrollReveal<HTMLDivElement>();
  const [aboutContentRef] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="a-propos" className="py-20 bg-[#171923]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div ref={aboutImageRef} className="md:w-2/5 reveal">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1546017738-74c7989dcd5c?auto=format&fit=crop&q=80&w=600&h=700"
                  alt="Panthère noire, totem d'Herman IKA"
                  className="rounded-xl shadow-2xl w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          <div ref={aboutContentRef} className="md:w-3/5 reveal">
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-6 inline-block relative gradient-border">
              À propos de moi
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Développeur <span className="text-accent font-medium">autodidacte</span>{" "}
              d'origine congolaise, je me suis spécialisé dans la création d'agents IA
              personnalisés qui transforment la façon dont les entrepreneurs interagissent avec la
              technologie.
            </p>
            <p className="text-lg text-gray-300 mb-6">
              Mon expertise couvre l'automatisation via{" "}
              <span className="text-primary font-medium">n8n</span>, l'intégration de bases de
              données avec <span className="text-primary font-medium">Supabase</span>, le
              développement d'API <span className="text-primary font-medium">Telegram</span> et la
              création de plateformes IA complètes pour PME.
            </p>
            <div className="bg-[#1A202C] p-6 rounded-xl border border-gray-700 mb-6">
              <p className="text-lg font-playfair italic text-gray-300">
                "La <span className="text-accent">panthère noire</span> est mon totem, symbole de
                puissance mystique et de simplicité élégante. Ces qualités guident mon approche du
                développement digital."
              </p>
            </div>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/herman-ika"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0077B5]/10 hover:bg-[#0077B5]/20 text-gray-300 hover:text-white p-3 rounded-full transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="https://t.me/+243897221117"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0088cc]/10 hover:bg-[#0088cc]/20 text-gray-300 hover:text-white p-3 rounded-full transition-colors duration-300"
                aria-label="Telegram"
              >
                <i className="fab fa-telegram-plane"></i>
              </a>
              <a
                href="https://wa.me/243985974419"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366]/10 hover:bg-[#25D366]/20 text-gray-300 hover:text-white p-3 rounded-full transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100088064419858&sk=about"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1877F2]/10 hover:bg-[#1877F2]/20 text-gray-300 hover:text-white p-3 rounded-full transition-colors duration-300"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
