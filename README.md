# 🎨 MoodCanvas - Tu Diario Emocional Visual

<div align="center">

![MoodCanvas](https://img.shields.io/badge/MoodCanvas-v1.0.0-blueviolet)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

**Expresa tus emociones a través del arte creativo**

[🚀 Inicio Rápido](#-inicio-rápido) | [✨ Características](#-características) | [📖 Documentación](#-documentación) | [🎯 Uso](#-cómo-usar)

</div>

---

## 📋 Descripción

**MoodCanvas** es una aplicación web innovadora que combina el seguimiento emocional con la expresión artística. A diferencia de los diarios tradicionales, MoodCanvas te permite expresar cómo te sientes dibujando, pintando y creando arte visual en un lienzo interactivo.

### 🌟 ¿Por qué MoodCanvas?

- **Expresión Visual**: Las palabras a veces no son suficientes. Pinta tus emociones.
- **Terapia Artística**: El arte es una forma comprobada de procesar emociones.
- **Seguimiento Emocional**: Analiza patrones en tu estado de ánimo a lo largo del tiempo.
- **Privacidad Total**: Tus obras se guardan localmente en tu dispositivo.
- **Sin Barreras**: No necesitas ser artista, solo expresarte.

---

## ✨ Características

### 🔐 Sistema de Autenticación
- **Login/Registro**: Crea tu cuenta para guardar tus obras de forma segura
- **Modo Invitado**: Prueba la app sin registrarte
- **Almacenamiento Local**: Datos privados en tu dispositivo

### 🎨 Canvas Creativo Interactivo
- **Herramientas de Dibujo**:
  - 🖌️ Pincel con tamaño ajustable (1-50px)
  - 🧹 Borrador para correcciones
  - 🪣 Relleno de color instantáneo
  - 🗑️ Limpieza completa del canvas
  - ✨ Generador de arte aleatorio
  
- **Paleta de Colores**:
  - 16 colores predefinidos
  - Selector de color personalizado
  - Colores optimizados para expresión emocional

### 😊 Sistema de Estados de Ánimo
- **8 Emociones Predefinidas**:
  - 😊 Feliz
  - 😌 Tranquilo
  - 😢 Triste
  - 😠 Enojado
  - 😰 Ansioso
  - 🤔 Pensativo
  - 😴 Cansado
  - 🥰 Enamorado

- Cada emoción tiene colores asociados para inspirar tu arte

### 🖼️ Galería Personal
- **Organización Visual**: Grid responsivo de todas tus obras
- **Filtros Inteligentes**: Filtra por estado de ánimo
- **Estadísticas Emocionales**:
  - Gráficos de barras por emoción
  - Porcentajes de cada estado de ánimo
  - Contador total de obras
- **Acciones**:
  - Ver detalles en modal fullscreen
  - Descargar obras como PNG
  - Eliminar obras individuales

### ⚙️ Configuración Personalizable
- **Perfil de Usuario**:
  - Avatar generado automáticamente
  - Nombre de usuario
  - Email (si no es invitado)
  
- **Temas Visuales**:
  - 🌈 Gradiente (predeterminado)
  - ☀️ Claro
  - 🌙 Oscuro

- **Preferencias** (usuarios registrados):
  - 🔔 Notificaciones
  - 💾 Guardado automático
  - ⏰ Recordatorio diario

- **Gestión de Datos**:
  - Borrar todas las obras
  - Eliminar cuenta (usuarios registrados)

### ❓ Centro de Ayuda Completo
- **Tutoriales Interactivos**:
  - 🚀 Primeros Pasos
  - 🎨 Usar el Canvas
  - 🖼️ Gestionar Galería
  - ⚙️ Configuración
  - 💡 Tips Creativos

- **Preguntas Frecuentes**: 6 FAQs expandibles
- **Soporte Rápido**: Accesos directos a funciones principales

---

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm (viene con Node.js)

### Instalación

```bash
# 1. Navegar a la carpeta del proyecto
cd MoodCanvas

# 2. Instalar dependencias
npm install

# 3. Iniciar la aplicación
npm start
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

### Script de Inicio Rápido

También puedes usar el script incluido:

```bash
# Hacer el script ejecutable (solo la primera vez)
chmod +x start.sh

# Ejecutar
./start.sh
```

---

## 🎯 Cómo Usar

### 1️⃣ Primer Uso

1. **Abre la aplicación** en tu navegador
2. **Elige una opción**:
   - **Registrarte**: Crea una cuenta con usuario, email y contraseña
   - **Iniciar Sesión**: Si ya tienes cuenta
   - **Modo Invitado**: Prueba sin registrarte

### 2️⃣ Crear tu Primera Obra

1. En la página principal, **selecciona tu estado de ánimo**
2. Se abrirá el canvas con un fondo sugerido según tu emoción
3. **Usa las herramientas**:
   - Selecciona el pincel
   - Elige un color
   - Ajusta el tamaño
   - ¡Dibuja libremente!
4. Cuando termines, haz clic en **"💾 Guardar"**
5. Dale un título a tu obra
6. ¡Guardado!

### 3️⃣ Explorar tu Galería

1. Haz clic en **"🖼️ Galería"** en el menú
2. Ve todas tus obras organizadas
3. **Analiza tus estadísticas** emocionales
4. **Filtra** por estado de ánimo
5. **Haz clic** en cualquier obra para ver detalles

### 4️⃣ Personalizar Configuración

1. Ve a **"⚙️ Configuración"**
2. Cambia tu **tema visual**
3. Activa/desactiva **preferencias**
4. Gestiona tus **datos**

### 5️⃣ Buscar Ayuda

1. Entra a **"❓ Ayuda"**
2. Navega por los **tutoriales**
3. Lee las **preguntas frecuentes**
4. Descubre **tips creativos**

---

## 📖 Documentación

### Estructura del Proyecto

```
MoodCanvas/
├── public/
│   └── index.html          # HTML principal
├── src/
│   ├── contexts/
│   │   └── AuthContext.js  # Contexto de autenticación
│   ├── pages/
│   │   ├── Login.js        # Página de login/registro
│   │   ├── Home.js         # Página principal
│   │   ├── Canvas.js       # Canvas de dibujo
│   │   ├── Gallery.js      # Galería de obras
│   │   ├── Settings.js     # Configuración
│   │   └── Help.js         # Centro de ayuda
│   ├── App.js              # Componente principal
│   ├── App.css             # Estilos globales
│   ├── index.js            # Punto de entrada
│   └── index.css           # Estilos base
├── package.json            # Dependencias
└── README.md              # Este archivo
```

### Tecnologías Utilizadas

- **React 18.2.0**: Framework principal
- **React Router DOM 6.20.0**: Navegación entre páginas
- **HTML5 Canvas API**: Para el dibujo interactivo
- **CSS3**: Estilos modernos con gradientes y animaciones
- **LocalStorage**: Almacenamiento de datos del usuario

### Almacenamiento de Datos

Los datos se guardan en el LocalStorage del navegador:

- `moodcanvas_user`: Usuario actual (sin contraseña)
- `moodcanvas_users`: Array de todos los usuarios
- `moodcanvas_artworks`: Array de todas las obras
- `moodcanvas_guest`: Flag de modo invitado

---

## 🎨 Características Técnicas

### Responsive Design
- Totalmente adaptable a móviles, tablets y escritorio
- Grid fluido que se adapta a cualquier tamaño
- Touch-friendly para dispositivos móviles

### Animaciones
- Transiciones suaves con cubic-bezier
- Animaciones de entrada (fadeIn, slideIn)
- Efectos hover interactivos
- Loading states elegantes

### Accesibilidad
- Controles intuitivos
- Feedback visual claro
- Mensajes de error descriptivos
- Navegación por teclado

---

## 💡 Tips para Desarrolladores

### Agregar Nuevos Moods

En `Home.js`, agrega al array `moods`:

```javascript
{ emoji: '🤩', name: 'Emocionado', color: '#ff6b6b' }
```

### Personalizar Colores

En `Canvas.js`, modifica el array `colors`:

```javascript
const colors = [
  '#tuColor', // Agrega más colores
  // ...
];
```

### Modificar Temas

En `Settings.js`, agrega opciones al array de temas.

---

## 🌐 Navegación

La aplicación usa React Router con las siguientes rutas:

- `/login` - Login/Registro (pública)
- `/` - Home (protegida)
- `/canvas` - Canvas de dibujo (protegida)
- `/gallery` - Galería (protegida)
- `/settings` - Configuración (protegida)
- `/help` - Ayuda (protegida)

---

## 🔒 Seguridad y Privacidad

- ⚠️ **Nota**: Esta es una aplicación de demostración. Las contraseñas se guardan en texto plano en LocalStorage.
- Para producción, implementa:
  - Encriptación de contraseñas (bcrypt)
  - Backend con base de datos
  - HTTPS
  - Autenticación con JWT

---

## 🚧 Funcionalidades Futuras

- [ ] Backend con Node.js y MongoDB
- [ ] Autenticación con Google/Facebook
- [ ] Compartir obras en redes sociales
- [ ] Modo colaborativo
- [ ] Más herramientas de dibujo (formas, texto)
- [ ] Capas múltiples
- [ ] Exportar en diferentes formatos
- [ ] Calendario emocional
- [ ] Notificaciones push reales
- [ ] PWA (Progressive Web App)

---

## 🤝 Contribuir

¿Quieres mejorar MoodCanvas? ¡Contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/nuevaCaracteristica`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

Creado con 💜 por el equipo de Devshouse

---

## 📞 Contacto

¿Preguntas? ¿Sugerencias?

- GitHub: [devshouse-learn](https://github.com/devshouse-learn)
- Email: soporte@devshouse.com

---

<div align="center">

### 🎨 ¡Empieza a pintar tus emociones hoy! 🎨

**MoodCanvas - Donde el arte encuentra las emociones**

⭐ Si te gusta este proyecto, dale una estrella ⭐

</div>
