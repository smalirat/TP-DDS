import "./Login.css";
import { Label, Password, Text } from "../components/Input";
import Boton from "../components/Boton";
import { useNavigate } from "react-router";
import api from "../api";

function Login() {
  const navigate = useNavigate();
  function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("login-username").value;

    api
      .get(`/usuarios/${email}`)
      .then((res) => {
        if (res.status == 200) {
          sessionStorage.setItem("email", email);
          console.log("Email guardado:", email);
          navigate("/");
        }
      })
      .catch((err) => {
        console.error("Error al obtener el usuario: ", err);
      });
  }

  return (
    <div className="login-page">
      <h1 className="login-titulo">Birbinb</h1>
      <form className="login-form">
        <div className="login-section">
          <Label content="Nombre de usuario" forId="login-username" />
          <Text
            content="text"
            id="login-username"
            className="login-input"
            placeholder="nombre@gmail.com"
          />
        </div>
        <div className="login-section">
          <Label content="Contraseña" forId="login-password" />
          <Password
            className="login-input"
            id="login-password"
            placeholder={"pass"}
          />
        </div>
        <Boton texto="Ingresar" onClick={handleLogin} className={"boton-login"}></Boton>
      </form>
    </div>
  );
}

export default Login;
