import { BrowserRouter } from "react-router-dom"
import Form from "./Components/Form/Form"
import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Login from "./Components/Login/Login"

function App() {
  

  return (
    <>
        <Router>
          <Routes>
            <Route path="/" element={<Form/>}/>
            <Route path="/login" element={<Login/>}/>
          </Routes>
        </Router>
        
     </>
  )
}

export default App
