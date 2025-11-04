import React, { useContext, useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

const Products = () => {
  const { user } = useContext(UserContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar productos con imágenes
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Productos con información estática y imágenes
        const productosConImagenes = [
          {
            id: 1,
            nombre: "Zapatillas Pro Running",
            descripcion: "Zapatillas de alta gama para corredores profesionales.",
            precioEspecial: 2299,
            precioRegular: 2999,
            imagen: "https://picsum.photos/seed/shoes/400/300"
          },
          {
            id: 2,
            nombre: "Set de Pesas Ajustables",
            descripcion: "Set completo de pesas con ajuste rapido de peso.",
            precioEspecial: 3499,
            precioRegular: 4599,
            imagen: "https://picsum.photos/seed/weights/400/300"
          },
          {
            id: 3,
            nombre: "Bicicleta Montaña Pro",
            descripcion: "Bicicleta profesional para todo tipo de terreno.",
            precioEspecial: 12999,
            precioRegular: 15999,
            imagen: "https://picsum.photos/seed/bike/400/300"
          },
          {
            id: 4,
            nombre: "Balon de Futbol FIFA",
            descripcion: "Balon oficial replica de competencias internacionales.",
            precioEspecial: 899,
            precioRegular: 1299,
            imagen: "https://picsum.photos/seed/ball/400/300"
          },
          {
            id: 5,
            nombre: "Kit Yoga Completo",
            descripcion: "Incluye mat, bloques, banda elastica y bolsa de transporte.",
            precioEspecial: 1199,
            precioRegular: 1699,
            imagen: "https://picsum.photos/seed/yoga/400/300"
          },
          {
            id: 6,
            nombre: "Smartwatch Deportivo",
            descripcion: "Monitor de ritmo cardiaco, GPS y resistente al agua.",
            precioEspecial: 4999,
            precioRegular: 6499,
            imagen: "https://picsum.photos/seed/watch/400/300"
          }
        ];

        setProducts(productosConImagenes);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Si no hay sesión, redirigir al login
  if (!user || !user.data) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3">Cargando productos...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Productos Exclusivos</h1>
      <p className="text-center text-muted mb-5">
        Contenido disponible solo para clientes registrados
      </p>

      <div className="row">
        {products.map((producto) => (
          <div key={producto.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img 
                src={producto.imagen} 
                className="card-img-top" 
                alt={producto.nombre}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{producto.nombre}</h5>
                <p className="card-text">{producto.descripcion}</p>
                <p className="text-success">
                  <strong>Precio Especial: ${producto.precioEspecial.toLocaleString()}</strong>
                </p>
                <p className="text-muted">
                  <small>Precio regular: ${producto.precioRegular.toLocaleString()}</small>
                </p>
                <button 
                  className="btn btn-sm w-100" 
                  style={{ backgroundColor: "#1a472a", color: "white" }}
                >
                  Agregar al Carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="alert alert-info mt-4">
        <strong>Nota:</strong> Los precios especiales son exclusivos para clientes registrados.
        Aprovecha tus descuentos antes de que terminen las promociones.
      </div>
    </div>
  );
};

export default Products;
