import React from "react";
import "./lookbook.scss";



const LookBook = () => {
  const images = [
    { src: "/lookdedia.jpg", alt: "Look Día" },
    { src: "/outfitnoche.jpg", alt: "Outfit Noche" },
    { src: "/lookplaya1.PNG", alt: "Look Playa" },
    { src: "/lookverano.PNG", alt: "Look Verano" }
  ];

  return (
    <div className="lookbook-container">
      <h1>Look Book</h1>
      <div className="lookbook-grid">
        {images.map((image, index) => (
          <div className="lookbook-card" key={index}>
            <img src={image.src} alt={image.alt} />
            <p>{image.alt}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LookBook;






