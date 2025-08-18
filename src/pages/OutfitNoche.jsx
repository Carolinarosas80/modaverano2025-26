import React from "react";
import "./LookBook.scss";

const OutfitNoche = () => {
  return (
    <div className="outfit-page">
      <h1>Outfits de Noche</h1>
      <p className="description">
        Looks sofisticados y elegantes para destacar en tus eventos nocturnos.
      </p>

      <div className="cards-container">
        <div className="card-lookbook">
          <img src="/outfitnoche.jpg" alt="Look Elegante" />
          <div className="overlay">
            <h3>Look Elegante</h3>
            <p>Vestido sobrio con detalles sofisticados.</p>
          </div>
        </div>

        <div className="card-lookbook">
          <img src="/dresswhite.PNG" alt="Look Glam" />
          <div className="overlay">
            <h3>Look Glam</h3>
            <p>Brillos y estilo glamoroso para una noche especial.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutfitNoche;
