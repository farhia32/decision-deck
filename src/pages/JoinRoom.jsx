
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { collection, getDocs, query, where, doc, runTransaction } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

function JoinRoom() {
  const navigate = useNavigate()
  const [invitationCode, setInvitationCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleJoinRoom = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    const currentUser = auth.currentUser

    if (!currentUser) {
      setError('Please log in before joining a decision room.')
      return
    }

    const code = invitationCode.trim().toUpperCase()

    if (!code) {
      setError('Please enter an invitation code.')
      return
    }

    setLoading(true)

    try {
      const roomsQuery = query(
        collection(db, 'rooms'),
        where('invitationCode', '==', code),
        where('access', '==', 'public')
      )

      const roomSnapshot = await getDocs(roomsQuery)

      if (roomSnapshot.empty) {
        setError('No public room was found with that invitation code. Check the code and try again.')
        setLoading(false)
        return
      }

      const roomDocument = roomSnapshot.docs[0]
      const roomRef = doc(db, 'rooms', roomDocument.id)

      await runTransaction(db, async (transaction) => {
        const room = await transaction.get(roomRef)

        if (!room.exists()) {
          throw new Error('This decision room no longer exists.')
        }

        const roomData = room.data()
        const participants = roomData.participants || []

        if (roomData.status !== 'active') {
          throw new Error('This decision room is no longer active.')
        }

        if (participants.includes(currentUser.uid)) {
          throw new Error('You have already joined this decision room.')
        }

        transaction.update(roomRef, {
          participants: [...participants, currentUser.uid],
          participantCount: (roomData.participantCount || 0) + 1
        })
      })

      setSuccess('You have successfully joined the decision room!')
      setTimeout(() => navigate('/joined-rooms'), 1200)
    } catch (err) {
      console.error('Error joining room:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-10">
        <p className="mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">JOIN A DECISION ROOM</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Your voice belongs at the table.</h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">Enter the invitation code shared with you to join a group decision, share your ideas and cast your vote.</p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Enter your invitation code</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Have a code from a friend or colleague? Enter it below to access their decision room.</p>
        </div>

        <form onSubmit={handleJoinRoom} className="space-y-6">
          <div>
            <label htmlFor="invitationCode" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Invitation Code</label>
            <input
              type="text"
              id="invitationCode"
              name="invitationCode"
              value={invitationCode}
              onChange={(event) => setInvitationCode(event.target.value)}
              placeholder="e.g. DD-AB12CD"
              required
              disabled={loading}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900"
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Enter the invitation code exactly as it was shared with you.</p>
          </div>

          {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400">{error}</p>}
          {success && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-400">{success}</p>}

          <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {loading ? 'Joining...' : 'Join Decision Room'}
          </button>
        </form>
      </section>

      <section className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 dark:border-indigo-900 dark:bg-indigo-950/30">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">Don't have an invitation code?</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">Ask the person who created the decision room to share their invitation code with you.</p>
          </div>
          <Link to="/dashboard" className="inline-flex shrink-0 items-center justify-center rounded-lg border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-400 dark:hover:bg-slate-800">Back to Dashboard</Link>
        </div>
      </section>
    </div>
  )
}

export default JoinRoom
