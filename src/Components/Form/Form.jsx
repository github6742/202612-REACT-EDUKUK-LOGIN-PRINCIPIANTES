import { useState } from "react"
import Boton from "../Boton/Boton";
import Input from "../Inputs/Input";
import "./Form.css";
 
const Form = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
    confirmarContraseña: ""
  });
  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData({
      ...formData,
      [name]: value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos del formulario: ", formData);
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
        <Boton type="submit">Registrar</Boton>
      </form>
    </section>
  );
};

export default Form;
