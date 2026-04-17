export const metadata = {
  title: "À propos | Aziz BOUSSEMA",
  description: "En savoir plus sur mon profil.",
};

export default function About() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-20 max-w-6xl">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight">À propos de moi</h1>
        <div className="w-32 h-1.5 bg-blue-600 mx-auto rounded-full mb-10"></div>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Je suis un développeur passionné avec une expertise dans la création d'applications web modernes. Mon objectif est d'apporter des solutions technologiques innovantes et de construire des interfaces utilisateur exceptionnelles.
        </p>
      </div>
    </div>
  );
}
