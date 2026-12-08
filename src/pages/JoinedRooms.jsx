import { Link } from 'react-router-dom'
import {  KeyRound } from 'lucide-react'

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
        </div>
    )
}

export default JoinedRooms
