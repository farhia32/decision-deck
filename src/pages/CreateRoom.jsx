import { Link } from 'react-router-dom'
import { ArrowLeft, PlusCircle } from 'lucide-react'

function CreateRoom() {
return (
  <div className="min-h-screen bg-slate-50 px-6 py-10">
    <div className="mx-auto max-w-4xl">
    <Link to="/dashboard" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
     <ArrowLeft size={17} /> Back to Dashboard</Link>

<div className="mb-10">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><PlusCircle size={25} /></div>
      <p className="mb-2 text-sm font-semibold text-indigo-600"> CREATE A DECISION ROOM </p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Bring your group together.</h1>
      <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600"> Start a new decision, invite people to participate and find the best way forward together.</p>
 </div>
</div>
</div>
)
}

export default CreateRoom
