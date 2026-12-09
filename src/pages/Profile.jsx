import { UserRound, Camera, Pencil } from 'lucide-react'

function Profile() {
 return (
 <div className="mx-auto max-w-6xl px-6 py-10">
 <div className="mb-8">
    <h1 className="text-2xl font-bold text-slate-900"> Profile </h1>
    <p className="mt-1 text-sm text-slate-500">  Manage your personal information and account settings. </p>
</div>
 <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
  <div className="flex items-center gap-5">
 <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600"> <UserRound size={38} />
  <button type="button" className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-white">
     <Camera size={14} />
 </button>
 </div>

<div>
    <h2 className="text-lg font-bold text-slate-900"> Farhia Adan </h2>
     <p className="text-sm text-slate-500"> farhia@decisiondeck.app </p>

 <div className="mt-2 flex flex-wrap items-center gap-3">
  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"> Member since Nov 2025</span>
  <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"> Change photo </button>
 </div>
 </div>
 </div>

<button className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
 <Pencil size={15} /> Edit Profile
</button>

 </div>
 </div>

</div>
    )
}

export default Profile
