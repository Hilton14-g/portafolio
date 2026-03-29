# Portafolio Profesional - Hilton Jurith Rivas Garcia

## Descripción

Portafolio web moderno y responsivo desarrollado con React.js y Vite. Diseñado para showcase de proyectos profesionales, habilidades y contacto.

## ✨ Características

- 🎨 **Diseño Moderno**: Interfaz elegante con Tailwind CSS
- 🌙 **Dark Mode**: Soporte completo para modo oscuro/claro
- 📱 **Responsive**: Optimizado para todos los dispositivos
- ⚡ **Performance**: Construido con Vite para máxima velocidad
- 🎭 **Animaciones**: Efectos suaves con Framer Motion
- 🔗 **Links Sociales**: Integración con GitHub, LinkedIn y WhatsApp
- 📄 **Proyectos Dinámicos**: Showcase interactivo de proyectos

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Framework principal
- **Vite** - Build tool y desarrollo rápido
- **Tailwind CSS** - Framework de estilos
- **Framer Motion** - Librería de animaciones
- **Lucide React** - Iconos modernos

### Herramientas
- **ESLint** - Linting de código
- **PostCSS** - Procesamiento de CSS

## 📁 Estructura del Proyecto

```
portafolio/
├── public/
│   ├── imagenes/          # Imágenes de proyectos
│   
├── src/
│   ├── components/
│   │   ├── Hero.jsx      # Sección principal
│   │   ├── Header.jsx    # Navegación y dark mode
│   │   ├── Proyectos.jsx # Showcase de proyectos
│   │   ├── Skills.jsx    # Habilidades técnicas
│   │   ├── Contacto.jsx  # Formulario de contacto
│   │   └── Footer.jsx    # Pie de página
│   ├── App.jsx           # Componente principal
│   ├── index.css         # Estilos globales
│   └── main.jsx          # Punto de entrada
├── package.json
├── tailwind.config.js
└── README.md
```

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/Hilton14-g/portafolio.git
cd portafolio
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en navegador**
```
http://localhost:5173
```

## 📦 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Previsualizar build
npm run lint     # Linting de código
```

## 🎯 Personalización

### Agregar Nuevos Proyectos
Edita `src/components/Proyectos.jsx` y agrega nuevos objetos al array `proyectos`:

```javascript
{
  id: nuevo_id,
  title: 'Título del Proyecto',
  description: 'Descripción detallada...',
  image: '/ruta/imagen.jpg',
  technologies: ['Tecnología1', 'Tecnología2'],
  category: 'categoria',
  github: 'https://github.com/usuario/repo',
  demo: 'https://demo-url.com', // opcional
  icon: Code
}
```

### Actualizar Información de Contacto
Edita los siguientes archivos:
- `src/components/Hero.jsx` - Links sociales principales
- `src/components/Footer.jsx` - Links del footer
- `src/components/Contacto.jsx` - Información de contacto

### Modificar Skills
Edita `src/components/Skills.jsx` para actualizar habilidades técnicas.

## 🌐 Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio a [Vercel](https://vercel.com)
2. Configura automáticamente
3. Deploy automático en cada push

### Netlify
1. Conecta repositorio a [Netlify](https://netlify.com)
2. Configura build command: `npm run build`
3. Directorio de publicación: `dist`

### GitHub Pages
```bash
npm run build
# Subir carpeta dist a rama gh-pages
```

## 🔧 Configuración

### Variables de Entorno
Crea archivo `.env.local` para variables sensibles:
```env
VITE_EMAIL_SERVICE=your_service
VITE_EMAIL_TEMPLATE=your_template
```

### Tailwind CSS
Configuración en `tailwind.config.js`:
- Dark mode habilitado
- Colores personalizados
- Breakpoints responsive

## 📈 Optimización

### Performance
- Lazy loading de imágenes
- Code splitting automático con Vite
- Optimización de assets

### SEO
- Meta tags configurados
- Open Graph ready
- Semantic HTML5

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo licencia MIT. Ver archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**Hilton Jurith Rivas Garcia**
- GitHub: [@Hilton14-g](https://github.com/Hilton14-g)
- LinkedIn: [Hilton Rivas Garcia](https://www.linkedin.com/in/hilton-rivas-garcia-788620314/)
- Email: rivasgarciahilton@gmail.com
- WhatsApp: +51 983 835 445

## 🙏 Agradecimientos

- [React](https://reactjs.org/) - Framework principal
- [Vite](https://vitejs.dev/) - Herramienta de build
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Framer Motion](https://www.framer.com/motion/) - Animaciones

---

⭐ Si te gusta este proyecto, no olvides darle una estrella!