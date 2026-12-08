import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'

function App() {
return (
  <Routes>
    <Route path="/" element={<MainLayout><Home /></MainLayout>} />
    <Route path="/about" element={<MainLayout><About /></MainLayout>} />
    <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
   </Routes>
  )
}

export default App
