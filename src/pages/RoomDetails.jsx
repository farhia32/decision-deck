import { Users, Clock3, Copy, MoreHorizontal, Plus, Vote, BarChart3, Lock, MessageCircle, Send} from 'lucide-react'

function RoomDetails() {
return (
  <div className="mx-auto max-w-6xl px-6 py-10">
   
  <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
    <div>
    <div className="mb-4 flex flex-wrap items-center gap-3">
    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"> Active </span>
    <span className="text-sm text-slate-400"> Decision Room </span>
</div>

    <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Where should we hold our team retreat? </h1>
    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600"> Help the team choose the best location for our upcoming retreat. Review the options, share your thoughts, and cast your vote.</p>
</div>

 <button type="button" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
   <MoreHorizontal size={19} /> More
 </button>
 </div>

  <div className="mt-7 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-3">
 <div className="flex items-center gap-3"> <Users size={19} className="text-indigo-500" />

 <div>
  <p className="text-xs text-slate-400">Participants</p>
 <p className="text-sm font-semibold text-slate-800">  0 members </p>
 </div>
</div>

 <div className="flex items-center gap-3">
     <Clock3 size={19} className="text-indigo-500" />

<div>
  <p className="text-xs text-slate-400">Voting deadline</p>
 <p className="text-sm font-semibold text-slate-800"> Not set </p>
</div>
</div>

  <div className="flex items-center gap-3">  <Users size={19} className="text-indigo-500" />
<div>
<p className="text-xs text-slate-400">Created by</p>
<p className="text-sm font-semibold text-slate-800"> Room Creator </p>
</div>
 </div>
</div>
 </section>


<section className="mb-8 grid gap-6 lg:grid-cols-2">
  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6">
  <div className="flex items-center justify-between gap-4">
<div>
 <p className="text-sm font-semibold text-indigo-700"> INVITATION CODE </p>
 <p className="mt-2 text-2xl font-bold tracking-widest text-slate-900"> DD-AB12CD </p>
 <p className="mt-2 text-xs text-slate-500"> Share this code with people you'd like to invite. </p>
</div>

 <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100">
 <Copy size={17} /> Copy 
 </button>
</div>
</div>

<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
 <div className="mb-5 flex items-center justify-between">
 <div>
  <p className="text-sm font-semibold text-slate-700"> PARTICIPATION </p>
 <p className="mt-1 text-sm text-slate-500"> Member activity in this room </p>
</div>
<Users size={22} className="text-indigo-500" />
 </div>

<div className="flex items-end justify-between">
 <div>
  <p className="text-3xl font-bold text-slate-900">0%</p>
  <p className="mt-1 text-xs text-slate-500"> Participation rate </p>
</div>
<p className="text-sm font-medium text-slate-600"> 0 of 0 members </p>
</div>
<div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
<div className="h-full w-0 rounded-full bg-indigo-600" />
</div>
</div>
</section>

<section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
  <div>
    <h2 className="text-xl font-bold text-slate-900"> Decision Options </h2>
    <p className="mt-1 text-sm text-slate-500"> Review the available choices and select your preferred option. </p>
</div>

 <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100">
  <Plus size={18} /> Add Option
</button>
</div>

<div className="space-y-4">
  <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-5">
  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
<div>
  <div className="flex items-center gap-2">
    <h3 className="font-semibold text-slate-900"> Enashipai Resort & Spa </h3>
    <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700"> Leading option</span>
</div>
 <p className="mt-2 text-sm leading-6 text-slate-600"> A relaxing retreat with beautiful scenery and team-building facilities.</p>
</div>
<button type="button" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
 <Vote size={17} /> Vote
</button>
</div>
<div className="mt-5 flex items-center justify-between text-xs text-slate-500">
    <span>0 votes</span>
     <span>0% of votes</span>
</div>
<div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
 <div className="h-full w-0 rounded-full bg-indigo-600" />
</div>
</div>

 <div className="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-200">
 <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
<div>
    <h3 className="font-semibold text-slate-900"> Safari Park Hotel</h3>
    <p className="mt-2 text-sm leading-6 text-slate-600"> A spacious venue with conference facilities and entertainment options. </p>
</div>
<button type="button"  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600">
 <Vote size={17} /> Vote
</button>
 </div>
<div className="mt-5 flex items-center justify-between text-xs text-slate-500">
  <span>0 votes</span>
  <span>0% of votes</span>
 </div>
<div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
<div className="h-full w-0 rounded-full bg-indigo-600" />
</div>
 </div>

<div className="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-200">
  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
    <div>
     <h3 className="font-semibold text-slate-900"> Brackenhurst Conference Centre</h3>
     <p className="mt-2 text-sm leading-6 text-slate-600"> A peaceful location surrounded by nature, ideal for group activities.</p>
    </div>

 <button type="button" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600">
    <Vote size={17} /> Vote
 </button>
</div>

<div className="mt-5 flex items-center justify-between text-xs text-slate-500">
    <span>0 votes</span>
    <span>0% of votes</span>
</div>

 <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
<div className="h-full w-0 rounded-full bg-indigo-600" />
</div>
</div>
</div>
</section>

<section className="mb-8 grid gap-6 lg:grid-cols-3">
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
     <div className="mb-6 flex items-center gap-2"> <BarChart3 size={21} className="text-indigo-600" />
  <h2 className="text-xl font-bold text-slate-900"> Voting Summary </h2>
 </div>

 <div className="grid gap-4 sm:grid-cols-3">
    <div className="rounded-xl bg-slate-50 p-5">
     <p className="text-sm text-slate-500">Total Votes</p>
     <p className="mt-2 text-2xl font-bold text-slate-900">0</p>
</div>
 <div className="rounded-xl bg-slate-50 p-5">
  <p className="text-sm text-slate-500">Total Options</p>
  <p className="mt-2 text-2xl font-bold text-slate-900">3</p>
 </div>
<div className="rounded-xl bg-slate-50 p-5">
  <p className="text-sm text-slate-500">Participation</p>
  <p className="mt-2 text-2xl font-bold text-slate-900">0%</p>
</div>
</div>
<div className="mt-6 rounded-xl border border-dashed border-slate-300 p-5 text-center">
  <p className="text-sm font-medium text-slate-600"> Voting results will appear here.</p>
  <p className="mt-1 text-xs text-slate-400"> Results update as participants cast their votes. </p>
</div>
 </div>
 <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
   <h2 className="text-lg font-bold text-slate-900"> Room Management </h2>
    <p className="mt-2 text-sm leading-6 text-slate-500"> As the room creator, you can close voting when everyone has had a chance to participate. </p>

 <div className="mt-6 rounded-xl bg-emerald-50 p-4">
   <div className="flex items-center gap-2">
     <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
      <p className="text-sm font-semibold text-emerald-700"> Voting is open </p>
    </div>

 <p className="mt-2 text-xs leading-5 text-emerald-700"> Participants can currently review options and submit their votes. </p>
</div>
   <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">
    <Lock size={17} /> Close Voting & Finalize
 </button>
 <p className="mt-3 text-xs leading-5 text-slate-400"> Only the room creator should be able to finalize a decision. </p>
 </div>
</section>

<section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
 <div className="mb-6">
<div className="flex items-center gap-2">
 <MessageCircle size={21} className="text-indigo-600" />

 <h2 className="text-xl font-bold text-slate-900"> Discussion </h2>
 </div>
 <p className="mt-2 text-sm text-slate-500">  Share your thoughts and discuss the available options with your group.</p>
</div>

    <form onSubmit={(event) => event.preventDefault()} className="mb-8">
        <label htmlFor="comment" className="mb-2 block text-sm font-semibold text-slate-700"> Add to the discussion </label>
        <textarea id="comment" name="comment" rows="3" placeholder="Share your thoughts about the options..." className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
        <div className="mt-3 flex justify-end">
         <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
         <Send size={16} /> Post Comment
         </button>
        </div>
    </form>

 <div className="border-t border-slate-100 pt-8 text-center">
   <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500"> <MessageCircle size={23} /></div>
    <h3 className="font-semibold text-slate-800"> No discussion yet </h3>
    <p className="mt-2 text-sm text-slate-500"> Be the first to share your thoughts and get the conversation started. </p>
    </div>
</section>

  </div>
    )
}

export default RoomDetails
