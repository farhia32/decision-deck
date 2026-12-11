
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { onSnapshot, collection, doc } from 'firebase/firestore'
import { Trophy, Users, CalendarDays, Share2, CheckCircle2, UserRound, Eye, LayoutDashboard, BarChart3 } from 'lucide-react'
import { db } from '../firebase/firebase'

function RoomResults() {
  const { roomId } = useParams()
  const [room, setRoom] = useState(null)
  const [options, setOptions] = useState([])
  const [votes, setVotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!roomId) {
      setError('Room ID is missing.')
      setLoading(false)
      return
    }

    const unsubscribeRoom = onSnapshot(
      doc(db, 'rooms', roomId),
      (snapshot) => {
        if (snapshot.exists()) {
          setRoom({ id: snapshot.id, ...snapshot.data() })
          setError('')
        } else {
          setRoom(null)
          setError('This room could not be found.')
        }
        setLoading(false)
      },
      (error) => {
        console.error('Error loading room:', error)
        setError('Unable to load this room. Please check your permissions.')
        setLoading(false)
      }
    )

    const unsubscribeOptions = onSnapshot(
      collection(db, 'rooms', roomId, 'options'),
      (snapshot) => {
        setOptions(snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        })))
      },
      (error) => {
        console.error('Error loading options:', error)
        setError('Unable to load the room options.')
      }
    )

    const unsubscribeVotes = onSnapshot(
      collection(db, 'rooms', roomId, 'votes'),
      (snapshot) => {
        setVotes(snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        })))
      },
      (error) => {
        console.error('Error loading votes:', error)
        setError('Unable to load the votes.')
      }
    )

    return () => {
      unsubscribeRoom()
      unsubscribeOptions()
      unsubscribeVotes()
    }
  }, [roomId])

  const voteCounts = options.map((option) => ({
    ...option,
    voteCount: votes.filter((vote) => vote.optionId === option.id).length
  }))

  const totalVotes = votes.length
  const totalParticipants = (room?.participantCount || 0) + 1
  const participationRate = totalParticipants > 0
    ? Math.round((totalVotes / totalParticipants) * 100)
    : 0

  const highestVotes = Math.max(0, ...voteCounts.map((option) => option.voteCount))
  const winners = voteCounts.filter((option) => option.voteCount === highestVotes && highestVotes > 0)
  const winner = winners.length === 1 ? winners[0] : null
  const isFinalized = room?.status === 'completed'

  const formatDate = (date) => {
    if (!date) return 'Not available'

    const value = date.toDate ? date.toDate() : new Date(date)

    if (Number.isNaN(value.getTime())) return 'Not available'

    return value.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch (error) {
      console.error('Error copying results link:', error)
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-6xl px-6 py-20 text-center text-slate-500 dark:text-slate-400">Loading decision results...</div>
  }

  if (error || !room) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <p className="font-semibold text-red-600 dark:text-red-400">{error || 'Room not found.'}</p>
        <Link to="/my-rooms" className="mt-5 inline-block text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">Back to My Rooms</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400">
          <Trophy size={32} />
        </div>

        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${isFinalized ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'}`}>
          <CheckCircle2 size={14} /> {isFinalized ? 'Decision Finalized' : 'Voting Still Open'}
        </span>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{room.title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{room.decisionQuestion}</p>

        <div className="mx-auto mt-7 max-w-2xl rounded-xl border border-indigo-100 bg-indigo-50/60 p-6 dark:border-indigo-900 dark:bg-indigo-950/40">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{winner ? 'Winning Option' : 'Current Leading Option'}</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{winner?.title || (winners.length > 1 ? 'It’s a tie!' : 'No votes yet')}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{winner?.description || (winners.length > 1 ? 'More than one option has the highest number of votes.' : 'Results will appear here once participants vote.')}</p>
          <p className="mt-5 text-4xl font-bold text-indigo-600 dark:text-indigo-400">{totalVotes > 0 && winner ? `${Math.round((winner.voteCount / totalVotes) * 100)}%` : '—'}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Of all votes received</p>
        </div>
      </section>

      <section className="mb-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-6 flex items-center gap-2">
            <BarChart3 size={21} className="text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Vote Breakdown</h2>
          </div>

          <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">See how participants voted across all available options.</p>

          <div className="space-y-6">
            {voteCounts.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">No options have been added to this room yet.</p>
            ) : (
              voteCounts.map((option) => {
                const percentage = totalVotes > 0 ? Math.round((option.voteCount / totalVotes) * 100) : 0

                return (
                  <div key={option.id}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{option.title}</span>
                        {option.voteCount === highestVotes && highestVotes > 0 && (
                          <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Leading</span>
                        )}
                      </div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{percentage}%</span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                      <div className="h-full rounded-full bg-indigo-600 transition-all dark:bg-indigo-400" style={{ width: `${percentage}%` }} />
                    </div>

                    <p className="mt-2 text-xs text-slate-400">{option.voteCount} {option.voteCount === 1 ? 'vote' : 'votes'}</p>
                  </div>
                )
              })
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-6 flex items-center gap-2">
            <Users size={21} className="text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Participation</h2>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Participants</p>
              <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{totalParticipants}</p>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-400">Votes Submitted</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{totalVotes}</p>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-400">Participation Rate</p>
              <p className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400">{participationRate}%</p>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
              <div className="h-full rounded-full bg-indigo-600 transition-all dark:bg-indigo-400" style={{ width: `${Math.min(participationRate, 100)}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">Decision Details</h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"><UserRound size={20} /></div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Created by</p>
                <p className="font-semibold text-slate-900 dark:text-white">{room.creatorName || 'Room Creator'}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"><CalendarDays size={20} /></div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Room created</p>
                <p className="font-semibold text-slate-900 dark:text-white">{formatDate(room.createdAt)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"><CheckCircle2 size={20} /></div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Decision finalized</p>
                <p className="font-semibold text-slate-900 dark:text-white">{room.completedAt ? formatDate(room.completedAt) : 'Not finalized yet'}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"><Users size={20} /></div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Total participants</p>
                <p className="font-semibold text-slate-900 dark:text-white">{totalParticipants} members</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h2 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">What's Next?</h2>
          <p className="mb-6 text-sm leading-6 text-slate-500 dark:text-slate-400">Your group has reached a decision. You can revisit the room or share the outcome with others.</p>

          <div className="space-y-3">
            <Link to={`/rooms/${room.id}`} className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
              <Eye size={18} /> View Decision Room
            </Link>

            <button type="button" onClick={handleCopyLink} className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
              <Share2 size={18} /> {copied ? 'Link Copied!' : 'Copy Results Link'}
            </button>

            {copied && <p className="text-center text-sm font-medium text-emerald-600 dark:text-emerald-400">Results link copied successfully!</p>}

            <Link to="/dashboard" className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
              <LayoutDashboard size={18} /> Return to Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RoomResults
