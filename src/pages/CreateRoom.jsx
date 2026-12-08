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

<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
  <div className="mb-7">
     <h2 className="text-xl font-bold text-slate-900"> Room Details </h2>
     <p className="mt-2 text-sm text-slate-500"> Tell everyone what your group needs to decide. </p>
 </div>

    <form className="space-y-6">
     <div>
         <label htmlFor="roomTitle" className="mb-2 block text-sm font-semibold text-slate-700">  Room Title <span className="text-rose-500">*</span> </label>
        <input type="text" id="roomTitle" name="roomTitle" placeholder="e.g. Q2 Team Offsite Venue" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
        <p className="mt-2 text-xs text-slate-500"> A short name that helps participants recognize the topic.</p>
     </div>

     <div>
      <label htmlFor="decisionQuestion" className="mb-2 block text-sm font-semibold text-slate-700"> Decision Question <span className="text-rose-500">*</span> </label>
     <input type="text" id="decisionQuestion" name="decisionQuestion" placeholder="e.g. Where should we host our team retreat?" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
 </div>

     <div>
        <label htmlFor="description" className="mb-2 block text-sm font-semibold text-slate-700"> Description & Context <span className="font-normal text-slate-400">(Optional)</span></label>
         <textarea id="description" name="description" rows="4" placeholder="Add budget guidelines, dates, or criteria participants should keep in mind before voting..." className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
     </div>
 </form>
</section>

</div>
</div>
)
}

export default CreateRoom
