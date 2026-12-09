import { UserRound, Camera, Pencil, FolderOpen, Users, CheckCircle2,  LockKeyhole, Mail, ChevronRight, LogOut } from 'lucide-react'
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

<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
 <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
  <div className="flex items-center justify-between">
     <p className="text-sm font-medium text-slate-500"> Rooms Created </p>
     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <FolderOpen size={20} /> </div> 
</div>
   <h3 className="mt-3 text-2xl font-bold text-slate-900"> 7 </h3>
</div>

 <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
  <div className="flex items-center justify-between">
     <p className="text-sm font-medium text-slate-500"> Rooms Joined </p>
     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <Users size={20} /></div>
</div>
 <h3 className="mt-3 text-2xl font-bold text-slate-900"> 5 </h3>
 </div>

 <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
  <div className="flex items-center justify-between">
     <p className="text-sm font-medium text-slate-500">  Decisions Completed </p>
     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600"> <CheckCircle2 size={20} /> </div>
</div>
 <h3 className="mt-3 text-2xl font-bold text-green-600">  12 </h3>
</div>
</div>


<div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
 <div className="mb-6">
     <h2 className="text-lg font-bold text-slate-900"> Account Information </h2>
     <p className="mt-1 text-sm text-slate-500"> Your personal details and account information. </p>
</div>

<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
<div>
    <label className="mb-2 block text-sm font-semibold text-slate-700"> Full Name</label>
    <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"> Farhia Adan</div>
 </div>
 <div>
 <label className="mb-2 block text-sm font-semibold text-slate-700"> Email Address </label>
 <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"> farhia@decisiondeck.app</div></div>
 </div>
</div>

<div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div className="mb-6">
   <h2 className="text-lg font-bold text-slate-900"> Account Security</h2>
   <p className="mt-1 text-sm text-slate-500"> Manage your password and email preferences.</p>
</div>

<div className="divide-y divide-slate-100">
 <button type="button" className="flex w-full items-center justify-between py-4 text-left transition hover:bg-slate-50">
 <div className="flex items-center gap-4">
     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <LockKeyhole size={20} /></div>
    <div>
    <h3 className="text-sm font-semibold text-slate-900"> Change Password </h3>
     <p className="mt-1 text-xs text-slate-500"> Update your account password.</p>
</div>
</div>
<ChevronRight size={20} className="text-slate-400" />
 </button>

<button type="button" className="flex w-full items-center justify-between py-4 text-left transition hover:bg-slate-50">
   <div className="flex items-center gap-4">
     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <Mail size={20} /> </div>
    <div>
    <h3 className="text-sm font-semibold text-slate-900"> Update Email Address</h3>
    <p className="mt-1 text-xs text-slate-500">  Change the email linked to your account. </p>
 </div>
</div>
<ChevronRight size={20} className="text-slate-400" />
</button>
</div>
</div>

<div className="mt-6 rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
 <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <h2 className="text-base font-bold text-slate-900"> Sign Out </h2>
     <p className="mt-1 text-sm text-slate-500"> Sign out of your DecisionDeck account on this device.</p>
</div>
 <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50">
    <LogOut size={17} /> Sign Out
</button>
 </div>
</div>

</div>
    )
}

export default Profile
