"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Accueil" },
    { href: "/about", label: "À propos" },
    { href: "/skills", label: "Compétences" },
    { href: "/projects", label: "Projets" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="navbar bg-slate-50 dark:bg-slate-900 shadow-md fixed top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-slate-800 dark:text-slate-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-white dark:bg-slate-800 rounded-box w-52 text-slate-800 dark:text-slate-100 font-medium"
          >
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`hover:bg-blue-600 hover:text-white px-4 py-2 ${pathname === link.href ? "bg-blue-50 dark:bg-slate-700 text-blue-700 dark:text-blue-400 font-bold" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost normal-case text-xl flex items-center gap-3 hover:bg-transparent">
          <Image
            src="/favicon.png"
            alt="Logo"
            width={36}
            height={36}
            className="rounded-xl object-cover shadow-sm"
          />
          <span className="font-extrabold text-slate-900 dark:text-white tracking-tight hidden sm:inline">
            Aziz BOUSSEMA
          </span>
        </Link>
      </div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-3 font-medium text-slate-700 dark:text-slate-300 gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 px-4 py-2 tracking-wide transition-all ${pathname === link.href ? "text-blue-700 dark:text-blue-400 font-bold bg-slate-100 dark:bg-slate-800/50" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
