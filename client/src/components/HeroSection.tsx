import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function HeroSection() {
  const [heroRef] = useScrollReveal<HTMLDivElement>();
  const [heroImageRef] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="accueil" className="min-h-screen flex items-center panthera-bg pt-20">
      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="flex flex-col md:flex-row items-center">
          <div ref={heroRef} className="md:w-1/2 reveal">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-montserrat leading-tight mb-4">
              Je transforme l'<span className="gradient-text">IA</span> en <br />
              <span className="text-white">bras droit digital</span> <br />
              pour les entrepreneurs <span className="text-accent">intelligents</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 font-inter">
              Expert en agents IA personnalisés et automatisation pour PME africaines et européennes
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#projets"
                className="inline-block bg-primary hover:bg-primary/90 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                onClick={(e) => {
                  e.preventDefault();
                  const projetsSection = document.querySelector("#projets");
                  if (projetsSection) {
                    window.scrollTo({
                      top: projetsSection.getBoundingClientRect().top + window.scrollY - 80,
                      behavior: "smooth",
                    });
                  }
                }}
              >
                Voir mes projets
              </a>
              <a
                href="#contact"
                className="inline-block bg-transparent border-2 border-white/30 hover:border-white/60 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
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
                Me contacter
              </a>
            </div>
          </div>
          <div ref={heroImageRef} className="md:w-1/2 mt-12 md:mt-0 flex justify-center reveal">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-30"></div>
              <img
                src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=500&h=500"
                alt="Herman IKA"
                className="relative rounded-2xl w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-[#171923]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
