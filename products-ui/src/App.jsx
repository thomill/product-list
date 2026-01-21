
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ProductComponent from './Components/ProductComponent'
import ProductFormComponent from './Components/ProductFormComponent'
import HeaderComponent from './Components/HeaderComponent'

function App() {

  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          <Route path='/' element = { <ProductComponent />}></Route>
          <Route path='/add-product' element = { <ProductFormComponent />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
