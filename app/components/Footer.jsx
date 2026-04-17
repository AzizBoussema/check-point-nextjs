import Image from "next/image";
import Link from "next/link";
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer footer-center p-10 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300 rounded mt-auto transition-colors duration-300">
      <div className="grid grid-flow-col gap-6 text-lg font-medium">
        <Link href="/about" className="link link-hover hover:text-blue-600 dark:hover:text-blue-400">À propos</Link>
        <Link href="/skills" className="link link-hover hover:text-blue-600 dark:hover:text-blue-400">Compétences</Link>
        <Link href="/projects" className="link link-hover hover:text-blue-600 dark:hover:text-blue-400">Projets</Link>
        <Link href="/contact" className="link link-hover hover:text-blue-600 dark:hover:text-blue-400">Contact</Link>
      </div>
      <div className="mt-4">
        <div className="grid grid-flow-col gap-6">
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-slate-700 dark:hover:text-blue-400 transition-all shadow-sm group">
            <FaTwitter className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-slate-700 dark:hover:text-blue-400 transition-all shadow-sm group">
            <FaFacebookF className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-slate-700 dark:hover:text-blue-400 transition-all shadow-sm group">
            <FaInstagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-slate-700 dark:hover:text-blue-400 transition-all shadow-sm group">
            <FaGithub className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-slate-700 dark:hover:text-blue-400 transition-all shadow-sm group">
            <FaLinkedinIn className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
      <div className="mt-8">
        <p className="font-medium text-slate-500 dark:text-slate-500">Copyright © {new Date().getFullYear()} - Tous droits réservés par Aziz BOUSSEMA</p>
      </div>
    </footer>
  );
};

export default Footer;
