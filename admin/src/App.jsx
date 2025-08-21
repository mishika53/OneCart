import React, { useContext } from "react";
import {Route, Routes} from 'react-router-dom';
import Home from "./pages/home";
import Login from "./pages/Login";
import Orders from "./pages/orders";
import List from "./pages/list";
import Add from "./pages/Add";
import { adminDataContext } from "./context/AdminContext";

function App() {
  const {adminData,loading} = useContext(adminDataContext);
  if (loading) return <h1>Loading...</h1>;
  return (
    <>
   {
   !adminData ? <Login/> : <> 
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/add-path' element={<Add />} />

      <Route path='/list' element={<List/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/order' element={<Orders/>} />

    </Routes>
    </>}
    </>
  )
}

export default App