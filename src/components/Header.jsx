import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

const Header = () => {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  // Variable para verificar si el usuario está autenticado
  const isAuthenticated = user && user.data;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#1a472a" }}>
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          <h3 className="mb-0">SportZone</h3>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Estas 2 pestañas SIEMPRE se muestran (con o sin sesión) */}
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link">
                Nosotros
              </Link>
            </li>
            
            {/* Estas 3 pestañas SOLO se muestran CON sesión iniciada */}
            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <Link to="/products" className="nav-link">
                    Productos
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/orders" className="nav-link">
                    Mis Pedidos
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/profile" className="nav-link">
                    Mi Perfil
                  </Link>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center">
            {isAuthenticated ? (
              <>
                <span className="navbar-text me-3 text-white">
                  Hola, <strong>{user.data.first_name}</strong>
                </span>
                <button
                  className="btn btn-outline-light"
                  onClick={handleLogout}
                >
                  Cerrar Sesion
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-light">
                Iniciar Sesion
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
