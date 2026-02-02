# ⚡ PromptForge

Una landing page moderna para vender prompts de Gemini AI para imágenes y videos.

## 🚀 Demo Rápida

Simplemente abre `index.html` en tu navegador para ver la página.

**Para mejor experiencia, usa un servidor local:**

```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .

# Con PHP
php -S localhost:8000
```

Luego abre [http://localhost:8000](http://localhost:8000)

## ✨ Características

- **Partículas interactivas** - Fondo animado que reacciona al cursor
- **Bilingüe** - Español e Inglés con un clic
- **Diseño moderno** - Tema oscuro con acentos violeta/púrpura
- **Animaciones suaves** - Scroll reveal y efectos hover
- **100% Responsive** - Se adapta a móvil, tablet y desktop
- **Glassmorphism** - Cards con efecto de cristal

## 📁 Estructura

```
venta-prompts/
├── index.html          # Página principal
├── css/
│   ├── variables.css   # Colores, tipografía, espaciado
│   ├── base.css        # Reset y estilos base
│   ├── components.css  # Componentes reutilizables
│   └── animations.css  # Keyframes y transiciones
├── js/
│   ├── particles.js    # Sistema de partículas interactivo
│   ├── i18n.js         # Internacionalización ES/EN
│   └── main.js         # Lógica principal
└── assets/images/      # Imágenes de ejemplo
```

## 🎨 Personalización

### Cambiar colores
Edita `css/variables.css`:
```css
--accent-primary: #6366f1;    /* Violeta principal */
--accent-secondary: #8b5cf6;  /* Púrpura */
```

### Cambiar textos
Edita las traducciones en `js/i18n.js`

### Añadir links de contacto
En `index.html`, busca la sección de contacto y reemplaza:
- `https://wa.me/TUNUMERO` → tu número de WhatsApp
- `https://t.me/TUUSUARIO` → tu usuario de Telegram
- `mailto:tu@email.com` → tu email

## 🚢 Despliegue en Render

1. Sube este proyecto a GitHub
2. En [Render](https://render.com), crea un nuevo "Static Site"
3. Conecta tu repositorio
4. Publish directory: `.` (raíz)
5. ¡Listo!

## 📝 Licencia

Creado por PromptForge. Uso libre para proyectos personales y comerciales.
