import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'

function Navbar() {
return (
  <nav className="border-b border-slate-200 bg-white px-8 py-4">
    <div className="mx-auto flex max-w-7xl items-center justify-between">
  <Link to="/" className="flex shrink-0 items-center gap-3">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white"><Layers size={25} /></div>
  <span className="text-2xl font-bold text-slate-900"> DecisionDeck </span>
</Link>

 <div className="flex items-center gap-12">
    <div className="flex items-center gap-8">
     <Link to="/" className="text-base font-medium text-slate-600 transition hover:text-indigo-600"> Home </Link>
     <Link to="/about" className="text-base font-medium text-slate-600 transition hover:text-indigo-600"> About </Link>
     <Link to="/howitworks" className="text-base font-medium text-slate-600 transition hover:text-indigo-600"> How It Works</Link>
     <Link to="/contact" className="text-base font-medium text-slate-600 transition hover:text-indigo-600">Contact </Link>
    </div>

 <div className="flex items-center gap-5">
    <Link to="/login" className="text-base font-semibold text-slate-700 transition hover:text-indigo-600"> Login </Link>
    <Link to="/register" className="rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-indigo-700"> Sign Up </Link>
</div>
</div>
</div>
    </nav>
)
}

export default Navbar
