import React, { useContext } from "react";
import {Navigate, Route,Routes, useLocation} from 'react-router-dom'
import Registr from './pages/Registr.jsx'
import Home from './pages/Home'
import Login from './pages/Login'
import Nav from "./component/Nav.jsx";
import UserContext, { userDataContext } from "./context/UserContext.jsx";
import About from "./pages/About.jsx";
import Collections from "./pages/collections.jsx";
import Contact from "./pages/Contact.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import PlaceOrder from "./pages/PlaceOrder.jsx";


function App() {
  let {userData} = useContext(userDataContext)
  let location = useLocation()
  return (
    <>
   {userData && <Nav />}
  <Routes>
        <Route path='/login' element={
          userData? (<Navigate to={location.state?.from || "/"}/> )
        :(<Login/>)}/>

  <Route path='/signup' element={
          userData? (<Navigate to={location.state?.from || "/"}/> )
        :(<Registr/>)}/>

    <Route path='/' 
    element={userData ? <Home/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>

  <Route path='/about'
   element={userData ? <About/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>

  <Route path='/collections' 
  element={userData ? <Collections/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>

  <Route path='/contact' 
  element={userData ? <Contact/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>

  <Route path='/product'
   element={userData ? <Product/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>

     <Route path='/productdetail/:productId'
   element={userData ? <ProductDetail/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>
     
        <Route path='/cart'
   element={userData ? <Cart/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>

 <Route path='/placeorder'
   element={userData ? <PlaceOrder/> : <Navigate to="/login" state={{from: location.pathname}}/>}/>


   </Routes>
    </>
  )
}

export default App