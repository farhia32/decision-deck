import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Users, Clock3, ArrowRight, Compass, CheckCircle2 } from 'lucide-react'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../firebase/firebase'

function DiscoverRooms() {
    const [rooms, setRooms] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const roomsQuery = query(collection(db, 'rooms'), where('access', '==', 'public'))

        const unsubscribe = onSnapshot(
            roomsQuery,
            (snapshot) => {
                const publicRooms = snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))

                publicRooms.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0))

                setRooms(publicRooms)
                setLoading(false)
                setError('')
            },
            (err) => {
                console.error('Error loading discover rooms:', err)
                setError('Unable to load public rooms. Please try again.')
                setLoading(false)
            }
        )

        return () => unsubscribe()
    }, [])

    const filteredRooms = rooms.filter((room) =>
        `${room.title || ''} ${room.decisionQuestion || ''} ${room.description || ''} ${room.creatorName || ''}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    )

    const formatDate = (date) => {
        if (!date) return 'No deadline set'

        return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
    }

    const isCompleted = (room) => room.status === 'completed'

    return (
        <div className="mx-auto max-w-6xl px-6 py-10">
            <section className="mb-10">
                <p className="mb-2 text-sm font-semibold text-indigo-600">EXPLORE DECISIONS</p>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Discover Rooms</h1>
                <p className="mt-2 text-slate-600">Explore public decision rooms, discover ideas and join conversations that matter.</p>
            </section>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search rooms, decisions or creators..." className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                </div>
                <div className="rounded-xl bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-700">
                    {loading ? 'Loading rooms...' : `${filteredRooms.length} rooms found`}
                </div>
            </div>

            {error && <p className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">{error}</p>}

            {loading ? (
                <p className="py-16 text-center text-sm text-slate-500">Finding public decision rooms...</p>
            ) : filteredRooms.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredRooms.map((room) => (
                        <div key={room.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                            <div className="mb-4 flex items-center justify-between gap-2">
                                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">Public Room</span>
                                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isCompleted(room) ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{isCompleted(room) ? 'Completed' : 'Active'}</span>
                            </div>

                            <div className="mb-3 flex items-center gap-1 text-xs text-slate-500"><Users size={14} /> {room.participantCount || 0} participants</div>
                            <h2 className="text-lg font-bold text-slate-900">{room.title}</h2>
                            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{room.decisionQuestion}</p>

                            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                                <p className="text-xs text-slate-500">Created by <span className="font-semibold text-slate-700">{room.creatorName || 'Room Creator'}</span></p>
                                <p className="flex items-center gap-2 text-xs text-slate-500"><Clock3 size={14} /> Deadline: {formatDate(room.deadline)}</p>
                                {isCompleted(room) && <p className="flex items-center gap-2 text-xs text-emerald-600"><CheckCircle2 size={14} /> Decision completed</p>}
                            </div>

                            <Link to={isCompleted(room) ? `/rooms/${room.id}/results` : `/rooms/${room.id}`} className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
                                {isCompleted(room) ? 'View Results' : 'View Room'} <ArrowRight size={16} />
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                    <Compass size={36} className="mx-auto mb-4 text-indigo-500" />
                    <h2 className="text-lg font-bold text-slate-900">No public rooms found</h2>
                    <p className="mt-2 text-sm text-slate-500">{searchTerm ? 'Try another search term.' : 'There are currently no public rooms available to discover.'}</p>
                </div>
            )}
        </div>
    )
}

export default DiscoverRooms
