import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  // Si no hay sesión, redirigir al login
  if (!user || !user.data) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Mi Perfil</h1>
      
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card mb-4">
            <div className="card-body text-center">
              <img
                src={user.data.avatar}
                alt={user.data.first_name}
                className="rounded-circle mb-3"
                width="150px"
                height="150px"
              />
              <h3>{user.data.first_name} {user.data.last_name}</h3>
              <p className="text-muted">{user.data.email}</p>
              <span className="badge bg-success p-2">Cliente Premium</span>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-header" style={{ backgroundColor: "#1a472a", color: "white" }}>
              <h5 className="mb-0">Informacion Personal</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <strong>Nombre Completo:</strong>
                <p>{user.data.first_name} {user.data.last_name}</p>
              </div>
              <div className="mb-3">
                <strong>Email:</strong>
                <p>{user.data.email}</p>
              </div>
              <div className="mb-3">
                <strong>Telefono:</strong>
                <p>(555) 123-4567</p>
              </div>
              <div className="mb-3">
                <strong>Direccion:</strong>
                <p>Av. Deportes 456, Col. Atletica, Ciudad Deportiva, CP 12345</p>
              </div>
              <button className="btn btn-sm btn-outline-primary">
                Editar Informacion
              </button>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-header" style={{ backgroundColor: "#1a472a", color: "white" }}>
              <h5 className="mb-0">Estadisticas de Cuenta</h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-md-4">
                  <h4>850</h4>
                  <p className="text-muted">Puntos de Lealtad</p>
                </div>
                <div className="col-md-4">
                  <h4>8</h4>
                  <p className="text-muted">Pedidos Totales</p>
                </div>
                <div className="col-md-4">
                  <h4>$15,499</h4>
                  <p className="text-muted">Total Gastado</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-header" style={{ backgroundColor: "#1a472a", color: "white" }}>
              <h5 className="mb-0">Beneficios Activos</h5>
            </div>
            <div className="card-body">
              <ul>
                <li>Envio gratis en todas tus compras</li>
                <li>Descuento permanente del 15%</li>
                <li>Acceso anticipado a nuevos productos</li>
                <li>Soporte prioritario 24/7</li>
                <li>Devoluciones extendidas (60 dias)</li>
              </ul>
            </div>
          </div>

          <div className="card">
            <div className="card-header" style={{ backgroundColor: "#1a472a", color: "white" }}>
              <h5 className="mb-0">Cupones Disponibles</h5>
            </div>
            <div className="card-body">
              <div className="alert alert-success">
                <strong>SPORT2025</strong> - 15% de descuento adicional
                <br />
                <small>Valido hasta: 31 de Diciembre, 2025</small>
              </div>
              <div className="alert alert-info">
                <strong>ENVIOGRATIS</strong> - Envio gratis sin minimo
                <br />
                <small>Valido hasta: 15 de Noviembre, 2025</small>
              </div>
              <div className="alert alert-warning">
                <strong>CUMPLE20</strong> - 20% de descuento por tu cumpleaños
                <br />
                <small>Valido hasta: 30 de Noviembre, 2025</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
