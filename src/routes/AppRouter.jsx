import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "../components/Header";
import About from "../pages/About";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";
import ClearStorage from "../pages/ClearStorage";
import Products from "../pages/Products";
import Orders from "../pages/Orders";
import Profile from "../pages/Profile";

const AppRouter = () => {
  //BrowseRouter proporciona contexto para navegar basado a URLs
  //Routes envuelve las rutas (route) correspondientes
  //Siempre debe de existir solo un BrowserRouter, Routes y Route jerárquicamente

  //El path nos permite definir el nombre de la ruta en la barra de navegación
  //con asterisco le indicamos a dónde dirigirse en caso de no existir dichos elementos anteriores
  //en este caso "pages/NotFound.jsx"
  
  //Las rutas Home y About muestran contenido diferente según si el usuario está autenticado
  //Las rutas Products, Orders y Profile solo son accesibles con sesión iniciada
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        {/* Rutas públicas - accesibles sin autenticación */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/clear" element={<ClearStorage />} />

        {/* Rutas protegidas - solo accesibles con sesión iniciada */}
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />

        {/* Ruta para páginas no encontradas (404) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;