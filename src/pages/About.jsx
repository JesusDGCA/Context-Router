import React, { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

const About = () => {
  //Usamos el contexto definido en UserContext.js
  const { user } = useContext(UserContext);

  if (!user || !user.data) {
    return (
      <div className="container mt-5">
        <h1 className="text-center mb-4">Sobre SportZone</h1>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">Quienes Somos</h3>
                <p className="card-text">
                  SportZone es tu tienda deportiva de confianza desde 2010.
                  Ofrecemos los mejores productos deportivos para atletas de
                  todos los niveles.
                </p>

                <h4 className="mt-4">Nuestros Servicios</h4>
                <ul>
                  <li>Venta de equipamiento deportivo profesional</li>
                  <li>Asesoria personalizada para deportistas</li>
                  <li>Envios a todo el pais</li>
                  <li>Garantia en todos nuestros productos</li>
                  <li>Programa de lealtad con descuentos exclusivos</li>
                </ul>

                <h4 className="mt-4">Ubicacion</h4>
                <p>
                  <strong>Direccion:</strong> Av. Deportes 123, Ciudad Deportiva
                  <br />
                  <strong>Telefono:</strong> (555) 123-4567
                  <br />
                  <strong>Horario:</strong> Lunes a Sabado 9:00 - 20:00
                </p>

                <div className="mt-4 p-3" style={{ backgroundColor: "#f8f9fa", borderRadius: "5px" }}>
                  <p className="mb-0 text-center">
                    <strong>Inicia sesion para acceder a beneficios exclusivos</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Panel de Cliente</h1>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title">Informacion de tu Cuenta</h3>
              
              <div className="text-center mb-4">
                <img
                  src={user.data.avatar}
                  alt={user.data.id}
                  className="rounded-circle"
                  width="120px"
                  height="120px"
                />
              </div>

              <div className="mb-3">
                <strong>Nombre:</strong> {user.data.first_name} {user.data.last_name}
              </div>
              <div className="mb-3">
                <strong>Email:</strong> {user.data.email}
              </div>
              <div className="mb-3">
                <strong>Tipo de Cliente:</strong> Premium
              </div>
              <div className="mb-3">
                <strong>Miembro desde:</strong> Enero 2024
              </div>

              <hr />

              <h4 className="mt-4">Beneficios de tu Membresia</h4>
              <ul>
                <li>Descuentos exclusivos de hasta 30%</li>
                <li>Envio gratis en compras mayores a $500</li>
                <li>Acceso anticipado a nuevos productos</li>
                <li>Puntos de lealtad por cada compra</li>
                <li>Soporte prioritario</li>
              </ul>

              <div className="mt-4 p-3" style={{ backgroundColor: "#1a472a", color: "white", borderRadius: "5px" }}>
                <h5 className="text-center">Cupon Especial</h5>
                <p className="text-center mb-0">
                  Usa el codigo <strong>SPORT2025</strong> para obtener 15% de descuento adicional
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
