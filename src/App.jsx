import { useState } from 'react'
import './App.css'
import Home from './components/Home.jsx'
import AuthPage from './pages/authPage.jsx'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'

function App() {
  
  return (
    <Routes>
      <Route path='/login' element={
          <AuthPage/>
        } />
      <Route path='/' element={
        <ProtectedRoute>
          <Home/>
        </ProtectedRoute>
        } />
    </Routes>
  )
}

export default App
