import "./Input.css"

const Input = ({placeholder, type, required}) => {
  const placeholderModificado = `${placeholder}...`
  return (
    <div className='inputs'>
      <label htmlFor=""></label>
      <input type={type || "text"}
      placeholder={placeholderModificado}
      required={required}
      />
    </div>
  )
}

export default Input