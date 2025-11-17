import React from 'react'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Login from './auth/Login'
import Signup from './auth/Signup'
import Home from './pages/Home'
import PrivateRoute from './utils/PrivateRoute'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login /> } />
      <Route path='/signup' element={<Signup /> } />
      <Route path='/' element={
        <PrivateRoute>
        <Home />
        </PrivateRoute>
         } /> 

    </Routes>
    </BrowserRouter>
  )
}

export default App
