import React, { useEffect } from "react";

// Componente para limpiar localStorage y resetear la aplicación
const ClearStorage = () => {
  useEffect(() => {
    // Limpiar localStorage al montar el componente
    localStorage.clear();
    console.log("LocalStorage limpiado exitosamente");
    
    // Redirigir a la página principal después de 2 segundos
    setTimeout(() => {
      window.location.href = "/";
    }, 2000);
  }, []);

  return (
    <div className="container text-center mt-5">
      <div className="alert alert-success">
        <h3>Limpiando datos...</h3>
        <p>Redirigiendo a la página principal...</p>
      </div>
    </div>
  );
};

export default ClearStorage;
