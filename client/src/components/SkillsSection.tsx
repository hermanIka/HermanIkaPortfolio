type Skill = {
  name: string;
  level: number;
};

type SkillCategory = {
  title: string;
  icon: string;
  iconClass: string;
  bgClass: string;
  hoverBgClass: string;
  dotClass: string;
  textClass: string;
  borderClass: string;
  skills: Skill[];
};

export default function SkillsSection() {

  const skillCategories: SkillCategory[] = [
    {
      title: "Intelligence Artificielle",
      icon: "fas fa-robot",
      iconClass: "text-primary",
      bgClass: "bg-primary/20",
      hoverBgClass: "group-hover:bg-primary/30",
      dotClass: "bg-primary",
      textClass: "text-accent",
      borderClass: "hover:border-primary/50",
      skills: [
        { name: "GPT", level: 5 },
        { name: "Claude", level: 4 },
        { name: "Gemini", level: 4 },
        { name: "Machine Learning", level: 4 },
      ],
    },
    {
      title: "Outils de développement",
      icon: "fas fa-tools",
      iconClass: "text-secondary",
      bgClass: "bg-secondary/20",
      hoverBgClass: "group-hover:bg-secondary/30",
      dotClass: "bg-secondary",
      textClass: "text-secondary",
      borderClass: "hover:border-secondary/50",
      skills: [
        { name: "n8n", level: 5 },
        { name: "Supabase", level: 4 },
        { name: "Telegram API", level: 5 },
        { name: "Replit", level: 3 },
        { name: "Bolt", level: 4 },
        { name: "Lovable", level: 4 },
        { name: "Make", level: 4 },
        { name: "VSCode", level: 5 },
      ],
    },
    {
      title: "Langages de programmation",
      icon: "fas fa-code",
      iconClass: "text-accent",
      bgClass: "bg-accent/20",
      hoverBgClass: "group-hover:bg-accent/30",
      dotClass: "bg-accent",
      textClass: "text-accent",
      borderClass: "hover:border-accent/50",
      skills: [
        { name: "JavaScript", level: 4 },
        { name: "Python", level: 4 },
        { name: "HTML", level: 5 },
        { name: "CSS", level: 4 },
        { name: "JSON", level: 4 },
      ],
    },
  ];

  const renderSkillDots = (level: number, textClass: string) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <span
        key={index}
        className={index < level ? textClass : "text-gray-600"}
      >
        ●
      </span>
    ));
  };

  return (
    <section id="competences" className="py-20 bg-[#121212]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 inline-block relative gradient-border">
            Mes compétences
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Une combinaison d'expertise en intelligence artificielle et en développement qui me permet de créer des solutions digitales complètes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className={`bg-[#171923] rounded-xl p-6 border border-gray-700/50 ${category.borderClass} transition-all duration-300 shadow-lg group`}
            >
              <div className="flex items-center mb-6">
                <div
                  className={`w-12 h-12 rounded-lg ${category.bgClass} flex items-center justify-center mr-4 ${category.hoverBgClass} transition-colors duration-300`}
                >
                  <i className={`${category.icon} ${category.iconClass} text-xl`}></i>
                </div>
                <h3 className="text-xl font-bold font-montserrat">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="flex items-center">
                    <div className={`w-2 h-2 rounded-full ${category.dotClass} mr-3`}></div>
                    <div className="bg-[#1A202C] px-4 py-2 rounded-lg text-gray-300 w-full flex justify-between items-center">
                      <span>{skill.name}</span>
                      <div className="flex">
                        {renderSkillDots(skill.level, category.textClass)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
