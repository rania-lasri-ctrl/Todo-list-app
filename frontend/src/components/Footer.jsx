import React from "react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-base-300 text-base-content mt-20 rounded-t-3xl">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              To-Do App
            </h2>
            <p className="opacity-70">
              Gérez vos tâches efficacement avec style et simplicité.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">
              Liens Utiles
            </h3>

            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Accueil
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  À propos
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Politique de confidentialité
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">
              Ressources
            </h3>

            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Documentation
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">
              Suivez-nous
            </h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="text-2xl hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="text-2xl hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="text-2xl hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

        </div>

        <div className="divider"></div>

        <div className="text-center">
          <p className="opacity-70">
            © {new Date().getFullYear()} To-Do App. Tous droits réservés.
          </p>

          <p className="mt-2">
            Réalisé par{" "}
            <span className="font-semibold text-primary">
              Rania Lasri
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;