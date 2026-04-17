import ProjectCard from "../components/ProjectCard";

export const metadata = {
  title: "Projets | Aziz BOUSSEMA",
  description: "Découvrez mes projets et réalisations récents.",
};

// Mock data (Tableau JSON)
const projectsList = [
  {
    id: 1,
    title: "E-Commerce Plateforme",
    description: "Une plateforme e-commerce complète avec gestion des paniers, paiements sécurisés via Stripe, et un tableau de bord administrateur.",
    image: "/developer-photo-v2.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: 2,
    title: "Application React Native",
    description: "Application mobile de suivi d'habitudes avec notifications push et mode hors-ligne synchronisé au cloud pour la résilience.",
    image: "/favicon.png",
    tags: ["React Native", "Expo", "Firebase", "Redux"],
    githubUrl: "https://github.com"
  },
  {
    id: 3,
    title: "API de Gestion de Tâches",
    description: "API RESTful extrêmement performante avec authentification JWT, pagination robuste et documentation Swagger automatique.",
    image: "/developer-photo-v2.png",
    tags: ["Node.js", "Express", "MongoDB", "Jest"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  }
];

export default function Projects() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-20 max-w-7xl">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight">Mes Projets</h1>
        <div className="w-32 h-1.5 bg-blue-600 mx-auto rounded-full mb-10"></div>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Voici une sélection de mes récents travaux. J'aime construire des solutions concrètes pour des problèmes réels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projectsList.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            tags={project.tags}
            githubUrl={project.githubUrl}
            liveUrl={project.liveUrl}
          />
        ))}
      </div>
    </div>
  );
}
