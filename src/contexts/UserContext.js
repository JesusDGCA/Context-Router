import { createContext } from "react";

//Creamos un contexto global para compartir datos entre componentes
//sin necesidad de pasar props (propiedades) manualmente por cada nicel de árbol.
//Ejemplos: Login, perfil, tema (claro, obscuro), idioma, configuraciones globales, etc.

//Creamos con createContext, usamos con useContext (usado en About.jsx)
export const UserContext = createContext(null);
