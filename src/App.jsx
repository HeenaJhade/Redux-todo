import Layout from "./layout/Layout"
import Header from "./pages/Header"
import Home from "./pages/Home"
import RegisterForm from "./pages/RegisterForm"
import TodoForm from "./pages/TodoForm"
import { Route,Routes } from "react-router-dom"

function App() {


  return (
    <>
     <Routes>
     <Route path="/" element={<Layout />}>
     <Route index element={<Home/>}></Route>
     <Route path='/todo' element={<TodoForm/>}></Route>
     <Route path='/register' element={<RegisterForm/>}></Route>
     </Route>
     </Routes>
    </>
  )
}

export default App
