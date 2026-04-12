import { useState } from "react";

const Chat = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState([
    { id: 1, usuario: "Ana", texto: "¡Hola! ¿Cómo estás?", propio: false },
    { id: 2, usuario: "Tú", texto: "¡Muy bien, gracias!", propio: true },
  ]);

  const enviarMensaje = () => {
    if (mensaje.trim() === "") return;
    setMensajes([...mensajes, { id: Date.now(), usuario: "Tú", texto: mensaje, propio: true }]);
    setMensaje("");
  };

  return (
    <>
      <link rel="stylesheet" href="https://www.w3schools.com/w3css/5/w3.css" />
      <link rel="stylesheet" href="https://www.w3schools.com/lib/w3-theme-blue-grey.css" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />

      <style>{`
        html, body, h1, h2, h3, h4, h5 { font-family: "Open Sans", sans-serif; }
        body { background-color: #f1f1f1; }
        .burbuja-propia { background-color: #546e7a; color: white; border-radius: 18px 18px 4px 18px; }
        .burbuja-otro { background-color: #e0e0e0; color: #333; border-radius: 18px 18px 18px 4px; }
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
            <a href="/chat" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-comments"></i> Chat
            </a>
            <a href="/perfil" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
              <i className="fa fa-user"></i> Perfil
            </a>
          </div>
        </div>

        {menuOpen && (
          <div className="w3-bar-block w3-theme-d2 w3-large" style={{ marginTop: "46px" }}>
            <a href="/" className="w3-bar-item w3-button w3-padding-large">Inicio</a>
            <a href="/chat" className="w3-bar-item w3-button w3-padding-large">Chat</a>
            <a href="/perfil" className="w3-bar-item w3-button w3-padding-large">Perfil</a>
          </div>
        )}

        {/* Contenedor chat */}
        <div className="w3-container w3-content" style={{ maxWidth: "600px", marginTop: "80px" }}>
          <div className="w3-card-4 w3-round-xlarge w3-white">
            {/* Cabecera */}
            <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16">
              <h3 className="w3-center"><i className="fa fa-comments"></i> Chat</h3>
            </div>

            {/* Mensajes */}
            <div className="w3-container w3-padding" style={{ height: "350px", overflowY: "auto" }}>
              {mensajes.map((m) => (
                <div
                  key={m.id}
                  className="w3-margin-bottom"
                  style={{ display: "flex", justifyContent: m.propio ? "flex-end" : "flex-start" }}
                >
                  <div className={`w3-padding ${m.propio ? "burbuja-propia" : "burbuja-otro"}`} style={{ maxWidth: "70%" }}>
                    {!m.propio && <small><strong>{m.usuario}</strong></small>}
                    <p style={{ margin: "4px 0 0 0" }}>{m.texto}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="w3-container w3-padding-16 w3-border-top" style={{ display: "flex", gap: "8px" }}>
              <input
                className="w3-input w3-border w3-round"
                type="text"
                placeholder="Escribe un mensaje..."
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && enviarMensaje()}
                style={{ flex: 1 }}
              />
              <button className="w3-button w3-theme-d2 w3-round" onClick={enviarMensaje}>
                <i className="fa fa-send"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chat;
