import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import CreateRoom from './pages/CreateRoom'
import AppLayout from './layouts/AppLayout'
import JoinRoom from './pages/JoinRoom'
import MyRooms from './pages/MyRooms'
import DiscoverRooms from './pages/DiscoverRooms'
import JoinedRooms from './pages/JoinedRooms'
import RoomDetails from './pages/RoomDetails'
import RoomResults from './pages/RoomResults'
import Profile from './pages/Profile'

function App() {
return (
  <Routes>
    <Route path="/" element={<MainLayout><Home /></MainLayout>} />
    <Route path="/about" element={<MainLayout><About /></MainLayout>} />
    <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/dashboard" element={<AppLayout> <Dashboard /> </AppLayout>}/>
    <Route path="/create-room" element={ <AppLayout><CreateRoom /> </AppLayout> }/>
    <Route path="/join-room" element={ <AppLayout><JoinRoom /></AppLayout>}/>
    <Route path="/my-rooms" element={ <AppLayout><MyRooms /></AppLayout> }/>
    <Route path="/discover-rooms" element={<AppLayout><DiscoverRooms /></AppLayout>} />
    <Route path="/joined-rooms" element={ <AppLayout><JoinedRooms /></AppLayout>}/>
    <Route path="/rooms/:roomId" element={ <AppLayout> <RoomDetails /></AppLayout>}/>
    <Route path="/rooms/:roomId/results" element={ <AppLayout><RoomResults /></AppLayout> }/>
    <Route path="/profile" element={<AppLayout><Profile /></AppLayout> }/>
   </Routes>
  )
}

export default App
