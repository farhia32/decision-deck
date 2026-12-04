import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-indigo-500 bg-[#4F46E5] px-6 py-10">
      <div className="mx-auto max-w-7xl">

    <div className="flex flex-wrap items-start justify-between gap-12">
     <div className="max-w-md">
        <Link to="/" className="mb-3 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-indigo-600">
        <Layers size={20} />
        </div>
        <span className="text-lg font-bold text-white">DecisionDeck</span>
        </Link>

    <p className="text-sm leading-6 text-indigo-100"> Stop debating. Start deciding. DecisionDeck helps individuals and groups organize choices, compare options and make better decisions together.</p>
</div>

        <div className="flex flex-wrap gap-16">

    <div>
        <h3 className="mb-3 text-sm font-semibold text-white">Explore</h3>

    <div className="flex flex-col gap-2">
        <Link to="/" className="text-sm text-indigo-100 hover:text-slate-400">Home </Link>
        <Link to="/about" className="text-sm text-indigo-100 hover:text-slate-400"> About Us</Link>
        <Link to="/contact" className="text-sm text-indigo-100 hover:text-slate-400"> Contact Us </Link>
    </div>
</div>

    <div>
      <h3 className="mb-3 text-sm font-semibold text-white"> Account </h3>
        <div className="flex flex-col gap-2">
        <Link to="/login" className="text-sm text-indigo-100 hover:text-slate-400"> Login </Link>
        <Link to="/register" className="text-sm text-indigo-100 hover:text-slate-400"> Sign Up </Link>
        </div>
    </div>
</div>
</div>

    <div className="mt-8 border-t border-indigo-400 pt-6">
    <p className="text-center text-sm text-indigo-100"> © {new Date().getFullYear()} DecisionDeck. All rights reserved.</p>
    </div>

 </div>
</footer>
  )
}

export default Footer
