import ContactForm from "../components/ContactForm";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

export const metadata = {
  title: "Contact | Aziz BOUSSEMA",
  description: "Contactez-moi pour toute question ou opportunité.",
};

export default function Contact() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-20 max-w-7xl">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight">Contactez-moi</h1>
        <div className="w-32 h-1.5 bg-blue-600 mx-auto rounded-full mb-10"></div>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Un projet en tête ? Une question ? N'hésitez pas à me contacter via le formulaire ci-dessous ou directement par email.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
        {/* Contact Info */}
        <div className="w-full lg:w-1/3 flex flex-col gap-8">
          <div className="card bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 p-8">
            <div className="card-body p-0">
              <h2 className="text-2xl font-bold mb-8 border-b border-slate-200 dark:border-slate-700 pb-4 text-slate-900 dark:text-white tracking-wide">Mes Coordonnées</h2>

              <div className="flex items-center gap-6 mb-8 group">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-slate-700 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform shadow-sm">
                  <FaEnvelope className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider mb-1">Email</p>
                  <a href="mailto:aziz.boussema@web.fr" className="text-lg font-bold text-slate-900 dark:text-white hover:text-blue-600 transition-colors">aziz.boussema@web.fr</a>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-8 group">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-slate-700 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform shadow-sm">
                  <FaPhoneAlt className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider mb-1">Téléphone</p>
                  <a href="tel:+21650607080" className="text-lg font-bold text-slate-900 dark:text-white hover:text-indigo-600 transition-colors">+216 50 60 70 80</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-slate-700 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform shadow-sm">
                  <FaMapMarkerAlt className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider mb-1">Localisation</p>
                  <span className="text-lg font-bold text-slate-900 dark:text-white">Tunis, Tunisie</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Form */}
        <div className="w-full lg:w-2/3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
