import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutDashboard, KeyRound, Clock3, CheckCircle2, Users, ArrowRight, PlusCircle, FolderOpen } from 'lucide-react'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

function Dashboard() {
  const [rooms, setRooms] = useState([])
  const [publicRooms, setPublicRooms] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let unsubscribeOwnRooms = null
    let unsubscribePublicRooms = null
    let ownRoomsLoaded = false
    let publicRoomsLoaded = false

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)

      if (unsubscribeOwnRooms) unsubscribeOwnRooms()
      if (unsubscribePublicRooms) unsubscribePublicRooms()

      ownRoomsLoaded = false
      publicRoomsLoaded = false

      if (!user) {
        setRooms([])
        setPublicRooms([])
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')

      const ownRoomsQuery = query(collection(db, 'rooms'), where('createdBy', '==', user.uid))

      unsubscribeOwnRooms = onSnapshot(
        ownRoomsQuery,
        (snapshot) => {
          const userRooms = snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))
          userRooms.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0))
          setRooms(userRooms)
          ownRoomsLoaded = true

          if (ownRoomsLoaded && publicRoomsLoaded) setLoading(false)
        },
        (err) => {
          console.error('Error loading your rooms:', err)
          setError('Unable to load your decision rooms. Please try again.')
          setLoading(false)
        }
      )

      const publicRoomsQuery = query(collection(db, 'rooms'), where('access', '==', 'public'))

      unsubscribePublicRooms = onSnapshot(
        publicRoomsQuery,
        (snapshot) => {
          const allPublicRooms = snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))
          allPublicRooms.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0))
          setPublicRooms(allPublicRooms)
          publicRoomsLoaded = true

          if (ownRoomsLoaded && publicRoomsLoaded) setLoading(false)
        },
        (err) => {
          console.error('Error loading public rooms:', err)
          setError('Unable to load public decision rooms. Please try again.')
          setLoading(false)
        }
      )
    })

    return () => {
      unsubscribeAuth()
      if (unsubscribeOwnRooms) unsubscribeOwnRooms()
      if (unsubscribePublicRooms) unsubscribePublicRooms()
    }
  }, [])

  const activeRooms = rooms.filter((room) => room.status === 'active')
  const completedRooms = rooms.filter((room) => room.status === 'completed')

  const recentRooms = [...publicRooms]
    .sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0))
    .slice(0, 3)

  const recentlyCompletedRooms = [...publicRooms]
    .filter((room) => room.status === 'completed')
    .sort((a, b) => (b.completedAt?.toMillis?.() || 0) - (a.completedAt?.toMillis?.() || 0))
    .slice(0, 3)

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return 'Date unavailable'

    return timestamp.toDate().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">YOUR WORKSPACE</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome back, {currentUser?.displayName || currentUser?.email?.split('@')[0] || 'there'}!</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Here's an overview of your decisions and activities.</p>
        </div>
        <div className="flex flex-wrap items-start gap-3">
          <Link to="/join-room" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-slate-800"><KeyRound size={16} /> Join Room</Link>
          <Link to="/create-room" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"><PlusCircle size={16} /> Create a Decision</Link>
        </div>
      </section>

      <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"><LayoutDashboard size={22} /></div>
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">All time</span>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{loading ? '...' : rooms.length}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Total Decision Rooms</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400"><Clock3 size={22} /></div>
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">In progress</span>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{loading ? '...' : activeRooms.length}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Active Decisions</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"><CheckCircle2 size={22} /></div>
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">Finalized</span>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{loading ? '...' : completedRooms.length}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Completed Decisions</p>
        </div>
      </section>

      <section className="mb-8 grid gap-5 sm:grid-cols-2">
        <Link to="/my-rooms" className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-500 dark:hover:shadow-black/20">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"><FolderOpen size={24} /></div>
          <div className="flex-1">
            <h2 className="font-bold text-slate-900 dark:text-white">My Rooms</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage the decision rooms you created.</p>
          </div>
          <ArrowRight size={18} className="text-indigo-600 dark:text-indigo-400" />
        </Link>

        <Link to="/joined-rooms" className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-500 dark:hover:shadow-black/20">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"><Users size={24} /></div>
          <div className="flex-1">
            <h2 className="font-bold text-slate-900 dark:text-white">Joined Rooms</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">View decision rooms you've joined.</p>
          </div>
          <ArrowRight size={18} className="text-emerald-600 dark:text-emerald-400" />
        </Link>
      </section>

      {error && <p className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">{error}</p>}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Decision Rooms</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">The three most recently created public decision rooms.</p>
          </div>
          <Link to="/discover-rooms" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">Discover all rooms <ArrowRight size={16} /></Link>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">Loading recent decision rooms...</p>
        ) : recentRooms.length > 0 ? (
          <div className="space-y-4">
            {recentRooms.map((room) => (
              <Link to={room.status === 'completed' ? `/rooms/${room.id}/results` : `/rooms/${room.id}`} key={room.id} className="block rounded-xl border border-slate-200 p-5 transition hover:border-indigo-300 hover:shadow-sm dark:border-slate-700 dark:hover:border-indigo-500 dark:hover:shadow-black/20">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{room.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{room.decisionQuestion}</p>
                    <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">Created by {room.creatorName || 'Room Creator'} · {formatDate(room.createdAt)}</p>
                  </div>
                  <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${room.status === 'completed' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'}`}>{room.status === 'completed' ? 'Completed' : 'Active'}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-slate-700">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"><Users size={26} /></div>
            <h3 className="font-semibold text-slate-900 dark:text-white">No public decision rooms yet</h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">Public rooms created on DecisionDeck will appear here.</p>
            <Link to="/create-room" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">Create your first room <ArrowRight size={16} /></Link>
          </div>
        )}
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recently Completed Decisions</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">The three decisions that were completed most recently.</p>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">Loading completed decisions...</p>
        ) : recentlyCompletedRooms.length > 0 ? (
          <div className="space-y-4">
            {recentlyCompletedRooms.map((room) => (
              <Link to={`/rooms/${room.id}/results`} key={room.id} className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 p-5 transition hover:border-indigo-300 hover:shadow-sm dark:border-slate-700 dark:hover:border-indigo-500 dark:hover:shadow-black/20 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{room.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{room.decisionQuestion}</p>
                  <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">Completed {formatDate(room.completedAt)}</p>
                </div>
                <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Completed</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-6 py-10 text-center dark:border-slate-700">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"><CheckCircle2 size={26} /></div>
            <h3 className="font-semibold text-slate-900 dark:text-white">No completed public decisions yet</h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">Completed public decisions will appear here so everyone can revisit their results.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Dashboard
