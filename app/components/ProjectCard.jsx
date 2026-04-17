import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ title, description, image, tags, githubUrl, liveUrl }) => {
  return (
    <div className="card bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 transform hover:-translate-y-2 overflow-hidden h-full">
      <figure className="relative h-56 sm:h-64 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
        {/* Overlay gradient for premium look */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      </figure>

      <div className="card-body p-6 md:p-8">
        <h2 className="card-title font-bold text-2xl md:text-3xl text-slate-900 dark:text-white mb-2">{title}</h2>
        <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed flex-grow">{description}</p>

        <div className="flex flex-wrap gap-2 my-6">
          {tags.map((tag, index) => (
            <span key={index} className="badge bg-blue-50 dark:bg-slate-700 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-slate-600 font-semibold px-3 py-3">
              {tag}
            </span>
          ))}
        </div>

        <div className="card-actions justify-end mt-auto gap-3">
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-circle bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-white border-none transition-colors">
              <FaGithub className="w-5 h-5" />
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn bg-blue-600 hover:bg-blue-700 text-white border-none shadow-md hover:shadow-blue-600/40 transition-all flex items-center gap-2">
              <FaExternalLinkAlt className="w-4 h-4" /> Voir le projet
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
