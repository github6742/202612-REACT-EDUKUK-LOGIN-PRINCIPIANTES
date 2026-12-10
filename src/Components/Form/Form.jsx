import { useState } from "react"
import Boton from "../Boton/Boton";
import Input from "../Inputs/Input";
import "./Form.css";
import { Link, useNavigate } from "react-router-dom";
 
const Form = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
    confirmarContraseña: ""
  });
  const navigate =useNavigate()
  const [error,setError] = useState("")
  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData({
      ...formData,
      [name]: value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.contraseña !== formData.confirmarContraseña) {
      setError("Las contraseñas no coinciden, por favor verifica")
      return;
    }
    setError("")
    localStorage.setItem("usuario",JSON.stringify({
      correo: formData.correo,
      contraseña: formData.contraseña
    }))
    alert("Registro exitoso")
    navigate("/login")
  };
  return (
    <section className="register">
      <form onSubmit={handleSubmit}>
        <h3>Registro</h3>
        <Input
          placeholder="Escribe tu nombre"
          type="text"
          required
          name="nombre"
          onChange={handleChange}
        />
        <Input
          placeholder="Escribe tu correo"
          type="email"
          required
          name="correo"
          onChange={handleChange}
        />
        <Input
          placeholder="Escribe tu contraseña"
          type="password"
          required
          name="contraseña"
          onChange={handleChange}
        />
        <Input
          placeholder="Confirma tu contraseña"
          type="password"
          required
          name="confirmarContraseña"
          onChange={handleChange}
        />
        {error && <p className="error-message">{error}</p>}
        <Boton type="submit">Registrar</Boton>
      <p>Ya tienes una cuenta? <Link to="/login">Iniciar Sesion</Link></p>
      </form>
    </section>
  );
};

export default Form;
