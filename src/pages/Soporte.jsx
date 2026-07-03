// src/pages/Soporte.jsx
import React, { useState, useEffect } from 'react';
import FaqItem from '../components/FaqItem';

function Soporte() {
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  // useEffect 2: Monitorea en tiempo real si el usuario está escribiendo un mensaje largo
  useEffect(() => {
    if (mensaje.length > 0) {
      console.log(`El usuario está redactando una consulta. Caracteres: ${mensaje.length}`);
    }
  }, [mensaje]); // Se ejecuta cada vez que cambia el estado 'mensaje'

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Gracias por tu mensaje. Nos pondremos en contacto al correo: ${email}`);
    setEmail('');
    setMensaje('');
  };

  return (
    <div className="page-container">
      <h2>Centro de Soporte y Consultas</h2>
      

      <section className="contact-form-section">
        <h3>¿Tienes alguna duda o quieres cotizar?</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
          <label>Tu Correo Electrónico:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #555', background: '#222', color: '#fff' }}
          />
          
          <label>Consulta o Detalles de tu idea:</label>
          <textarea 
            value={mensaje} 
            onChange={(e) => setMensaje(e.target.value)} 
            required 
            rows="4"
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #555', background: '#222', color: '#fff' }}
          />
          
          <button type="submit" style={{ padding: '10px', background: '#ff4757', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
            Enviar Consulta
          </button>
        </form>
      </section> 
      
      <section className="faq-section" style={{ marginBottom: '40px' }}>
        <h3>Preguntas Frecuentes</h3>
        <FaqItem pregunta="¿Cómo debo cuidar mi tatuaje los primeros días?" respuesta="Lávalo con jabón neutro 3 veces al día, sécalo con papel de cocina a toques y aplica una capa fina de crema recomendada." />
        <FaqItem pregunta="¿Duele mucho hacerse un tatuaje?" respuesta="El dolor varía según la zona del cuerpo y la tolerancia de cada persona, pero es totalmente soportable. ¡Vale la pena!" />
      </section>
      
    </div>
  );
}

export default Soporte;