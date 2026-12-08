import {Link} from 'react-router-dom'

function JoinRoom() {
return (
<div className="mx-auto max-w-4xl px-6 py-10">

  <div className="mb-10">
    <p className="mb-2 text-sm font-semibold text-indigo-600"> JOIN A DECISION ROOM </p>
   <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Your voice belongs at the table. </h1>
   <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600"> Enter the invitation code shared with you to join a group decision, share your ideas and cast your vote. </p>
 </div>

<section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
 <div className="mb-8">
    <h2 className="text-xl font-bold text-slate-900">  Enter your invitation code </h2>
    <p className="mt-2 text-sm leading-6 text-slate-500"> Have a code from a friend or colleague? Enter it below to access their decision room.</p>
</div>

 <form onSubmit={(event) => event.preventDefault()} className="space-y-6">
 <div>
<label htmlFor="invitationCode" className="mb-2 block text-sm font-semibold text-slate-700"> Invitation Code </label>
    <input type="text" id="invitationCode" name="invitationCode" placeholder="e.g. DD-AB12CD" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
    <p className="mt-2 text-xs text-slate-500"> Enter the invitation code exactly as it was shared with you.</p>
</div>

<button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 sm:w-auto">
    Join Decision Room
 </button>
</form>
</section>

<section className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6">
 <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
<div>
 <h2 className="font-bold text-slate-900">Don't have an invitation code?</h2>
 <p className="mt-1 text-sm leading-6 text-slate-600"> Ask the person who created the decision room to share their invitation code with you. </p>
</div>
    <Link to="/dashboard" className="inline-flex shrink-0 items-center justify-center rounded-lg border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100">Back to Dashboard </Link>
</div>
</section>

</div>
    )
}

export default JoinRoom
