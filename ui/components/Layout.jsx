import { Outlet } from "react-router-dom";
import Campanita from "./Notificaciones/Campanita";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Layout() {
  const navigate = useNavigate();

  useEffect(() => {
    const email = sessionStorage.getItem("email");
    const estaEnLogin = window.location.pathname === "/login";

    if (!email && !estaEnLogin) {
      navigate("/login");
    }
  }, []);

  return (
    <>
      <Campanita
        style={{ position: "fixed", zIndex: 10, right: "30px", bottom: "30px" }}
      />
      <Outlet></Outlet>
    </>
  );
}

export default Layout;
