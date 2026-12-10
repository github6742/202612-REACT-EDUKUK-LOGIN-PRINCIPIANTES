import React from 'react'
import Input from '../Inputs/Input'
import Boton from '../Boton/Boton'

const Login = () => {
  return (
    
        <section className="register">
          <form >
            <h3>Inicio de Sesion</h3>
            <Input
              placeholder="Escribe tu correo"
              type="email"
              required
              name="correo"
            />
            <Input
              placeholder="Escribe tu contraseña"
              type="password"
              required
              name="contraseña"
            />
            
            <Boton type="submit">Iniciar Session</Boton>
          </form>
        </section>
  )
}

export default Login