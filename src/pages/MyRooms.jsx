import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FolderOpen, Plus, Search, CalendarDays, Users, Clock, CheckCircle2, Pencil, Trash2, Save, X } from 'lucide-react'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, getDocs, query, where, doc, updateDoc, deleteDoc, Timestamp } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

function MyRooms() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [editingRoom, setEditingRoom] = useState(null)
  const [editForm, setEditForm] = useState({ title: '', decisionQuestion: '', description: '', deadline: '' })
  const [saving, setSaving] = useState(false)
  const [deletingRoom, setDeletingRoom] = useState('')

  useEffect(() => {
    let isActive = true

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!isActive) return

      if (!user) {
        setRooms([])
        setError('Please log in to view your decision rooms.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')

        const roomsQuery = query(collection(db, 'rooms'), where('createdBy', '==', user.uid))
        const snapshot = await getDocs(roomsQuery)

        if (!isActive) return

        const userRooms = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        }))

        userRooms.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0))
        setRooms(userRooms)
      } catch (err) {
        console.error('Error fetching rooms:', err)
        if (isActive) setError('Could not load your rooms. Please try again.')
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

  const openEditForm = (room) => {
    setEditingRoom(room.id)
    setEditForm({
      title: room.title || '',
      decisionQuestion: room.decisionQuestion || '',
      description: room.description || '',
      deadline: room.deadline || ''
    })
    setError('')
  }

  const handleEditRoom = async (event) => {
    event.preventDefault()
    if (!editingRoom) return

    if (!editForm.title.trim() || !editForm.decisionQuestion.trim()) {
      setError('Please enter a room title and decision question.')
      return
    }

    try {
      setSaving(true)
      setError('')

      const deadlineAt = editForm.deadline
        ? (() => {
            const [year, month, day] = editForm.deadline.split('-').map(Number)
            return Timestamp.fromDate(new Date(year, month - 1, day, 23, 59, 59, 999))
          })()
        : null

      const updatedData = {
        title: editForm.title.trim(),
        decisionQuestion: editForm.decisionQuestion.trim(),
        description: editForm.description.trim(),
        deadline: editForm.deadline || null,
        deadlineAt
      }

      await updateDoc(doc(db, 'rooms', editingRoom), updatedData)

      setRooms((previous) => previous.map((room) => room.id === editingRoom ? { ...room, ...updatedData } : room))
      setEditingRoom(null)
    } catch (err) {
      console.error('Error updating room:', err)
      setError('Could not update this room. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteRoom = async (roomId) => {
    const confirmed = window.confirm('Are you sure you want to permanently delete this room, including all its suggestions, votes, and comments? This cannot be undone.')
    if (!confirmed) return

    try {
      setDeletingRoom(roomId)
      setError('')

      const subcollections = ['options', 'votes', 'comments']

      for (const collectionName of subcollections) {
        const snapshot = await getDocs(collection(db, 'rooms', roomId, collectionName))

        for (const roomDocument of snapshot.docs) {
          await deleteDoc(roomDocument.ref)
        }
      }

      await deleteDoc(doc(db, 'rooms', roomId))

      setRooms((previous) => previous.filter((room) => room.id !== roomId))
      if (editingRoom === roomId) setEditingRoom(null)
    } catch (err) {
      console.error('Error deleting room:', err)
      setError('Could not completely delete this room. Please check your Firestore rules and try again.')
    } finally {
      setDeletingRoom('')
    }
  }

  const activeCount = rooms.filter((room) => room.status === 'active').length
  const completedCount = rooms.filter((room) => room.status === 'completed').length

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">YOUR WORKSPACE</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">My Decision Rooms</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Manage the decision rooms you've created and keep everything organized.</p>
        </div>
        <Link to="/create-room" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700">
          <Plus size={18} /> Create a Room
        </Link>
      </section>

      {error && <p className="mb-5 rounded-lg bg-rose-50 p-4 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-400">{error}</p>}

      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Rooms</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{rooms.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm text-slate-500 dark:text-slate-400">Active Rooms</p>
          <p className="mt-2 text-2xl font-bold text-indigo-600 dark:text-indigo-400">{activeCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm text-slate-500 dark:text-slate-400">Completed Rooms</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400">{completedCount}</p>
        </div>
      </section>

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search your decision rooms..." className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="roomStatus" className="text-sm font-medium text-slate-600 dark:text-slate-300">Status</label>
            <select id="roomStatus" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:ring-indigo-900">
              <option value="all">All Rooms</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </section>

      {loading && (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Loading your decision rooms...</p>
        </section>
      )}

      {!loading && !error && rooms.length === 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"><FolderOpen size={30} /></div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">No decision rooms yet</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">You haven't created any decision rooms. Start a new room, invite your group, and make decisions together.</p>
          <Link to="/create-room" className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"><Plus size={18} /> Create Your First Room</Link>
        </section>
      )}

      {!loading && !error && rooms.length > 0 && filteredRooms.length === 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <Search size={30} className="mx-auto mb-4 text-slate-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">No matching rooms found</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Try changing your search or status filter.</p>
        </section>
      )}

      {!loading && filteredRooms.length > 0 && (
        <section className="grid gap-5 md:grid-cols-2">
          {filteredRooms.map((room) => (
            <article key={room.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"><FolderOpen size={24} /></div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${room.status === 'completed' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400' : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400'}`}>
                  {room.status === 'completed' ? 'Completed' : 'Active'}
                </span>
              </div>

              {editingRoom === room.id ? (
                <form onSubmit={handleEditRoom} className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">Room Title</label>
                    <input value={editForm.title} onChange={(event) => setEditForm({ ...editForm, title: event.target.value })} required maxLength={100} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">Decision Question</label>
                    <textarea value={editForm.decisionQuestion} onChange={(event) => setEditForm({ ...editForm, decisionQuestion: event.target.value })} required rows={2} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">Description</label>
                    <textarea value={editForm.description} onChange={(event) => setEditForm({ ...editForm, description: event.target.value })} rows={3} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">Deadline</label>
                    <input type="date" value={editForm.deadline} onChange={(event) => setEditForm({ ...editForm, deadline: event.target.value })} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white" />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"><Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}</button>
                    <button type="button" onClick={() => setEditingRoom(null)} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"><X size={16} /> Cancel</button>
                  </div>
                </form>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{room.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{room.decisionQuestion}</p>
                  {room.description && <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{room.description}</p>}

                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-700">
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><Users size={16} /><span>{room.participantCount || 0} participants</span></div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><CalendarDays size={16} /><span>Deadline: {formatDate(room.deadline)}</span></div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">{room.status === 'completed' ? <CheckCircle2 size={16} /> : <Clock size={16} />}<span>Created: {formatDate(room.createdAt)}</span></div>
                  </div>

                  <div className="mt-5 rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">INVITATION CODE</p>
                    <p className="mt-1 font-bold tracking-wider text-indigo-700 dark:text-indigo-400">{room.invitationCode}</p>
                  </div>

                  <Link to={room.status === 'completed' ? `/rooms/${room.id}/results` : `/rooms/${room.id}`} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
                    {room.status === 'completed' ? 'View Results' : 'View Room'}
                  </Link>

                  <div className="mt-3 flex gap-3">
                    <button type="button" onClick={() => openEditForm(room)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-indigo-200 px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-400 dark:hover:bg-indigo-950/40"><Pencil size={16} /> Edit Room</button>
                    <button type="button" onClick={() => handleDeleteRoom(room.id)} disabled={deletingRoom === room.id} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50 dark:border-rose-900 dark:text-rose-400 dark:hover:bg-rose-950/40"><Trash2 size={16} /> {deletingRoom === room.id ? 'Deleting...' : 'Delete Room'}</button>
                  </div>
                </>
              )}
            </article>
          ))}
        </section>
      )}
    </div>
  )
}

export default MyRooms
