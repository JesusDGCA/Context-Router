import React from "react";
import { Link } from "react-router-dom";

//Retorno de html que indica no se encuentra la página solicitada
const NotFound = () => {
  return (
    <div className="container text-center mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="display-1" style={{ color: "#1a472a" }}>404</h1>
          <h2 className="mb-4">Pagina No Encontrada</h2>
          <p className="lead">
            Lo sentimos, la pagina que buscas no existe.
          </p>
          <div className="mt-4">
            <Link 
              to="/" 
              className="btn btn-lg"
              style={{ backgroundColor: "#1a472a", color: "white" }}
            >
              Volver al Inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
