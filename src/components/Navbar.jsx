import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'

function Navbar() {
return (
    <nav className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">

<Link to="/" className="flex items-center gap-2">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><Layers size={23} /> </div>
    <span className="text-xl font-bold text-slate-900"> DecisionDeck</span>
</Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600"> Home </Link>
        <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-indigo-600"> About </Link>
        <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-indigo-600"> Contacts </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-indigo-600" > Login </Link>
        <Link to="/register" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"> Sign Up </Link>
      </div>

</nav>
  )
}

export default Navbar
