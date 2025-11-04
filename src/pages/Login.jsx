import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Mostrar mensaje de éxito si viene del registro
  useEffect(() => {
    if (location.state?.message) {
      setSuccess(location.state.message);
    }
  }, [location]);

  // Función para manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // Usuarios predefinidos para demostración
      const predefinedUsers = {
        "eve.holt@reqres.in": {
          password: "cityslicka",
          data: {
            id: 2,
            email: "eve.holt@reqres.in",
            first_name: "Eve",
            last_name: "Holt",
            avatar: "https://reqres.in/img/faces/2-image.jpg"
          }
        },
        "usuario@sportzone.com": {
          password: "deporte123",
          data: {
            id: 1,
            email: "usuario@sportzone.com",
            first_name: "Carlos",
            last_name: "Deportista",
            avatar: "https://reqres.in/img/faces/1-image.jpg"
          }
        }
      };

      // Obtener usuarios registrados del localStorage
      const registeredUsersStorage = localStorage.getItem("registeredUsers");
      const registeredUsers = registeredUsersStorage ? JSON.parse(registeredUsersStorage) : [];

      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 800));

      let userData = null;

      // Primero verificar en usuarios predefinidos
      if (predefinedUsers[email] && predefinedUsers[email].password === password) {
        userData = predefinedUsers[email].data;
      } else {
        // Luego verificar en usuarios registrados
        const foundUser = registeredUsers.find(
          user => user.email === email && user.password === password
        );
        
        if (foundUser) {
          userData = {
            id: foundUser.id,
            email: foundUser.email,
            first_name: foundUser.first_name,
            last_name: foundUser.last_name,
            avatar: foundUser.avatar
          };
        }
      }

      if (userData) {
        // Crear objeto de usuario con token
        const userWithToken = {
          token: "token_" + Date.now(),
          data: userData
        };

        // Guardar en localStorage
        localStorage.setItem("user", JSON.stringify(userWithToken));

        // Actualizar el contexto de React
        setUser(userWithToken);

        // Pequeña pausa para asegurar que React actualice
        await new Promise(resolve => setTimeout(resolve, 100));

        // Redirigir
        navigate("/");
      } else {
        setError("Credenciales incorrectas. Verifica tu email y contrasena.");
      }
    } catch (err) {
      setError("Error de conexion. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card">
            <div className="card-body">
              <h3 className="text-center mb-4">Iniciar Sesion</h3>
              <p className="text-center text-muted mb-4">Accede a tu cuenta de SportZone</p>

              {success && (
                <div className="alert alert-success" role="alert">
                  {success}
                </div>
              )}

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Contrasena
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-100"
                  style={{ backgroundColor: "#1a472a", color: "white" }}
                  disabled={loading}
                >
                  {loading ? "Iniciando sesion..." : "Iniciar Sesion"}
                </button>
              </form>

              <hr className="my-4" />

              <div className="text-center">
                <p className="mb-0">
                  ¿No tienes cuenta?{" "}
                  <Link 
                    to="/register" 
                    style={{ 
                      color: "#1a472a", 
                      textDecoration: "none",
                      fontWeight: "bold" 
                    }}
                  >
                    Registrate aqui
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
