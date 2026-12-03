import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'

function Footer() {
return (
<footer className="border-t border-slate-200 bg-white px-6 py-10">

<div className="mx-auto max-w-7xl">

  <div className="mb-8">
     <Link to="/" className="mb-3 flex items-center gap-2">
     <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white"> <Layers size={20} /> </div>
     <span className="text-lg font-bold text-slate-900"> DecisionDeck </span></Link>
    <p className="max-w-md text-sm leading-6 text-slate-500"> Stop debating. Start deciding. DecisionDeck helps individuals and groups organize choices, compare options and make better decisions together.</p>
</div>

<div className="mb-8 flex flex-wrap gap-8">

 <div>
  <h3 className="mb-3 text-sm font-semibold text-slate-900"> Explore </h3>
    <div className="flex flex-col gap-2">
      <Link to="/" className="text-sm text-slate-500 hover:text-indigo-600"> Home </Link>
      <Link to="/about" className="text-sm text-slate-500 hover:text-indigo-600"> About Us </Link>
      <Link to="/contact" className="text-sm text-slate-500 hover:text-indigo-600"> Contact Us </Link>
    </div>
</div>

    <div>
      <h3 className="mb-3 text-sm font-semibold text-slate-900"> Account </h3>
      <div className="flex flex-col gap-2">
     <Link to="/login" className="text-sm text-slate-500 hover:text-indigo-600"> Login </Link>
    <Link to="/register" className="text-sm text-slate-500 hover:text-indigo-600"> Sign Up </Link>
    </div>
</div>
</div>

   <div className="border-t border-slate-200 pt-6">
      <p className="text-center text-sm text-slate-500"> © {new Date().getFullYear()} DecisionDeck. All rights reserved.</p>
    </div>

</div>

</footer>
  )
}

export default Footer
