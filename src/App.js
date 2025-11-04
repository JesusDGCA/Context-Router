import React, { useState } from "react";
import AppRouter from "./routes/AppRouter";
import { UserContext } from "./contexts/UserContext";

//estado de usuario a toda la app mediante Context
//null indica "no autenticado" (estado inicial)
const App = () => {
  // Inicializar el estado del usuario desde localStorage si existe
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        // Verificar que tenga la estructura correcta
        if (parsedUser && parsedUser.data) {
          return parsedUser;
        }
      }
    } catch (error) {
      localStorage.removeItem("user");
    }
    return null;
  });

  // Función para cerrar sesión
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    //UserContext envuelve la aplicación y comparte un objeto { user, setUser, logout } como valor.
    //setUser lo llamaremos para iniciar sesión o actualizar datos de usuario
    //logout lo llamaremos para cerrar sesión
    //AppRouter es el árbol de rutas usadas
    <UserContext.Provider value={{ user, setUser, logout }}>
      <AppRouter />
    </UserContext.Provider>
  );
};

export default App;