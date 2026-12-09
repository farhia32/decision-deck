import { Trophy } from 'lucide-react'

function RoomResults() {
return (
<div className="mx-auto max-w-6xl px-6 py-10">
           
<section className="mb-8 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
 <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600"> <Trophy size={32} /></div>
  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"> <CheckCircle2 size={14} /> Decision Finalized </span>
    <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900"> The decision is in! </h1>
     <p className="mt-2 text-slate-600"> Your group has successfully reached a decision. </p>
 <div className="mx-auto mt-7 max-w-2xl rounded-xl border border-indigo-100 bg-indigo-50/60 p-6">
  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600"> Winning Option </p>
  <h2 className="mt-3 text-2xl font-bold text-slate-900"> Enashipai Resort & Spa </h2>
  <p className="mt-2 text-sm text-slate-600"> The most preferred location for the team retreat. </p>
  <p className="mt-5 text-4xl font-bold text-indigo-600"> 62% </p>
  <p className="mt-1 text-xs text-slate-500">  Of all votes received </p>
 </div>
 </section>

<section className="mb-8 grid gap-6 lg:grid-cols-3">
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
    <div className="mb-6 flex items-center gap-2">
    <BarChart3 size={21} className="text-indigo-600" />
  <h2 className="text-xl font-bold text-slate-900"> Vote Breakdown </h2>
</div>
<p className="mb-6 text-sm text-slate-500"> See how participants voted across all available options.</p>
  <div className="space-y-6">
 <div>
 <div className="mb-2 flex items-center justify-between gap-3">
   <div className="flex items-center gap-2">
     <span className="text-sm font-semibold text-slate-800">  Enashipai Resort & Spa </span>
     <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">  Winner </span>
</div>
 <span className="text-sm font-bold text-slate-900"> 62% </span>
</div>
 <div className="h-3 overflow-hidden rounded-full bg-slate-100">
   <div className="h-full w-[62%] rounded-full bg-indigo-600" />
</div>
 <p className="mt-2 text-xs text-slate-400"> 5 votes </p>
</div>

<div>
 <div className="mb-2 flex items-center justify-between gap-3">
    <span className="text-sm font-semibold text-slate-800"> Safari Park Hotel </span>
     <span className="text-sm font-bold text-slate-900">  25% </span>
</div>

<div className="h-3 overflow-hidden rounded-full bg-slate-100">
     <div className="h-full w-[25%] rounded-full bg-slate-400" />
    </div>

 <p className="mt-2 text-xs text-slate-400"> 2 votes </p>
</div>
 <div>
<div className="mb-2 flex items-center justify-between gap-3">
    <span className="text-sm font-semibold text-slate-800"> Brackenhurst Conference Centre </span>
   <span className="text-sm font-bold text-slate-900"> 13% </span>
</div>

 <div className="h-3 overflow-hidden rounded-full bg-slate-100">
     <div className="h-full w-[13%] rounded-full bg-slate-300" />
 </div>
     <p className="mt-2 text-xs text-slate-400"> 1 vote</p>
            </div>
        </div>
    </div>

<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
 <div className="mb-6 flex items-center gap-2">
  <Users size={21} className="text-indigo-600" />
   <h2 className="text-xl font-bold text-slate-900"> Participation </h2>
</div>

 <div className="space-y-5">
 <div>
  <p className="text-sm text-slate-500">Total Participants</p>
  <p className="mt-1 text-3xl font-bold text-slate-900">  10 </p>
</div>

<div className="border-t border-slate-100 pt-5">
  <p className="text-sm text-slate-500">Votes Submitted</p>
  <p className="mt-1 text-2xl font-bold text-slate-900"> 8 </p>
</div>

<div className="border-t border-slate-100 pt-5">
  <p className="text-sm text-slate-500">Participation Rate</p>
  <p className="mt-1 text-2xl font-bold text-indigo-600"> 80%</p>
 </div>

  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
  <div className="h-full w-[80%] rounded-full bg-indigo-600" />
 </div>
 </div>
 </div>
</section>

        </div>
    )
}

export default RoomResults
