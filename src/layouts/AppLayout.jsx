import { Link, NavLink } from 'react-router-dom'
import { Layers, Plus, LayoutDashboard, FolderOpen, Users, UserRound } from 'lucide-react'

function AppLayout({ children }) {
return (
<div className="min-h-screen bg-slate-50 lg:flex">
 <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-slate-200 bg-white px-6 py-8 lg:flex">
    <Link to="/" className="mb-10 flex items-center gap-3">
    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
     <Layers size={24} />
</div>
     <span className="text-xl font-bold text-slate-900"> DecisionDeck </span>
 </Link>

<Link to="/create-room" className="mb-8 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700" >
 <Plus size={19} /> Create Decision </Link>
<p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400"> Workspace </p>

<nav className="space-y-2"> <NavLink to="/dashboard"
 className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
 }`}>
<LayoutDashboard size={19} /> Dashboard
</NavLink>

<NavLink to="/my-rooms" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
 }`}>
     <FolderOpen size={19} /> My Rooms </NavLink>

 <NavLink to="/joined-rooms" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
 isActive ? 'bg-indigo-50 text-indigo-600': 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
 }`}>
 <Users size={19} />Joined Rooms</NavLink>
</nav>

<div className="mt-auto border-t border-slate-200 pt-5">
    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Account </p>

<NavLink to="/profile" className={({ isActive }) =>`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
 isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
}`}>
<UserRound size={19} /> My Profile</NavLink>
</div>
 </aside>

 <div className="min-w-0 flex-1">
 <header className="border-b border-slate-200 bg-white px-5 py-4 lg:hidden">
 <Link to="/" className="flex items-center gap-3">
 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"> <Layers size={22} /> </div>
    <span className="text-xl font-bold text-slate-900"> DecisionDeck </span>
</Link>

<nav className="mt-4 flex gap-5 overflow-x-auto text-sm font-medium">
  <Link to="/dashboard" className="whitespace-nowrap text-slate-600">Dashboard</Link>
  <Link to="/my-rooms" className="whitespace-nowrap text-slate-600">My Rooms</Link>
  <Link to="/joined-rooms" className="whitespace-nowrap text-slate-600">Joined Rooms</Link>
 <Link to="/profile" className="whitespace-nowrap text-slate-600">Profile</Link>
</nav>
</header>

<main className="min-h-screen">
 {children}
</main>
            </div>
        </div>
    )
}

export default AppLayout
