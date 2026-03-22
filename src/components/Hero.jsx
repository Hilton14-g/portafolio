import React from 'react';
import { Github, Linkedin, Mail, ArrowDown, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Hilton14-g', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }, // Agrega tu LinkedIn aquí
    { icon: Mail, href: 'mailto:rivasgarciahilton@gmail.com', label: 'Email' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="inicio" className="full-width min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 pt-20">
      <motion.div
        className="content-wrapper text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <div className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm font-medium mb-6">
            👋 ¡Hola! Soy Hilton Jurith Rivas Garcia
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
        >
          Creando Experiencias
          <span className="block bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            Digitales Increíbles
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          Desarrollador Full Stack de Tumbes, Zarumilla. Especializado en crear aplicaciones web completas y soluciones robustas con las tecnologías más modernas del mercado.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <button 
            onClick={() => {
              const proyectosSection = document.getElementById('proyectos');
              proyectosSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
          >
            Ver Proyectos
          </button>
          <button 
            onClick={() => {
              // Crear y descargar CV
              const cvContent = `
HILTON JURITH RIVAS GARCIA
Desarrollador Full Stack
📍 Tumbes, Zarumilla - Perú
📧 rivasgarciahilton@gmail.com
📱 +51 983 835 445

PERFIL PROFESIONAL
Desarrollador Full Stack especializado en crear aplicaciones web completas y soluciones robustas con las tecnologías más modernas del mercado.

SKILLS TÉCNICAS
• Frontend: React, Angular, HTML/CSS, JavaScript, TypeScript
• Backend: Java, Spring Boot, NestJS, Python, C#
• Bases de Datos: PostgreSQL, MySQL, MongoDB, Redis, SQL Server
• Herramientas: Git, Docker, CI/CD, Agile, Testing

PROYECTOS DESTACADOS
• 7 proyectos de Python completos (Juegos, utilidades, herramientas)
• Aplicaciones web full-stack con React y Spring Boot
• Sistemas de bases de datos optimizados
• APIs RESTful y microservicios

EDUCACIÓN
• Formación autodidacta en desarrollo web y programación
• Especialización en tecnologías modernas de desarrollo

CONTACTO
📧 rivasgarciahilton@gmail.com
📱 +51 983 835 445
📍 Tumbes, Zarumilla - Perú
🔗 GitHub: github.com/Hilton14-g
              `;
              
              const blob = new Blob([cvContent], { type: 'text/plain' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'CV_Hilton_Rivas_Garcia.txt';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              window.URL.revokeObjectURL(url);
            }}
            className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Descargar CV
          </button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center space-x-6 mb-12"
        >
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-6 h-6" />
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6 text-gray-400 dark:text-gray-500" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
