import React from "react";
import "./LookBook.scss";

const Accesorios = () => {
  return (
    <div className="outfit-page">
      <h1>Accesorios</h1>
      <p className="description">
        Complementá tu estilo con accesorios únicos que hacen la diferencia.
      </p>

      <div className="cards-container">
        <div className="card-lookbook">
          <img src="/carteras.JPG" alt="Carteras" />
          <div className="overlay">
            <h3>Bolsos</h3>
            <p>Prácticos y modernos para acompañar cualquier look.</p>
          </div>
        </div>

        <div className="card-lookbook">
          <img src="/sambas.JPG" alt="Zapatillas" />
          <div className="overlay">
            <h3>Zapatillas</h3>
            <p>Comodidad y estilo para todos los días.</p>
          </div>
        </div>

         <div className="card-lookbook">
          <img src="/accesorios1.PNG" alt="Bijouterie" />
          <div className="overlay">
            <h3>Bijouterie</h3>
            <p>Bijouterie dorara para realzar cualqier look .</p>
          </div>
        </div>


 <div className="card-lookbook">
          <img src="/anteojos.JPG" alt="Anteojos" />
          <div className="overlay">
            <h3>Anteojos</h3>
            <p>La ultima tendencia en anteojos.</p>
          </div>
        </div>
 <div className="card-lookbook">
          <img src="/cinturones.JPG" alt="Cinturones" />
          <div className="overlay">
            <h3>Cinturones</h3>
            <p>Cinturones para cada estilo .</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Accesorios;

