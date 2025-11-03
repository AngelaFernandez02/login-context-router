import { createContext, useContext, useState } from "react";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (username, password) => {
    try {
      const response = await fetch("http://localhost:5027/api/Login/validar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          strCorreo: username,
          strPassword: password,
        }),
      });

      if (!response.ok) {
        console.error("Error en login:", response.status);
        return false;
      }

      const data = await response.json();

      if (data.empleado) {
        // Guardamos los datos del usuario autenticado
        setUser(data.empleado);

        // Opcional: guardarlo también en localStorage
        localStorage.setItem("usuario", JSON.stringify(data.empleado));

        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error("Error al conectar con la API:", error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("usuario");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
