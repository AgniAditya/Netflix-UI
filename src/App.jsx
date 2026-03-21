import './App.css'
import Home from './pages/Home.jsx'
import AuthPage from './pages/authPage.jsx'
import { Route, Routes } from 'react-router-dom'
import {ProtectedRoute , GuestRoute} from './components/ProtectedRoute.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

function App() {
  
  return (
    <Routes>
      <Route path='/login' element={
        <GuestRoute>
          <AuthPage/>
        </GuestRoute>
        } />
      <Route path='/' element={
        <ProtectedRoute>
          <Home/>
        </ProtectedRoute>
        } />
      <Route path='/profile' element={
        <ProfilePage/>
      }/>
    </Routes>
  )
}

export default App
