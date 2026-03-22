import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Proyectos from './components/Proyectos';
import Skills from './components/Skills';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

function App() {
  return (
    <div className="full-width min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Header />
      <Hero />
      <Proyectos />
      <Skills />
      <Contacto />
      <Footer />
    </div>
  );
}

export default App;
