// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/verano2025.jpg'; // ✅ Import de la imagen local
import '../styles/index.scss'; // ✅ Estilos

export default function Home() {
  return (
    <div className="page home">
      <h1>Tendencias Primavera - Verano 25/26</h1>

      <div className="hero">
        <img src={heroImage} alt="Outfit día" className="hero-img" />

        <div className="hero-content">
          <h2>Inspiración fresca, cómoda y con estilo</h2>
          <p>
            Descubrí los looks que van a marcar este verano: colores vibrantes,
            telas livianas y accesorios naturales.
          </p>

          <Link to="/lookbook" className="btn-lookbook">
            Ver Lookbook
          </Link>
        </div>
      </div>
    </div>
  );
}

   