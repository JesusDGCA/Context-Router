import React, { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

const Home = () => {
  const { user } = useContext(UserContext);

  if (!user || !user.data) {
    return (
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-12 text-center mb-4">
            <h1>Bienvenido a SportZone</h1>
            <p className="lead">Tu tienda de deportes de confianza</p>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Equipamiento Deportivo</h5>
                <p className="card-text">
                  Encuentra todo lo necesario para practicar tu deporte favorito.
                  Ropa, calzado y accesorios de las mejores marcas.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Gimnasio y Fitness</h5>
                <p className="card-text">
                  Equipos profesionales para tu gimnasio en casa.
                  Pesas, mancuernas, bandas y maquinas de ejercicio.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Deportes Outdoor</h5>
                <p className="card-text">
                  Material para aventuras al aire libre. Camping, ciclismo,
                  senderismo y deportes acuaticos.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-12">
            <div className="card" style={{ backgroundColor: "#f8f9fa" }}>
              <div className="card-body text-center">
                <h4>Ofertas Especiales</h4>
                <p>Hasta 30% de descuento en productos seleccionados</p>
                <p className="text-muted">Inicia sesion para ver ofertas exclusivas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-12 text-center mb-4">
          <h1>Bienvenido, {user.data.first_name}</h1>
          <p className="lead">Panel de Cliente</p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-6 mb-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Tus Pedidos</h5>
              <p className="card-text">
                Tienes 3 pedidos activos en proceso de envio.
              </p>
              <p className="text-muted">Ultimo pedido: Zapatillas Nike - $2,499</p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Puntos de Lealtad</h5>
              <p className="card-text">
                Tienes 850 puntos acumulados.
              </p>
              <p className="text-muted">Canjea tus puntos por descuentos</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-3">
        <div className="col-md-12">
          <div className="card" style={{ backgroundColor: "#1a472a", color: "white" }}>
            <div className="card-body">
              <h4>Ofertas Exclusivas para Ti</h4>
              <div className="row mt-3">
                <div className="col-md-4">
                  <p><strong>Balones de Futbol</strong></p>
                  <p>Descuento 25%</p>
                </div>
                <div className="col-md-4">
                  <p><strong>Ropa Deportiva</strong></p>
                  <p>Descuento 20%</p>
                </div>
                <div className="col-md-4">
                  <p><strong>Suplementos</strong></p>
                  <p>Descuento 15%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-12">
          <div className="card">
            <div className="card-body text-center">
              <h5>Informacion de tu cuenta</h5>
              <p className="mb-1"><strong>Email:</strong> {user.data.email}</p>
              <p><strong>Nombre:</strong> {user.data.first_name} {user.data.last_name}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
