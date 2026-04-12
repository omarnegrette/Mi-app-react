import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Registro = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleRegistro = () => {
    navigate("/login");
  };

  return (
    <>
      <link rel="stylesheet" href="https://www.w3schools.com/w3css/5/w3.css" />
      <link rel="stylesheet" href="https://www.w3schools.com/lib/w3-theme-blue-grey.css" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />

      <div className="w3-theme-l5">
        {/* Navbar */}
        <div className="w3-top">
          <div className="w3-bar w3-theme-d2 w3-left-align w3-large">
            <button
              className="w3-bar-item w3-button w3-hide-medium w3-hide-large w3-right w3-padding-large w3-hover-white w3-large w3-theme-d2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i className="fa fa-bars"></i>
            </button>
            <Link to="/login" className="w3-bar-item w3-button w3-padding-large w3-theme-d4">
              <i className="fa fa-home w3-margin-right"></i>Logo
            </Link>
            <Link to="/login" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-sign-in"></i> Iniciar sesión
            </Link>
            <Link to="/registro" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-user-plus"></i> Registrarse
            </Link>
          </div>
        </div>

        {/* Navbar móvil */}
        {menuOpen && (
          <div className="w3-bar-block w3-theme-d2 w3-large" style={{ marginTop: "46px" }}>
            <Link to="/login" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>Inicio</Link>
            <Link to="/login" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>Iniciar sesión</Link>
            <Link to="/registro" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>Registrarse</Link>
          </div>
        )}

        {/* Contenedor principal */}
        <div className="w3-container w3-content" style={{ maxWidth: "500px", marginTop: "100px" }}>
          <div className="w3-card-4 w3-round-xlarge w3-white">
            <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16">
              <h2 className="w3-center">Crear cuenta</h2>
            </div>
            <div className="w3-container w3-padding-24">
              <div className="w3-section">
                <label><i className="fa fa-user"></i> Nombre completo</label>
                <input className="w3-input w3-border w3-round" type="text" placeholder="Tu nombre" />
              </div>
              <div className="w3-section">
                <label><i className="fa fa-envelope"></i> Correo electrónico</label>
                <input className="w3-input w3-border w3-round" type="email" placeholder="tu@email.com" />
              </div>
              <div className="w3-section">
                <label><i className="fa fa-lock"></i> Contraseña</label>
                <input className="w3-input w3-border w3-round" type="password" placeholder="********" />
              </div>
              <div className="w3-section">
                <label><i className="fa fa-lock"></i> Confirmar contraseña</label>
                <input className="w3-input w3-border w3-round" type="password" placeholder="********" />
              </div>
              <div className="w3-section">
                <button
                  className="w3-button w3-theme-d2 w3-round w3-block w3-section"
                  onClick={handleRegistro}
                >
                  <i className="fa fa-user-plus"></i> Registrarse
                </button>
              </div>
              <p className="w3-center">¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Registro;
