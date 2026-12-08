import { Link } from 'react-router-dom'
import { LayoutDashboard,  KeyRound , Clock3, CheckCircle2,  Users, ArrowRight  } from 'lucide-react'

function Dashboard() { 
return (
  <div className="min-h-screen bg-slate-50 px-6 py-10">
  <div className="mx-auto max-w-7xl">
<section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
    <div>
        <p className="mb-2 text-sm font-semibold text-indigo-600"> YOUR WORKSPACE </p>
         <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Welcome back! </h1>
        <p className="mt-2 text-slate-600"> Here's an overview of your decisions and activities.</p>
    </div >
    <div className="flex items-center gap-4">
      <Link to="/join-room"  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"><KeyRound size={16}/> Join Room</Link>
    <Link to="/create-room" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"> Create a Decision </Link>
    </div>
</section>

<section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="mb-5 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><LayoutDashboard size={22} /> </div>
            <span className="text-sm font-medium text-slate-400">All time</span>
        </div>
        <p className="text-3xl font-bold text-slate-900">0</p>
        <p className="mt-1 text-sm text-slate-500">Total Decision Rooms</p>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600"> <Clock3 size={22} /> </div>
            <span className="text-sm font-medium text-slate-400">In progress</span>
        </div>
        <p className="text-3xl font-bold text-slate-900">0</p>
        <p className="mt-1 text-sm text-slate-500">Active Decisions</p>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 size={22} /> </div>
            <span className="text-sm font-medium text-slate-400">Finalized</span>
        </div>
        <p className="text-3xl font-bold text-slate-900">0</p>
        <p className="mt-1 text-sm text-slate-500">Completed Decisions</p>
    </div>
</section>
  
<section className="mb-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6">
<div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
  <div>
     <h2 className="text-lg font-bold text-slate-900">Have an invitation code?</h2>
     <p className="mt-1 text-sm text-slate-600">Join a decision room created by someone else.</p>
  </div>
 <form onSubmit={(event) => event.preventDefault()} className="flex w-full flex-col gap-3 sm:flex-row md:max-w-lg">
    <input type="text" placeholder="Enter invitation code" required className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
    <button type="submit" className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700" >
     Join Room
     </button>
</form>
</div>
</section>

<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900"> Recent Decision Rooms </h2>
        <p className="mt-1 text-sm text-slate-500"> Keep track of your latest group decisions.</p>
    </div>

 <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center">
  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
         <Users size={26} />
     </div>
  <h3 className="font-semibold text-slate-900"> No decision rooms yet </h3>
  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500"> Your decision rooms will appear here. Create your first room and invite others to participate. </p>
    <Link  to="/create-room"className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700">
     Create your first room <ArrowRight size={16} />
     </Link>
    </div>
</section>

<section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
 <div className="mb-6">
     <h2 className="text-lg font-bold text-slate-900">Recently Completed Decisions</h2>
     <p className="mt-1 text-sm text-slate-500">Look back at decisions your groups have finalized.</p>
 </div>

  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"> <CheckCircle2 size={26} /></div>
     <h3 className="font-semibold text-slate-900">No completed decisions yet</h3>
     <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500"> Once you finalize a decision, it will appear here so you can revisit the results. </p>
    </div>
</section>

 </div>
     </div>
    )
}

export default Dashboard
