import React from 'react';

function ProductCard({ producto }) {
  // Función para el botón (si tu compañero tenía otra lógica, tranqui, esto no la rompe)
  const handleComprar = (nombre) => {
    alert(`¡Has añadido "${nombre}" al carrito!`);
  };

  return (
    <div className="product-card">
      <div className="product-img-container">
        <img 
          src={producto.imagen} 
          alt={producto.nombre} 
          className="product-img"
        />
      </div>
      <div className="product-info">
        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion}</p>
      </div>
      <div className="product-footer">
        <span className="price">${producto.precio}</span>
        <button className="buy-btn" onClick={() => handleComprar(producto.nombre)}>
          Añadir al carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;