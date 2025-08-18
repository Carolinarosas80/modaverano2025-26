import React from 'react';
import './LookBook.scss';

const OutfitDia = () => {
  return (
    <div className="outfit-page">
      <h1>Outfits de Día</h1>
      <div className="cards-container">
        <div className="card-lookbook">
          <img src="/outfitdia1.PNG" alt="Look Casual" />
          <div className="overlay">
            <h3>Look Casual</h3>
            <button>Ver más</button>
          </div>
        </div>
        <div className="card-lookbook">
          <img src="/outfitdia5" alt="Look Chic" />
          <div className="overlay">
            <h3>Look Chic</h3>
            <button>Ver más</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutfitDia;
