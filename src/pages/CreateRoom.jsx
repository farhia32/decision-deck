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

 <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
    <Link to="/dashboard" className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Cancel </Link>
    <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"> <PlusCircle size={18} /> Create Decision Room </button>
</div>
</section>

<div className="border-t border-slate-200 pt-6">
<h3 className="mb-5 text-base font-bold text-slate-900"> Voting & Room Settings</h3>

 <div className="mb-6 max-w-sm">
 <label htmlFor="deadline" className="mb-2 block text-sm font-semibold text-slate-700"> Voting Deadline <span className="font-normal text-slate-400">(Optional)</span></label>
  <input type="date" id="deadline" name="deadline" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
  <p className="mt-2 text-xs text-slate-500"> Set the date when voting should close.</p>
</div>

  <fieldset className="mb-6">
  <legend className="mb-3 text-sm font-semibold text-slate-700"> Invitation Access <span className="text-rose-500">*</span></legend>

    <div className="grid gap-4 sm:grid-cols-2">
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
    <input type="radio" name="access" value="public" defaultChecked className="mt-1 h-4 w-4 accent-indigo-600"/>
    <span>
    <span className="block text-sm font-semibold text-slate-900"> Anyone with the invitation code can join </span>
     <span className="mt-1 block text-xs leading-5 text-slate-500"> Best for quick group polls and open team decisions.</span>
 </span>
</label>

 <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200">
 <input type="radio" name="access" value="private" className="mt-1 h-4 w-4 accent-indigo-600"/>
    <span>
    <span className="block text-sm font-semibold text-slate-900"> Only invited participants can join </span>
    <span className="mt-1 block text-xs leading-5 text-slate-500"> Restrict access to approved participants only.</span>
</span>
</label>
</div>
</fieldset>

 <label className="flex cursor-pointer items-start gap-3">
 <input type="checkbox" name="allowSuggestions" defaultChecked className="mt-1 h-4 w-4 rounded border-slate-300 accent-indigo-600"/>
 <span className="text-sm font-medium text-slate-700"> Allow participants to suggest new options
 <span className="mt-1 block text-xs font-normal text-slate-500"> Participants can contribute their own ideas to the decision room.</span></span>
 </label>
</div>

</div>
</div>
)
}

export default CreateRoom
