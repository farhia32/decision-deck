import { LayoutDashboard, Clock3, CheckCircle2 } from 'lucide-react'

function Dashboard() {
return (
  <div className="min-h-screen bg-slate-50 px-6 py-10">
  <div className="mx-auto max-w-7xl">
<section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
    <div>
        <p className="mb-2 text-sm font-semibold text-indigo-600"> YOUR WORKSPACE </p>
         <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Welcome back! </h1>
        <p className="mt-2 text-slate-600"> Here's an overview of your decisions and activities.</p>
    </div>
    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"> Create a Decision </button>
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

 </div>
        </div>
    )
}

export default Dashboard
