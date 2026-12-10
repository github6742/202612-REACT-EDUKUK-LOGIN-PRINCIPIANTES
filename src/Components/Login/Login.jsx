import React from 'react'
import { useState } from "react"
import Input from '../Inputs/Input'
import Boton from '../Boton/Boton'
import {Link, useNavigate } from 'react-router-dom'

const Login = () => {
  const [formData, setFormData] = useState({
    correo: "",
    contraseña: ""
  });
  const [error,setError] = useState("")
  const navigate = useNavigate()
  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData({
      ...formData,
      [name]: value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const usuarioRegistrado = JSON.parse(localStorage.getItem("usuario"))

    if(!usuarioRegistrado){
      setError("No hay ningun usuario registrado")
      return
    }

    if (formData.correo !== usuarioRegistrado.correo || formData.contraseña !== usuarioRegistrado.contraseña) {
      setError("Correo o contraseña Incorrectos")
      return
    }
    setError("")
    alert("Inicio de sesion exitosa")
    navigate("/welcome", {state: {correo: formData.correo}})
  };
  return (
    
        <section className="register">
          <form onSubmit={handleSubmit}>
            <h3>Inicio de Sesion</h3>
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
        {error && <p className="error-message">{error}</p>}
            <Boton type="submit">Iniciar Session</Boton>
            <p>No tienes cuenta? <Link to="/">Registrarse</Link></p>
          </form>
        </section>
  )
}

export default Login