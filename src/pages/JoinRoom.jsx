import { Link } from 'react-router-dom'
import { ArrowLeft, KeyRound } from 'lucide-react'

function JoinRoom() {
return (
<div className="mx-auto max-w-4xl px-6 py-10">
 <Link to=" /dashboard" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600" > <ArrowLeft size={17} /> Back to Dashboard </Link>

  <div className="mb-10">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <KeyRound size={25} /></div>
    <p className="mb-2 text-sm font-semibold text-indigo-600"> JOIN A DECISION ROOM </p>
   <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Your voice belongs at the table. </h1>
   <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600"> Enter the invitation code shared with you to join a group decision, share your ideas and cast your vote. </p>
 </div>
</div>
    )
}

export default JoinRoom
