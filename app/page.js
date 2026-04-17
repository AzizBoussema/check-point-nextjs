import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaLaptopCode } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center -mt-16 overflow-hidden relative bg-white dark:bg-[#0f172a] transition-colors duration-300">
      {/* Decorative background blobs - Adjusted for neutral/blue palettes */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-200/40 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-200/40 dark:bg-indigo-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/3 w-[600px] h-[600px] bg-slate-200/50 dark:bg-slate-800/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="hero min-h-[70vh] bg-transparent text-center sm:text-left z-10 w-full max-w-7xl mx-auto px-4 md:px-8">
        <div className="hero-content flex-col lg:flex-row-reverse gap-12 lg:gap-24 items-center">

          <div className="relative group shrink-0">
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="w-72 h-72 lg:w-96 lg:h-96 relative rounded-full ring-4 ring-blue-600/30 ring-offset-base-100 ring-offset-4 overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500 shadow-2xl bg-slate-100 dark:bg-slate-800">
              <Image
                src="/developer-photo-v2.png"
                alt="Aziz BOUSSEMA, Développeur Informatique"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="max-w-2xl px-4 sm:px-0">
            <div className="flex items-center gap-2 mb-6 justify-center sm:justify-start">
              <span className="badge bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 border-none px-4 py-3 shadow-sm font-semibold tracking-wide text-sm">
                Actuellement disponible
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-black tracking-tight mt-2 mb-8 text-slate-900 dark:text-white leading-[1.1]">
              Bonjour, je suis <br className="hidden lg:block" />
              <span className="text-blue-700 dark:text-blue-400">
                Aziz BOUSSEMA
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-700 dark:text-slate-300 mb-8 flex items-center justify-center sm:justify-start gap-4 tracking-tight">
              Développeur Informatique <FaLaptopCode className="text-blue-600 dark:text-blue-500" />
            </h2>

            <p className="py-2 text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-xl mx-auto sm:mx-0 leading-relaxed font-medium">
              Je conçois et développe des applications web performantes avec une forte attention portée à l'expérience utilisateur et à la qualité du code.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center sm:justify-start mt-10">
              <Link href="/projects" className="btn bg-blue-700 hover:bg-blue-800 text-white border-none lg:btn-lg shadow-xl hover:shadow-blue-700/30 transition-all rounded-full px-10 text-lg group">
                Voir mes projets <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact" className="btn bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white border-none lg:btn-lg shadow-md transition-all rounded-full px-10 text-lg">
                Me contacter
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
