import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

import NavbarPublic from "./components/NavbarPublic";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contac";



function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

//FUNCION PARA SELECCIONAR EL NAVBAR DEPENDIENDO LA AUTENTICACION
function NavbarSelector() {
  const { user } = useAuth();
  return user ? <Navbar /> : <NavbarPublic />;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <NavbarSelector />
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
           <Route path="/contact" element={<Contact />} />
          
        </Routes>
      </Router>
    </AuthProvider>
  );
}
