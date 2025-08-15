export default function DondeComprar() {
  return (
    <div className="page donde-comprar">
      <h1>Dónde Comprar</h1>
      <p>Te compartimos algunas zonas recomendadas para conseguir tus outfits de verano:</p>

      {/* Zona Palermo */}
      <div className="zona">
        <h2>Palermo</h2>
        <ul>
          <li><strong>Rapsodia</strong>: Look bohemio y chic</li>
          <li><strong>Naíma</strong>: Elegancia con toques modernos</li>
          <li><strong>Beta</strong>: Tendencias urbanas con estilo</li>
        </ul>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13126.881776303192!2d-58.4342141!3d-34.5780974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb59b70d1a9c5%3A0x9f8cf362a7d9c574!2sPalermo%2C%20CABA!5e0!3m2!1ses!2sar!4v1691180011123!5m2!1ses!2sar"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Zona Flores */}
      <div className="zona">
        <h2>Zona Flores</h2>
        <ul>
          <li><strong> Top Studio</strong>: Casual moderno y urbano</li>
          <li><strong> For you Audaz</strong>: Mucho estilo para el dia y la noche </li>
          <li><strong> Vog moda </strong>: Estilo trendy con básicos clave</li>
        </ul>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13130.96287670213!2d-58.4787437!3d-34.6293747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccb4bb45ea1ad%3A0xf7bb91a1f6977dd0!2sFlores%2C%20CABA!5e0!3m2!1ses!2sar!4v1691179876432!5m2!1ses!2sar"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Zona Norte - Unicenter y Soleil Outlet */}
      <div className="zona">
        <h2>Zona Norte - Shoppings</h2>
        <ul>
          <li><strong>Unicenter</strong>: María Cher, Jazmín Chebar, Ay Not Dead, Uma</li>
          <li><strong>Soleil Outlet</strong>: Rapsodia, Prüne, Tucci, Vitamina (con descuentos)</li>
        </ul>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13108.19574636229!2d-58.5855867!3d-34.5115296!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb072afc78c41%3A0x8db3967aafc2f438!2sUnicenter!5e0!3m2!1ses!2sar!4v1691182876871!5m2!1ses!2sar"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
