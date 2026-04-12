import { useState } from "react";

const Grupos = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const grupos = [
    { id: 1, nombre: "Fotografía", miembros: 128, descripcion: "Comparte tus mejores fotos con la comunidad." },
    { id: 2, nombre: "Tecnología", miembros: 245, descripcion: "Noticias y debates sobre tecnología e innovación." },
    { id: 3, nombre: "Música", miembros: 89, descripcion: "Para los amantes de todos los géneros musicales." },
    { id: 4, nombre: "Deportes", miembros: 312, descripcion: "Resultados, análisis y pasión por el deporte." },
  ];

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
            <a href="/grupos" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-users"></i> Grupos
            </a>
            <a href="/perfil" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-user"></i> Perfil
            </a>
          </div>
        </div>

        {menuOpen && (
          <div className="w3-bar-block w3-theme-d2 w3-large" style={{ marginTop: "46px" }}>
            <a href="/" className="w3-bar-item w3-button w3-padding-large">Inicio</a>
            <a href="/grupos" className="w3-bar-item w3-button w3-padding-large">Grupos</a>
            <a href="/perfil" className="w3-bar-item w3-button w3-padding-large">Perfil</a>
          </div>
        )}

        {/* Contenido */}
        <div className="w3-container w3-content" style={{ maxWidth: "700px", marginTop: "80px" }}>
          {/* Cabecera */}
          <div className="w3-card-4 w3-round-xlarge w3-white w3-margin-bottom">
            <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: 0 }}><i className="fa fa-users"></i> Grupos</h2>
              <button className="w3-button w3-white w3-round">
                <i className="fa fa-plus"></i> Crear grupo
              </button>
            </div>

            {/* Buscador */}
            <div className="w3-container w3-padding-16">
              <input
                className="w3-input w3-border w3-round"
                type="text"
                placeholder="Buscar grupos..."
              />
            </div>
          </div>

          {/* Lista de grupos */}
          {grupos.map((g) => (
            <div key={g.id} className="w3-card-4 w3-round-large w3-white w3-margin-bottom">
              <div className="w3-container w3-padding-16" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ margin: "0 0 4px 0" }}>
                    <i className="fa fa-users w3-margin-right"></i>{g.nombre}
                  </h4>
                  <p style={{ margin: "0 0 4px 0", color: "#666" }}>{g.descripcion}</p>
                  <small><i className="fa fa-user"></i> {g.miembros} miembros</small>
                </div>
                <button className="w3-button w3-theme-d2 w3-round">
                  Unirse
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Grupos;
