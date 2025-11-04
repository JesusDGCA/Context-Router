import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

const Orders = () => {
  const { user } = useContext(UserContext);

  // Si no hay sesión, redirigir al login
  if (!user || !user.data) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Mis Pedidos</h1>
      <p className="text-center text-muted mb-5">
        Historial de compras y pedidos activos
      </p>

      <div className="row">
        <div className="col-md-12 mb-4">
          <div className="card">
            <div className="card-header" style={{ backgroundColor: "#1a472a", color: "white" }}>
              <h5 className="mb-0">Pedido #12345 - En Proceso</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-8">
                  <p><strong>Productos:</strong></p>
                  <ul>
                    <li>Zapatillas Nike Running - Talla 9</li>
                    <li>Playera Deportiva - Talla M</li>
                  </ul>
                  <p><strong>Total:</strong> $2,499</p>
                  <p><strong>Fecha de pedido:</strong> 25 de Octubre, 2025</p>
                </div>
                <div className="col-md-4 text-end">
                  <span className="badge bg-warning text-dark p-2">En Transito</span>
                  <p className="mt-3 text-muted">
                    <small>Fecha estimada de entrega: 5 de Noviembre</small>
                  </p>
                  <button className="btn btn-sm btn-outline-secondary mt-2">
                    Rastrear Pedido
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-12 mb-4">
          <div className="card">
            <div className="card-header" style={{ backgroundColor: "#1a472a", color: "white" }}>
              <h5 className="mb-0">Pedido #12344 - En Proceso</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-8">
                  <p><strong>Productos:</strong></p>
                  <ul>
                    <li>Set de Pesas 20kg</li>
                  </ul>
                  <p><strong>Total:</strong> $3,499</p>
                  <p><strong>Fecha de pedido:</strong> 28 de Octubre, 2025</p>
                </div>
                <div className="col-md-4 text-end">
                  <span className="badge bg-info text-dark p-2">Preparando</span>
                  <p className="mt-3 text-muted">
                    <small>Fecha estimada de entrega: 7 de Noviembre</small>
                  </p>
                  <button className="btn btn-sm btn-outline-secondary mt-2">
                    Rastrear Pedido
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-12 mb-4">
          <div className="card">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">Pedido #12343 - Entregado</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-8">
                  <p><strong>Productos:</strong></p>
                  <ul>
                    <li>Balon de Futbol Adidas</li>
                    <li>Guantes de Portero</li>
                  </ul>
                  <p><strong>Total:</strong> $1,299</p>
                  <p><strong>Fecha de pedido:</strong> 15 de Octubre, 2025</p>
                  <p><strong>Fecha de entrega:</strong> 20 de Octubre, 2025</p>
                </div>
                <div className="col-md-4 text-end">
                  <span className="badge bg-success p-2">Entregado</span>
                  <button className="btn btn-sm btn-outline-primary mt-3">
                    Calificar Productos
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-4">
        <p className="text-muted">Mostrando 3 de 8 pedidos</p>
        <button className="btn btn-outline-secondary">Ver Todos los Pedidos</button>
      </div>
    </div>
  );
};

export default Orders;
