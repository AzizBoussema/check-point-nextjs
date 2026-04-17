"use client";

import { useState } from "react";
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    // Simulate API call
    setTimeout(() => {
      if (formData.name && formData.email && formData.message) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    }, 1500);
  };

  return (
    <div className="card bg-white dark:bg-slate-800 shadow-2xl border border-slate-100 dark:border-slate-700 p-8 md:p-10 w-full max-w-2xl mx-auto">
      {status === "success" && (
        <div className="alert bg-green-100 text-green-900 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800 mb-6 transition-all rounded-xl shadow-sm flex gap-3 p-4">
          <FaCheckCircle className="w-6 h-6 shrink-0" />
          <span className="font-medium text-lg leading-tight">Votre message a été envoyé avec succès ! Je vous répondrai très bientôt.</span>
        </div>
      )}

      {status === "error" && (
        <div className="alert bg-red-100 text-red-900 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800 mb-6 transition-all rounded-xl shadow-sm flex gap-3 p-4">
          <FaExclamationCircle className="w-6 h-6 shrink-0" />
          <span className="font-medium text-lg leading-tight">Une erreur s'est produite lors de l'envoi. Veuillez vérifier vos champs.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div className="form-control w-full">
          <label className="label mb-2" htmlFor="name">
            <span className="label-text font-bold text-lg text-slate-700 dark:text-slate-200 tracking-wide">Nom complet</span>
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Foulen ben Foulen"
            className="input input-lg bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl w-full focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900 focus:border-blue-500 transition-all text-lg"
            required
            disabled={status === "submitting"}
          />
        </div>

        <div className="form-control w-full">
          <label className="label mb-2" htmlFor="email">
            <span className="label-text font-bold text-lg text-slate-700 dark:text-slate-200 tracking-wide">Adresse Email</span>
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="foulen@gmail.com"
            className="input input-lg bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl w-full focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900 focus:border-blue-500 transition-all text-lg"
            required
            disabled={status === "submitting"}
          />
        </div>

        <div className="form-control w-full">
          <label className="label mb-2" htmlFor="message">
            <span className="label-text font-bold text-lg text-slate-700 dark:text-slate-200 tracking-wide">Votre Message</span>
          </label>
          <textarea
            id="message"
            value={formData.message}
            onChange={handleChange}
            className="textarea textarea-lg bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl h-40 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900 focus:border-blue-500 transition-all text-lg resize-none"
            placeholder="Comment puis-je vous aider ?"
            required
            disabled={status === "submitting"}
          ></textarea>
        </div>

        <button
          type="submit"
          className={`btn btn-lg bg-blue-600 hover:bg-blue-700 text-white border-none w-full mt-4 shadow-xl hover:shadow-blue-600/40 transition-all rounded-xl text-lg flex gap-3 ${status === "submitting" ? "opacity-70 cursor-not-allowed" : ""}`}
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Envoi en cours..." : (
            <>
              Envoyer le message <FaPaperPlane />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
