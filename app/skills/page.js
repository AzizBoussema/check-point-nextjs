import { FaCode, FaServer, FaDatabase, FaTools } from "react-icons/fa";

export const metadata = {
  title: "Compétences | Aziz BOUSSEMA",
  description: "Découvrez mon domaine d'expertise et mes compétences techniques.",
};

export default function Skills() {
  const skills = [
    {
      category: "Frontend",
      icon: <FaCode className="w-10 h-10 text-blue-600 dark:text-blue-400" />,
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      category: "Backend",
      icon: <FaServer className="w-10 h-10 text-slate-700 dark:text-slate-300" />,
      items: ["Node.js", "Express", "REST APIs", "GraphQL"],
    },
    {
      category: "Base de données",
      icon: <FaDatabase className="w-10 h-10 text-blue-800 dark:text-blue-500" />,
      items: ["MongoDB", "PostgreSQL", "Prisma"],
    },
    {
      category: "Outils & DevOps",
      icon: <FaTools className="w-10 h-10 text-slate-500 dark:text-slate-400" />,
      items: ["Git", "Docker", "Vercel", "CI/CD"],
    },
  ];

  return (
    <div className="container mx-auto px-4 md:px-8 py-20 max-w-6xl">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight">Mes Compétences</h1>
        <div className="w-32 h-1.5 bg-blue-600 mx-auto rounded-full mb-10"></div>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Voici un aperçu des technologies et des outils avec lesquels je travaille au quotidien.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {skills.map((skill, index) => (
          <div key={index} className="card bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="card-body items-center text-center p-8">
              <div className="mb-6 bg-slate-50 dark:bg-slate-700 p-4 rounded-full shadow-sm">{skill.icon}</div>
              <h2 className="card-title text-2xl font-bold text-slate-900 dark:text-white mb-6 tracking-wide">{skill.category}</h2>
              <ul className="flex flex-col gap-3 w-full">
                {skill.items.map((item, i) => (
                  <li key={i} className="badge bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border-none p-4 font-semibold w-full text-base shadow-sm">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
