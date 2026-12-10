import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, KeyRound, Filter, Users, CalendarDays, Clock, CheckCircle2 } from 'lucide-react'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

function JoinedRooms() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    let isActive = true

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!isActive) return

      if (!user) {
        setRooms([])
        setError('Please log in to view your joined rooms.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')

        const joinedRoomsQuery = query(
          collection(db, 'rooms'),
          where('participants', 'array-contains', user.uid)
        )

        const snapshot = await getDocs(joinedRoomsQuery)

        if (!isActive) return

        const joinedRooms = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        }))

        joinedRooms.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() || 0
          const dateB = b.createdAt?.toMillis?.() || 0
          return dateB - dateA
        })

        setRooms(joinedRooms)
      } catch (err) {
        console.error('Error fetching joined rooms:', err)
        if (isActive) setError('Could not load your joined rooms. Please try again.')
      } finally {
        if (isActive) setLoading(false)
      }
    })

    return () => {
      isActive = false
      unsubscribe()
    }
  }, [])

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const search = searchTerm.toLowerCase()
      const matchesSearch = room.title?.toLowerCase().includes(search) || room.decisionQuestion?.toLowerCase().includes(search) || room.invitationCode?.toLowerCase().includes(search)
      const matchesStatus = statusFilter === 'all' || room.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [rooms, searchTerm, statusFilter])

  const formatDate = (date) => {
    if (!date) return 'Not set'
    const parsedDate = date.toDate ? date.toDate() : new Date(date)
    if (Number.isNaN(parsedDate.getTime())) return 'Not set'
    return parsedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  const activeCount = rooms.filter((room) => room.status === 'active').length
  const completedCount = rooms.filter((room) => room.status === 'completed').length

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-indigo-600">YOUR WORKSPACE</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Joined Rooms</h1>
          <p className="mt-2 text-slate-600">Keep up with decisions you're participating in and make your voice heard.</p>
        </div>
        <Link to="/join-room" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
          <KeyRound size={18} /> Join a Room
        </Link>
      </section>

      <section className="mb-8 grid gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Joined</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{rooms.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Active Rooms</p>
          <p className="mt-2 text-2xl font-bold text-indigo-600">{activeCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed Rooms</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">{completedCount}</p>
        </div>
      </section>

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search joined rooms..." className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>
          <div className="flex items-center gap-3">
            <Filter size={18} className="text-slate-400" />
            <label htmlFor="joinedRoomStatus" className="text-sm font-medium text-slate-600">Status</label>
            <select id="joinedRoomStatus" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
              <option value="all">All Rooms</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </section>

      {loading && (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <p className="text-sm font-medium text-slate-600">Loading your joined rooms...</p>
        </section>
      )}

      {!loading && error && (
        <section className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-10 text-center">
          <p className="text-sm font-medium text-rose-700">{error}</p>
        </section>
      )}

      {!loading && !error && rooms.length === 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Users size={30} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">No joined rooms yet</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">You haven't joined any decision rooms yet. Enter an invitation code to join a group, share your ideas, and participate in decisions.</p>
          <Link to="/join-room" className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
            <KeyRound size={18} /> Join Your First Room
          </Link>
        </section>
      )}

      {!loading && !error && rooms.length > 0 && filteredRooms.length === 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
          <Search size={30} className="mx-auto mb-4 text-slate-400" />
          <h2 className="text-lg font-bold text-slate-900">No matching rooms found</h2>
          <p className="mt-2 text-sm text-slate-500">Try changing your search or status filter.</p>
        </section>
      )}

      {!loading && !error && filteredRooms.length > 0 && (
        <section className="grid gap-5 md:grid-cols-2">
          {filteredRooms.map((room) => (
            <article key={room.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Users size={24} />
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${room.status === 'completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'}`}>
                  {room.status === 'completed' ? 'Completed' : 'Active'}
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900">{room.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{room.decisionQuestion}</p>
              {room.description && <p className="mt-3 text-sm leading-6 text-slate-500">{room.description}</p>}

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Users size={16} />
                  <span>{room.participantCount || 0} participants</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={16} />
                  <span>Deadline: {formatDate(room.deadline)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  {room.status === 'completed' ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                  <span>Created: {formatDate(room.createdAt)}</span>
                </div>
              </div>
    <Link to={room.status === 'completed' ? `/rooms/${room.id}/results` : `/rooms/${room.id}`}
    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700" >
     {room.status === 'completed' ? 'View Results' : 'View Room'}
 </Link>            

    </article>
          ))}
        </section>
      )}
    </div>
  )
}

export default JoinedRooms
