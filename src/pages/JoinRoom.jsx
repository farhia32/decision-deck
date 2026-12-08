import { KeyRound } from 'lucide-react'

function JoinRoom() {
return (
<div className="mx-auto max-w-4xl px-6 py-10">

  <div className="mb-10">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <KeyRound size={25} /></div>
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

</div>
    )
}

export default JoinRoom
