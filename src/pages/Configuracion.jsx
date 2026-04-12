import { useState } from "react";

const Configuracion = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificaciones, setNotificaciones] = useState(true);
  const [privacidad, setPrivacidad] = useState("publico");

  return (
    <>
      <link rel="stylesheet" href="https://www.w3schools.com/w3css/5/w3.css" />
      <link rel="stylesheet" href="https://www.w3schools.com/lib/w3-theme-blue-grey.css" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />

      <style>{`
        html, body, h1, h2, h3, h4, h5 { font-family: "Open Sans", sans-serif; }
        body { background-color: #f1f1f1; }
      `}</style>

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
            <a href="/" className="w3-bar-item w3-button w3-padding-large w3-theme-d4">
              <i className="fa fa-home w3-margin-right"></i>Logo
            </a>
            <a href="/perfil" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-user"></i> Perfil
            </a>
            <a href="/configuracion" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-cog"></i> Configuración
            </a>
          </div>
        </div>

        {menuOpen && (
          <div className="w3-bar-block w3-theme-d2 w3-large" style={{ marginTop: "46px" }}>
            <a href="/" className="w3-bar-item w3-button w3-padding-large">Inicio</a>
            <a href="/perfil" className="w3-bar-item w3-button w3-padding-large">Perfil</a>
            <a href="/configuracion" className="w3-bar-item w3-button w3-padding-large">Configuración</a>
          </div>
        )}

        {/* Contenido */}
        <div className="w3-container w3-content" style={{ maxWidth: "600px", marginTop: "80px" }}>
          <div className="w3-card-4 w3-round-xlarge w3-white">
            <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16">
              <h2 className="w3-center"><i className="fa fa-cog"></i> Configuración</h2>
            </div>

            <div className="w3-container w3-padding-24">

              {/* Sección cuenta */}
              <h4><i className="fa fa-user-circle"></i> Cuenta</h4>
              <div className="w3-section">
                <label>Nombre de usuario</label>
                <input className="w3-input w3-border w3-round" type="text" placeholder="Tu nombre de usuario" />
              </div>
              <div className="w3-section">
                <label>Correo electrónico</label>
                <input className="w3-input w3-border w3-round" type="email" placeholder="tu@email.com" />
              </div>
              <div className="w3-section">
                <label>Nueva contraseña</label>
                <input className="w3-input w3-border w3-round" type="password" placeholder="********" />
              </div>

              <hr />

              {/* Sección privacidad */}
              <h4><i className="fa fa-lock"></i> Privacidad</h4>
              <div className="w3-section">
                <label>Visibilidad del perfil</label>
                <select
                  className="w3-select w3-border w3-round"
                  value={privacidad}
                  onChange={(e) => setPrivacidad(e.target.value)}
                >
                  <option value="publico">Público</option>
                  <option value="amigos">Solo amigos</option>
                  <option value="privado">Privado</option>
                </select>
              </div>

              <hr />

              {/* Sección notificaciones */}
              <h4><i className="fa fa-bell"></i> Notificaciones</h4>
              <div className="w3-section" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <input
                  type="checkbox"
                  className="w3-check"
                  checked={notificaciones}
                  onChange={(e) => setNotificaciones(e.target.checked)}
                />
                <label>Recibir notificaciones por correo</label>
              </div>

              <hr />

              <button className="w3-button w3-theme-d2 w3-round w3-block w3-section">
                <i className="fa fa-save"></i> Guardar cambios
              </button>

              <button className="w3-button w3-red w3-round w3-block w3-section">
                <i className="fa fa-trash"></i> Eliminar cuenta
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Configuracion;
