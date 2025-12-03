import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Help.css';

function Help() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('inicio');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const tutorials = [
    {
      id: 'inicio',
      icon: '🚀',
      title: 'Primeros Pasos',
      content: `
        <h3>Bienvenido a MoodCanvas</h3>
        <p>MoodCanvas es tu diario emocional visual donde puedes expresar cómo te sientes a través del arte.</p>
        
        <h4>¿Cómo comenzar?</h4>
        <ol>
          <li><strong>Selecciona tu estado de ánimo:</strong> En la página principal, elige el emoji que mejor represente cómo te sientes.</li>
          <li><strong>Crea tu arte:</strong> Usa el lienzo para dibujar, pintar o crear patrones que expresen tus emociones.</li>
          <li><strong>Guarda tu obra:</strong> Dale un título significativo y guarda tu creación en la galería.</li>
          <li><strong>Revisa tus patrones:</strong> Visita tu galería para ver cómo evolucionan tus emociones.</li>
        </ol>
      `
    },
    {
      id: 'canvas',
      icon: '🎨',
      title: 'Usar el Canvas',
      content: `
        <h3>Herramientas de Dibujo</h3>
        
        <h4>Pincel 🖌️</h4>
        <p>La herramienta principal para dibujar. Ajusta el tamaño y elige tu color favorito.</p>
        
        <h4>Borrador 🧹</h4>
        <p>Elimina partes de tu dibujo que no te gusten.</p>
        
        <h4>Rellenar 🪣</h4>
        <p>Llena todo el canvas con el color seleccionado.</p>
        
        <h4>Limpiar 🗑️</h4>
        <p>Borra todo el canvas y comienza de nuevo.</p>
        
        <h4>Arte Aleatorio ✨</h4>
        <p>Genera arte generativo automático basado en algoritmos creativos.</p>
        
        <h4>Paleta de Colores</h4>
        <p>16 colores predefinidos + selector de color personalizado para infinitas posibilidades.</p>
      `
    },
    {
      id: 'gallery',
      icon: '🖼️',
      title: 'Tu Galería',
      content: `
        <h3>Gestiona tus Obras</h3>
        
        <h4>Ver Estadísticas 📊</h4>
        <p>Analiza tus patrones emocionales con gráficos visuales que muestran qué emociones experimentas más.</p>
        
        <h4>Filtrar por Estado</h4>
        <p>Usa los filtros para ver solo obras de un estado de ánimo específico.</p>
        
        <h4>Descargar Obras</h4>
        <p>Haz clic en cualquier obra para verla en detalle y descargarla como imagen PNG.</p>
        
        <h4>Eliminar Obras</h4>
        <p>Puedes eliminar obras que ya no quieras conservar desde la vista de detalle.</p>
      `
    },
    {
      id: 'settings',
      icon: '⚙️',
      title: 'Configuración',
      content: `
        <h3>Personaliza tu Experiencia</h3>
        
        <h4>Temas Visuales</h4>
        <p>Elige entre tres temas: Gradiente, Claro u Oscuro.</p>
        
        <h4>Notificaciones</h4>
        <p>Activa para recibir avisos sobre nuevas funciones.</p>
        
        <h4>Guardado Automático</h4>
        <p>Guarda tus obras automáticamente mientras trabajas.</p>
        
        <h4>Recordatorio Diario</h4>
        <p>Recibe una notificación diaria para expresar tus emociones.</p>
        
        <h4>Gestión de Datos</h4>
        <p>Controla tus datos: borra obras o elimina tu cuenta si es necesario.</p>
      `
    },
    {
      id: 'tips',
      icon: '💡',
      title: 'Tips Creativos',
      content: `
        <h3>Saca el Máximo Provecho</h3>
        
        <h4>Experimenta con Colores</h4>
        <p>Los colores transmiten emociones. Azul para calma, rojo para pasión, amarillo para alegría.</p>
        
        <h4>No Busques Perfección</h4>
        <p>El objetivo es expresarte, no crear obras maestras. Deja fluir tus emociones.</p>
        
        <h4>Usa el Arte Generativo</h4>
        <p>Cuando no sepas por dónde empezar, usa la función de arte aleatorio como inspiración.</p>
        
        <h4>Crea Rutinas</h4>
        <p>Dedica 5-10 minutos diarios para expresar cómo te sientes. Es terapéutico.</p>
        
        <h4>Revisa tu Progreso</h4>
        <p>Las estadísticas te ayudan a identificar patrones emocionales a lo largo del tiempo.</p>
        
        <h4>Modo Invitado</h4>
        <p>Prueba la app sin registrarte, pero recuerda que tus obras solo se guardan localmente.</p>
      `
    }
  ];

  const faqs = [
    {
      q: '¿Necesito registrarme para usar MoodCanvas?',
      a: 'No necesariamente. Puedes usar el modo invitado para probar la aplicación, pero tus obras solo se guardarán en este dispositivo. Registrarte te permite guardar tus datos de forma más segura.'
    },
    {
      q: '¿Mis obras están seguras?',
      a: 'Todas tus obras se guardan en el almacenamiento local de tu navegador. Si usas el modo invitado o cuentas registradas, tus datos permanecen privados en tu dispositivo.'
    },
    {
      q: '¿Puedo usar MoodCanvas en mi celular?',
      a: '¡Absolutamente! MoodCanvas está optimizado para funcionar en cualquier dispositivo: computadora, tablet o smartphone.'
    },
    {
      q: '¿Qué hago si pierdo mis obras?',
      a: 'Las obras se guardan en el almacenamiento local del navegador. Si limpias los datos del navegador, las obras se perderán. Te recomendamos descargar tus obras favoritas como respaldo.'
    },
    {
      q: '¿Puedo compartir mis obras?',
      a: 'Sí, puedes descargar tus obras como imágenes PNG desde la galería y compartirlas en redes sociales o enviarlas por mensajería.'
    },
    {
      q: '¿El arte generativo es diferente cada vez?',
      a: 'Sí, cada vez que uses la función de arte aleatorio, se generará un patrón único basado en algoritmos creativos.'
    }
  ];

  const currentTutorial = tutorials.find(t => t.id === activeSection);

  return (
    <div className="help-container">
      <div className="help-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Volver
        </button>
        <h1>❓ Centro de Ayuda</h1>
        <div></div>
      </div>

      <div className="help-content fade-in">
        <aside className="help-sidebar">
          <h2>Tutoriales</h2>
          <nav className="tutorial-nav">
            {tutorials.map((tutorial) => (
              <button
                key={tutorial.id}
                className={`tutorial-item ${activeSection === tutorial.id ? 'active' : ''}`}
                onClick={() => setActiveSection(tutorial.id)}
              >
                <span className="tutorial-icon">{tutorial.icon}</span>
                <span>{tutorial.title}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="help-main">
          <div className="tutorial-content">
            <div className="tutorial-header">
              <span className="tutorial-icon-large">{currentTutorial.icon}</span>
              <h2>{currentTutorial.title}</h2>
            </div>
            <div 
              className="tutorial-body"
              dangerouslySetInnerHTML={{ __html: currentTutorial.content }}
            />
          </div>

          <div className="faq-section">
            <h2>Preguntas Frecuentes</h2>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className={`faq-item ${expandedFaq === index ? 'expanded' : ''}`}
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  <div className="faq-question">
                    <h3>{faq.q}</h3>
                    <span className="faq-icon">{expandedFaq === index ? '−' : '+'}</span>
                  </div>
                  {expandedFaq === index && (
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="support-card">
            <h3>¿Necesitas más ayuda?</h3>
            <p>Si tienes alguna pregunta o sugerencia, no dudes en contactarnos.</p>
            <div className="support-buttons">
              <button className="support-btn" onClick={() => navigate('/')}>
                🏠 Volver al Inicio
              </button>
              <button className="support-btn" onClick={() => navigate('/canvas')}>
                🎨 Crear Obra
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Help;
