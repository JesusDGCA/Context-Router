import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

// Componente que protege rutas requiriendo autenticación
// Si el usuario no está autenticado, redirige a la página de login
const PrivateRoute = ({ children }) => {
  const { user } = useContext(UserContext);

  // Si no hay usuario autenticado, redirigir al login
  // Si hay usuario, mostrar el componente hijo
  return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
