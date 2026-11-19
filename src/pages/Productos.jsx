// src/pages/Productos.jsx
import  { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

function Productos() {
  // useState 1: Para guardar los datos de la "Base de Datos"
  const [productos, setProductos] = useState([]);
  // useState 2: Para manejar el estado de carga (loading)
  const [loading, setLoading] = useState(true);

  // useEffect 1: Simulación de consumo de API / Base de Datos al montar el componente
  useEffect(() => {
    fetch("http://localhost:3000/Productos")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener los datos");
        }
        return response.json();
      })
      .then((data) => {
        setProductos(data);
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error:", error);
      });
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