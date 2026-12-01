
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import CheckOut from './Pages/CheckOut'
import OrderSuccess from './Pages/OrderSuccess'
import ProductDetails from './Pages/ProductDetails'
import Products from './Pages/Products'
import Wishlist from './Pages/Wishlist'
import PageNotFound from './Pages/PageNotFound'
import Footer from './Components/Footer'
import Header from './Components/Header'

function App() {


  return (
    <>
    <Header/>
   <Routes>
    <Route path='/' element={<Home/> } />
    <Route path='/cart' element={<Cart/>} />
    <Route path='/checkout' element={<CheckOut/>}  />
    <Route path='/order-success' element={<OrderSuccess/>}/>
    <Route path='/products/:id' element={<ProductDetails/>}/>
    <Route path='/products' element={<Products/>}/>
    <Route path='/wishlist' element={<Wishlist/>}/>
    <Route path='*' element={<PageNotFound/>}/>

   </Routes>
   <Footer/>
  </>
  )
}

export default App
