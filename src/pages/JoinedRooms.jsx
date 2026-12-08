import { Link } from 'react-router-dom'
import { Search, KeyRound, Filter, Users } from 'lucide-react'

function JoinedRooms() {
return (
  <div className="mx-auto max-w-6xl px-6 py-10">
     <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
        <p className="mb-2 text-sm font-semibold text-indigo-600"> YOUR WORKSPACE</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Joined Rooms </h1>
         <p className="mt-2 text-slate-600"> Keep up with decisions you're participating in and make your voice heard. </p>
    </div>

    <Link to="/join-room" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700" >
      <KeyRound size={18} /> Join a Room
    </Link>
  </section>

<section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1"> <Search size={19}  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
        <input type="text" placeholder="Search joined rooms..." className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
</div>

        <div className="flex items-center gap-3">
            <Filter size={18} className="text-slate-400" />
            <label htmlFor="joinedRoomStatus" className="text-sm font-medium text-slate-600"> Status </label>

    <select id="joinedRoomStatus" className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" >
     <option value="all">All Rooms</option>
     <option value="active">Active</option>
     <option value="completed">Completed</option>
 </select>
 </div>
</div>
</section>

<section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><Users size={30} /></div>
    <h2 className="text-xl font-bold text-slate-900"> No joined rooms yet</h2>
    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500"> You haven't joined any decision rooms yet. Enter an invitation code to join a group, share your ideas, and participate in decisions.</p>

    <Link to="/join-room" className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
     <KeyRound size={18} /> Join Your First Room
    </Link>
</section>

        </div>
    )
}

export default JoinedRooms
