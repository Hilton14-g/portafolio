import React, { useState } from 'react';
import { Github, ExternalLink, Code, Palette, Smartphone, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';


const Proyectos = () => {
  const [filter, setFilter] = useState('todos');

  const proyectos = [
    {
      id: 1,
      title: 'Adivina el Número',
      description: 'Juego interactivo donde el usuario debe adivinar un número secreto con estadísticas de partidas, sistema de puntuación y diferentes niveles de dificultad.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['Python', 'Random', 'Time'],
      category: 'python',
      github: 'https://github.com/Hilton14-g/python-projects/blob/main/adivina_el_numero.py',
      demo: '#',
      icon: Code
    },
    {
      id: 2,
      title: 'Generador de Contraseñas',
      description: 'Herramienta segura para generar contraseñas aleatorias con diferentes niveles de complejidad, opciones de personalización y validación de seguridad.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['Python', 'Secrets', 'String'],
      category: 'python',
      github: 'https://github.com/Hilton14-g/python-projects/blob/main/generador_contrase%C3%B1as.py',
      demo: '#',
      icon: Code
    },
    {
      id: 3,
      title: 'Juego del Ahorcado',
      description: 'Juego clásico del ahorcado con múltiples categorías de palabras, sistema de puntuación, estadísticas detalladas e interfaz gráfica en consola.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['Python', 'Random', 'Collections'],
      category: 'python',
      github: 'https://github.com/Hilton14-g/python-projects/blob/main/juego_ahorcado.py',
      demo: '#',
      icon: Code
    },
    {
      id: 4,
      title: 'Calculadora de Propinas',
      description: 'Aplicación práctica para calcular propinas en restaurantes con diferentes porcentajes, división de cuenta y redondeo de montos.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['Python', 'Math'],
      category: 'python',
      github: 'https://github.com/Hilton14-g/python-projects/blob/main/calculadora_propina.py',
      demo: '#',
      icon: Code
    },
    {
      id: 5,
      title: 'Piedra, Papel o Tijera',
      description: 'Implementación clásica del juego Piedra, Papel o Tijera con IA, estadísticas de victorias y modo multijugador.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['Python', 'Random'],
      category: 'python',
      github: 'https://github.com/Hilton14-g/python-projects/blob/main/piedra_papel_tijera.py',
      demo: '#',
      icon: Code
    },
    {
      id: 6,
      title: 'Reloj Digital',
      description: 'Reloj digital en tiempo real con formato 12/24 horas, alarmas programables, cronómetro y cuenta regresiva.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['Python', 'Time', 'DateTime'],
      category: 'python',
      github: 'https://github.com/Hilton14-g/python-projects/blob/main/reloj_digital.py',
      demo: '#',
      icon: Code
    },
    {
      id: 7,
      title: 'Simulador de Dados',
      description: 'Simulador completo de dados con diferentes tipos (D4, D6, D8, D10, D12, D20), sistema de apuestas y estadísticas detalladas.',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['Python', 'Random', 'Math'],
      category: 'python',
      github: 'https://github.com/Hilton14-g/python-projects/blob/main/simulador_dados.py',
      demo: '#',
      icon: Code
    },
    {
      id: 8,
      title: 'Calculadora de Propinas',
      description: 'Aplicación de consola en C# para calcular propinas en restaurantes con diferentes porcentajes, validación de entrada y formato de moneda.',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['C#', '.NET', 'Console'],
      category: 'csharp',
      github: 'https://github.com/Hilton14-g/proyectos-csharp/blob/master/calculadora_propinas.cs',
      demo: '#',
      icon: Terminal
    },
    {
      id: 9,
      title: 'Juego del Gato',
      description: 'Juego clásico de Tic-Tac-Toe implementado en C# con tablero 3x3, validación de movimientos, detección de ganador y interfaz de consola interactiva.',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&h=800&fit=crop&auto=format&cs=tinysrgb&w=1260&h=750&dpr=2&q=80',
      technologies: ['C#', '.NET', 'Arrays', 'Console'],
      category: 'csharp',
      github: 'https://github.com/Hilton14-g/proyectos-csharp/blob/master/juego_gato.cs',
      demo: '#',
      icon: Terminal
    }
  ];

  const categorias = [
    { id: 'todos', label: 'Todos' }
  ];

  const handleFilterChange = (categoryId) => {
    console.log('Cambiando filtro a:', categoryId);
    setFilter(categoryId);
  };

  const proyectosFiltrados = filter === 'todos' 
    ? proyectos 
    : proyectos.filter(proyecto => proyecto.category === filter);

  // Debug temporal mejorado
  console.log('Filter actual:', filter);
  console.log('Todos los proyectos:', proyectos.length);
  console.log('Categorías de proyectos:', [...new Set(proyectos.map(p => p.category))]);
  console.log('Proyectos filtrados:', proyectosFiltrados.length);
  console.log('Proyectos filtrados:', proyectosFiltrados.map(p => p.title));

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
    hidden: { y: 30, opacity: 0 },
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
    <section id="proyectos" className="full-width py-20 bg-gray-50 dark:bg-gray-900">
      <div className="content-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Proyectos Destacados
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explora mis trabajos más recientes donde combino creatividad y funcionalidad
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categorias.map((categoria) => (
            <button
              key={categoria.id}
              onClick={() => handleFilterChange(categoria.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                filter === categoria.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {categoria.label}
            </button>
          ))}
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {proyectosFiltrados.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No hay proyectos para mostrar</p>
            </div>
          ) : (
            proyectosFiltrados.map((proyecto) => {
              const Icon = proyecto.icon;
              return (
                <motion.div
                  key={proyecto.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={proyecto.image} 
                      alt={proyecto.title}
                      className="w-full h-full object-cover object-[50%_50%] hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  
                  <div className="p-3">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                      {proyecto.title}
                    </h3>
                    
                    <p className="text-xs text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">
                      {proyecto.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {proyecto.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <a
                        href={proyecto.github}
                        className="px-2 py-1 text-xs bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-200 shadow-sm hover:shadow-md"
                      >
                        <Github className="w-3 h-3" />
                        Código
                      </a>
                      <a
                        href={proyecto.demo}
                        className="px-2 py-1 text-xs bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-sm hover:shadow-md"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Proyectos;
