import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const { login, register, loginAsGuest } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        // Inicio de sesión
        if (!formData.email || !formData.password) {
          setError('Por favor completa todos los campos');
          return;
        }
        login(formData.email, formData.password);
        navigate('/');
      } else {
        // Registro
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
          setError('Por favor completa todos los campos');
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Las contraseñas no coinciden');
          return;
        }
        if (formData.password.length < 6) {
          setError('La contraseña debe tener al menos 6 caracteres');
          return;
        }
        register(formData.username, formData.email, formData.password);
        navigate('/');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate('/');
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      <div className="login-content fade-in">
        <div className="login-header">
          <div className="logo">
            <div className="logo-icon">🎨</div>
            <h1>MoodCanvas</h1>
          </div>
          <p className="tagline">Pinta tus emociones, crea tu historia</p>
        </div>

        <div className="login-card">
          <div className="card-tabs">
            <button 
              className={isLogin ? 'active' : ''}
              onClick={() => setIsLogin(true)}
            >
              Iniciar Sesión
            </button>
            <button 
              className={!isLogin ? 'active' : ''}
              onClick={() => setIsLogin(false)}
            >
              Registrarse
            </button>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="error-message">{error}</div>}

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="username">Nombre de usuario</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Tu nombre creativo"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirmar contraseña</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block">
              {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
            </button>
          </form>

          <div className="divider">
            <span>o</span>
          </div>

          <button 
            className="btn btn-guest btn-block"
            onClick={handleGuestLogin}
          >
            <span className="guest-icon">👤</span>
            Continuar como Invitado
          </button>

          <div className="login-footer">
            <p>
              {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
              {' '}
              <button className="link-button" onClick={toggleMode}>
                {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
              </button>
            </p>
          </div>
        </div>

        <div className="features-preview">
          <div className="feature">
            <span className="feature-icon">🎨</span>
            <span>Canvas Creativo</span>
          </div>
          <div className="feature">
            <span className="feature-icon">😊</span>
            <span>Tracking Emocional</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🖼️</span>
            <span>Galería Personal</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✨</span>
            <span>Arte Generativo</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
