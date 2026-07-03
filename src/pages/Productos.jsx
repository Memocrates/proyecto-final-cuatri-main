// src/pages/Productos.jsx
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

function Productos() {
  // useState 1: Para guardar los datos de la "Base de Datos"
  const [productos, setProductos] = useState([]);
  // useState 2: Para manejar el estado de carga (loading)
  const [loading, setLoading] = useState(true);

  // useEffect 1: Simulación de consumo de API / Base de Datos al montar el componente
  useEffect(() => {
    const mockDatabaseFetch = () => {
      setTimeout(() => {
        // Dentro de src/pages/Productos.jsx
const dbData = [
  {
    id: 1,
    nombre: "Crema Post-Tatuaje InkCare",
    descripcion: "Crema regeneradora e hidratante con ingredientes naturales.",
    precio: 15.99,
    imagen: "/crema.jpg" // 👈 Apunta directo a public/crema.jpg
  },
  {
    id: 2,
    nombre: "Jabón Neutro Antibacterial",
    descripcion: "Especial para la limpieza diaria de tatuajes recién hechos.",
    precio: 8.50,
    imagen: "/jabon.jpg" // 👈 Apunta directo a public/jabon.jpg
  },
  
];
        setProductos(dbData);
        setLoading(false);
      }, 1200); // Simula 1 segundos de retraso de red
    };

    mockDatabaseFetch();
  }, []); // Array vacío para que solo se ejecute una vez

  return (
    <div className="page-container">
      <h2>Nuestros Productos de Cuidado y Merch</h2>
      {loading ? (
        <p>Cargando productos desde la base de datos...</p>
      ) : (
        <div className="products-grid" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {productos.map(prod => (
            <ProductCard key={prod.id} producto={prod} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Productos;