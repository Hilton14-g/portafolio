import React from 'react';
import { Github, Linkedin, Mail, Phone, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Hilton14-g', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/hilton-rivas-garcia-788620314/', label: 'LinkedIn' },
    { icon: Phone, href: 'https://wa.me/51983836445', label: 'WhatsApp' },
  ];

  const quickLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer className="full-width bg-gray-900 text-white">
      <div className="content-wrapper py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Portafolio
            </h3>
            <p className="text-gray-400 mb-6">
              Creando experiencias digitales increíbles con pasión y creatividad.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto Directo</h4>
            <div className="space-y-2 text-gray-400">
              <p>rivasgarciahilton@gmail.com</p>
              <p>+51 983 835 445</p>
              <p>Tumbes, Zarumilla - Perú</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Portafolio. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm flex items-center">
              Hecho con <Heart className="w-4 h-4 mx-1 text-red-500" /> por Hilton Jurith Rivas Garcia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
