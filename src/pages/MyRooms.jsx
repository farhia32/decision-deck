import { Link } from 'react-router-dom'
import {  Plus  } from 'lucide-react'

function MyRooms() {
return (
 <div className="mx-auto max-w-6xl px-6 py-10">
  <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
    <div>
     <p className="mb-2 text-sm font-semibold text-indigo-600"> YOUR WORKSPACE </p>
    <h1 className="text-3xl font-bold tracking-tight text-slate-900"> My Decision Rooms</h1>
     <p className="mt-2 text-slate-600"> Manage the decision rooms you've created and keep everything organized.</p>
</div>

 <Link to="/create-room" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"> <Plus size={18} /> Create a Room </Link>
</section>
</div>
    )
}

export default MyRooms
