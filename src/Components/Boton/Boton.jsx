import"./Boton.css"

const Boton = ({type = "button", children}) => {
  return (
    <button className="boton" type = {type}>
        {children}
    </button>
  )
}

export default Boton