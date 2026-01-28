import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Home from './Pages/Home/Home'
import ProductPage from './Pages/ProductPage/ProductPage'
import About from './Pages/About/About'
import CardPage from './Pages/CardPage/CardPage'
import ContactPage from './Pages/ContactPage/ContactPage'
import Navbar from './components/Navbar/Navbar'

function App() {

  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/productpage' element={<ProductPage />}></Route>
      <Route path='/about' element={<About />}></Route>
      <Route path='/card' element={<CardPage />}></Route>
      <Route path='/contactpage' element={<ContactPage />}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
