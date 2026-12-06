import { Link } from 'react-router-dom'
import { ArrowRight, Users, MessageCircle, CircleCheck, Sparkles,} from 'lucide-react'

function Home() {
return (
   <main className="bg-slate-50">

<section className="px-6 pt-10 pb-20 md:pt-14 md:pb-24">
  <div className="mx-auto grid max-w-7xl items-start gap-12 md:grid-cols-2"><div>
  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"><Sparkles size={16} />Built for teams, friends and event planners</div>
   <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl"> Stop debating.<span className="block text-indigo-600"> Start deciding.</span></h1>
    <p className="mb-8 max-w-xl text-base leading-8 text-slate-600 md:text-lg"> DecisionDeck turns endless group chats into clear, organized decision rooms. Suggest options, invite participants, collect votes, discuss trade-offs, and lock in a final choice everyone can stand behind.</p>
      <div className="flex flex-wrap items-center gap-4">
        <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700"> Get Started<ArrowRight size={18} /></Link>
        <a href="/howitworks" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"> See How It Works</a>
    </div>
  <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-500">
    <span className="flex items-center gap-2"><CircleCheck size={16} className="text-green-600"/> Free to start </span>
    <span className="flex items-center gap-2"><CircleCheck size={16} className="text-green-600" />Invite via link or code </span>
     <span className="flex items-center gap-2"> <CircleCheck size={16} className="text-green-600" /> Clear vote breakdowns </span>
   </div>
</div>

<div className="relative">
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
<div className="mb-6 flex items-center justify-between"><div>
    <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
        <span className="h-2 w-2 rounded-full bg-indigo-500"/> Voting Open </span>

    <h2 className="mt-3 text-xl font-bold text-slate-900"> Q2 Team Offsite Venue </h2>
    <p className="mt-1 text-sm text-slate-500"> 8 of 10 people have voted </p>
    </div> <Users size={25} className="text-indigo-600" /></div>

    <div className="mb-6 rounded-xl bg-slate-50 p-4">
    <div className="mb-3 flex items-center justify-between">
    <span className="text-sm font-medium text-slate-600"> Participation </span>
     <span className="font-bold text-indigo-600"> 80% </span>
    </div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
    <div className="h-full w-4/5 rounded-full bg-indigo-600" /></div>
</div>

<div className="space-y-4">
<div className="rounded-xl border-2 border-indigo-500 bg-indigo-50/50 p-4">
  <div className="mb-3 flex items-center justify-between">
    <span className="font-semibold text-slate-900"> Enashipai Resort & Spa </span>
    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700"> Leading </span>
  </div>

    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-500">5 votes</span>
      <span className="font-bold text-indigo-600">62%</span>
    </div>

   <div className="mt-2 h-2 rounded-full bg-slate-200">
        <div className="h-full w-[62%] rounded-full bg-indigo-600" /></div>
</div>

    <div className="rounded-xl border border-slate-200 p-4">
        <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-slate-800"> Safari Park Hotel </span>
        <span className="text-sm font-semibold text-slate-600"> 25% </span>
        </div>
  <div className="h-2 rounded-full bg-slate-200">
    <div className="h-full w-1/4 rounded-full bg-indigo-400" />
</div>
</div>

   <div className="rounded-xl border border-slate-200 p-4">
  <div className="mb-3 flex items-center justify-between">
     <span className="font-semibold text-slate-800"> Brackenhurst Conference and Retreat Centre </span>
     <span className="text-sm font-semibold text-slate-600"> 13% </span>
 </div>

     <div className="h-2 rounded-full bg-slate-200">
   <div className="h-full w-[13%] rounded-full bg-indigo-400" />
 </div>
 </div>

 </div>

 <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
     <span className="flex items-center gap-2"> <MessageCircle size={16} /> 4 comments </span>
 </div>
 </div>

     <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-green-200 bg-white p-3 shadow-lg"><CircleCheck size={22} className="text-green-600" /><div>
        <p className="text-xs font-semibold text-green-700"> Decision Finalized</p>
        <p className="text-xs text-slate-600"> Enashipai Resort & Spa  - 62%</p>
  </div>
</div>
 </div>

</div>
</section>

    </main>
)
}

export default Home
