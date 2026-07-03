// src/components/FaqItem.jsx
import React, { useState } from 'react';

function FaqItem({ pregunta, respuesta }) {
  // Uso de useState interno para controlar la visibilidad
  const [isOpen, setIsOpen] = useState(false);

  // Evento 2: Alternar estado al hacer click
  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="faq-item" style={{ borderBottom: '1px solid #333', padding: '10px 0' }}>
      <h4 onClick={toggleOpen} style={{ cursor: 'pointer', color: '#ff4757', display: 'flex', justifyContent: 'space-between' }}>
        {pregunta}
        <span>{isOpen ? '▲' : '▼'}</span>
      </h4>
      {isOpen && <p style={{ marginTop: '5px', color: '#ccc' }}>{respuesta}</p>}
    </div>
  );
}

export default FaqItem;