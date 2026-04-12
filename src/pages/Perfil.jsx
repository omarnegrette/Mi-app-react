import { useState } from "react";

const Perfil = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const publicaciones = [
    { id: 1, texto: "¡Qué hermoso día para salir!", likes: 12, comentarios: 3 },
    { id: 2, texto: "Acabo de terminar un gran proyecto 🚀", likes: 34, comentarios: 8 },
    { id: 3, texto: "Disfrutando del fin de semana con amigos.", likes: 21, comentarios: 5 },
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
        .avatar {
          width: 90px; height: 90px; border-radius: 50%;
          background-color: #546e7a; color: white;
          display: flex; align-items: center; justify-content: center;
          font-size: 2.5rem; margin: 0 auto 12px auto;
        }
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
        <div className="w3-container w3-content" style={{ maxWidth: "650px", marginTop: "80px" }}>

          {/* Tarjeta perfil */}
          <div className="w3-card-4 w3-round-xlarge w3-white w3-margin-bottom">
            <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-24" style={{ textAlign: "center" }}>
              <div className="avatar">
                <i className="fa fa-user"></i>
              </div>
              <h2 style={{ margin: "0 0 4px 0" }}>Nombre de Usuario</h2>
              <p style={{ margin: 0, opacity: 0.85 }}>usuario@email.com</p>
            </div>

            {/* Stats */}
            <div className="w3-container w3-padding-16" style={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
              <div>
                <strong>128</strong>
                <p style={{ margin: 0, color: "#666", fontSize: "0.85rem" }}>Amigos</p>
              </div>
              <div>
                <strong>34</strong>
                <p style={{ margin: 0, color: "#666", fontSize: "0.85rem" }}>Publicaciones</p>
              </div>
              <div>
                <strong>5</strong>
                <p style={{ margin: 0, color: "#666", fontSize: "0.85rem" }}>Grupos</p>
              </div>
            </div>

            <div className="w3-container w3-padding-16" style={{ textAlign: "center" }}>
              <a href="/configuracion">
                <button className="w3-button w3-theme-d2 w3-round">
                  <i className="fa fa-edit"></i> Editar perfil
                </button>
              </a>
            </div>
          </div>

          {/* Publicaciones */}
          <h4><i className="fa fa-th-list"></i> Publicaciones</h4>
          {publicaciones.map((p) => (
            <div key={p.id} className="w3-card-4 w3-round-large w3-white w3-margin-bottom">
              <div className="w3-container w3-padding-16">
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "50%",
                    backgroundColor: "#546e7a", color: "white",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <i className="fa fa-user"></i>
                  </div>
                  <strong>Nombre de Usuario</strong>
                </div>
                <p>{p.texto}</p>
                <div style={{ display: "flex", gap: "16px", color: "#666" }}>
                  <span><i className="fa fa-heart"></i> {p.likes}</span>
                  <span><i className="fa fa-comment"></i> {p.comentarios}</span>
                  <span><i className="fa fa-share"></i> Compartir</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Perfil;
