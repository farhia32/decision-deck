import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { addDoc, collection, doc, getDoc, getDocs, onSnapshot, query, runTransaction, serverTimestamp, updateDoc } from 'firebase/firestore'
import { Users, Clock3, Copy, MoreHorizontal, Vote, BarChart3, MessageCircle, Send, CheckCircle2, RefreshCw, ExternalLink, LoaderCircle } from 'lucide-react'
import { auth, db } from '../firebase/firebase'
import { generateRoomSuggestions } from '../firebase/aiSuggestions'
import { findPlaceImage } from '../firebase/placeImages'

function getLocalDateString() {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
}

function formatDate(date) {
  if (!date) return 'Not set'
  let value

  if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [year, month, day] = date.split('-').map(Number)
    value = new Date(year, month - 1, day)
  } else {
    value = date.toDate ? date.toDate() : new Date(date)
  }

  if (Number.isNaN(value.getTime())) return 'Not set'
  return value.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function hasDeadlinePassed(room) {
  if (!room?.deadline) return false

  if (room.deadlineAt) {
    const deadlineTime = room.deadlineAt.toMillis
      ? room.deadlineAt.toMillis()
      : new Date(room.deadlineAt).getTime()

    return Number.isFinite(deadlineTime) && Date.now() > deadlineTime
  }

  if (typeof room.deadline === 'string') {
    return room.deadline < getLocalDateString()
  }

  return false
}

function RoomDetails() {
  const { roomId } = useParams()
  const completionAttemptedRef = useRef(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [room, setRoom] = useState(null)
  const [participantProfiles, setParticipantProfiles] = useState({})
  const [options, setOptions] = useState([])
  const [votes, setVotes] = useState([])
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [replacingOptionId, setReplacingOptionId] = useState(null)
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    completionAttemptedRef.current = false
  }, [roomId])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)
      setAuthReady(true)
    })

    return unsubscribe
  }, [])

  useEffect(() => {
    if (!authReady) return

    if (!currentUser) {
      setError('Please log in to view this decision room.')
      setLoading(false)
      return
    }

    if (!roomId) {
      setError('Invalid decision room.')
      setLoading(false)
      return
    }

    setLoading(true)

    const unsubscribe = onSnapshot(
      doc(db, 'rooms', roomId),
      (snapshot) => {
        if (snapshot.exists()) {
          setRoom({ id: snapshot.id, ...snapshot.data() })
          setError('')
        } else {
          setRoom(null)
          setError('This decision room could not be found.')
        }
        setLoading(false)
      },
      (err) => {
        console.error('Error loading room:', err)
        setError('Could not load this room. Check your access and try again.')
        setLoading(false)
      }
    )

    return unsubscribe
  }, [authReady, currentUser, roomId])

  useEffect(() => {
    if (!room || !currentUser) return

    const memberIds = [...new Set([room.createdBy, ...(room.participants || [])].filter(Boolean))]

    const fetchProfiles = async () => {
      try {
        const profiles = {}

        await Promise.all(memberIds.map(async (userId) => {
          const profileRef = doc(db, 'publicProfiles', userId)
          const profileSnapshot = await getDoc(profileRef)

          if (profileSnapshot.exists()) {
            profiles[userId] = profileSnapshot.data()
          }
        }))

        setParticipantProfiles(profiles)
      } catch (err) {
        console.error('Error loading member profiles:', err)
      }
    }

    fetchProfiles()
  }, [room, currentUser])

  useEffect(() => {
    if (!authReady || !currentUser || !roomId) return

    const unsubscribeOptions = onSnapshot(
      collection(db, 'rooms', roomId, 'options'),
      (snapshot) => {
        const items = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
        items.sort((a, b) => (a.position || 0) - (b.position || 0))
        setOptions(items)
      },
      (err) => {
        console.error('Error loading options:', err)
        setMessage('Could not load the suggestions.')
      }
    )

    const unsubscribeVotes = onSnapshot(
      collection(db, 'rooms', roomId, 'votes'),
      (snapshot) => {
        setVotes(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
      },
      (err) => {
        console.error('Error loading votes:', err)
        setMessage('Could not load voting information.')
      }
    )

    const unsubscribeComments = onSnapshot(
      collection(db, 'rooms', roomId, 'comments'),
      (snapshot) => {
        const items = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
        items.sort((a, b) => (a.createdAt?.toMillis?.() || 0) - (b.createdAt?.toMillis?.() || 0))
        setComments(items)
      },
      (err) => {
        console.error('Error loading comments:', err)
        setMessage('Could not load the discussion.')
      }
    )

    return () => {
      unsubscribeOptions()
      unsubscribeVotes()
      unsubscribeComments()
    }
  }, [authReady, currentUser, roomId])

  const isCreator = room?.createdBy === currentUser?.uid
  const isParticipant = room?.participants?.includes(currentUser?.uid) || false
  const canParticipate = isCreator || isParticipant
  const deadlinePassed = hasDeadlinePassed(room)
  const isActive = room?.status === 'active' && !deadlinePassed
  const myVote = votes.find((item) => item.userId === currentUser?.uid)
  const hasVoted = Boolean(myVote)
  const canReplaceSuggestions = isCreator && isActive && votes.length === 0

  useEffect(() => {
    if (!room || room.status !== 'active' || !deadlinePassed || !currentUser) return
    if (completionAttemptedRef.current) return
    if (!room.deadlineAt && !isCreator) return

    completionAttemptedRef.current = true

    updateDoc(doc(db, 'rooms', roomId), {
      status: 'completed',
      completedAt: serverTimestamp()
    }).catch((err) => {
      console.error('Error completing expired room:', err)
      setMessage('The deadline has passed. Voting is closed, but the room status could not be updated. Check your Firestore rules.')
    })
  }, [room, roomId, currentUser, deadlinePassed, isCreator])

  const totalMembers = (room?.participantCount || 0) + 1
  const participationRate = totalMembers ? Math.round((votes.length / totalMembers) * 100) : 0
  const getVoteCount = (optionId) => votes.filter((item) => item.optionId === optionId).length

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(room.invitationCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch (err) {
      console.error('Error copying invitation code:', err)
      setMessage('Could not copy the invitation code.')
    }
  }

  const handleReplaceSuggestion = async (option) => {
    if (!canReplaceSuggestions || replacingOptionId || submitting) return

    try {
      setReplacingOptionId(option.id)
      setMessage('Generating a new suggestion...')

      const generated = await generateRoomSuggestions(room.title, room.description || '')
      const existingTitles = options
        .filter((item) => item.id !== option.id)
        .map((item) => item.title.trim().toLowerCase())

      const replacement = generated.find((item) => (
        item.title &&
        !existingTitles.includes(item.title.trim().toLowerCase())
      ))

      if (!replacement) {
        throw new Error('The AI could not generate a different suggestion. Please try again.')
      }

      setMessage('Finding an image for the new suggestion...')

      const image = await findPlaceImage(replacement.imageSearchTerm || replacement.title)

      const optionRef = doc(db, 'rooms', roomId, 'options', option.id)
      const roomRef = doc(db, 'rooms', roomId)
      const votesRef = collection(db, 'rooms', roomId, 'votes')

      await runTransaction(db, async (transaction) => {
        const roomSnapshot = await transaction.get(roomRef)
        const optionSnapshot = await transaction.get(optionRef)
        const votesSnapshot = await getDocs(votesRef)

        if (!roomSnapshot.exists() || !optionSnapshot.exists()) {
          throw new Error('This room or suggestion no longer exists.')
        }

        const latestRoom = roomSnapshot.data()

        if (latestRoom.createdBy !== currentUser.uid) {
          throw new Error('Only the room creator can replace suggestions.')
        }

        if (latestRoom.status !== 'active' || hasDeadlinePassed(latestRoom)) {
          throw new Error('Suggestions cannot be replaced after voting closes.')
        }

        if (!votesSnapshot.empty) {
          throw new Error('A vote has already been submitted. Suggestions can no longer be replaced.')
        }

        transaction.update(optionRef, {
          title: replacement.title,
          country: replacement.country || '',
          placeType: replacement.placeType || '',
          description: replacement.description || '',
          whyRecommended: replacement.whyRecommended || '',
          imageSearchTerm: replacement.imageSearchTerm || '',
          imageUrl: image?.imageUrl || '',
          imageSource: image?.imageSource || '',
          imageLicense: image?.imageLicense || '',
          imageArtist: image?.imageArtist || '',
          updatedAt: serverTimestamp()
        })
      })

      setMessage('Suggestion replaced successfully!')
    } catch (err) {
      console.error('Error replacing suggestion:', err)
      setMessage(err.message || 'Could not replace this suggestion. Please try again.')
    } finally {
      setReplacingOptionId(null)
    }
  }

  const handleVote = async (optionId) => {
    if (!canParticipate || hasVoted || !isActive || submitting) return

    if (!options.some((option) => option.id === optionId)) {
      setMessage('This suggestion is no longer available.')
      return
    }

    try {
      setSubmitting(true)
      setMessage('')

      const voteRef = doc(db, 'rooms', roomId, 'votes', currentUser.uid)

      await runTransaction(db, async (transaction) => {
        const existingVote = await transaction.get(voteRef)

        if (existingVote.exists()) {
          throw new Error('You have already voted.')
        }

        transaction.set(voteRef, {
          userId: currentUser.uid,
          optionId,
          userName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Participant',
          createdAt: serverTimestamp()
        })
      })

      setMessage('Your vote has been submitted!')
    } catch (err) {
      console.error('Error submitting vote:', err)
      setMessage(err.message === 'You have already voted.' ? err.message : 'Could not submit your vote. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleComment = async (event) => {
    event.preventDefault()
    setMessage('')

    if (!canParticipate || !isActive || !comment.trim()) return

    try {
      setSubmitting(true)

      await addDoc(collection(db, 'rooms', roomId, 'comments'), {
        content: comment.trim(),
        userId: currentUser.uid,
        userName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Participant',
        userPhotoURL: currentUser.photoURL || '',
        createdAt: serverTimestamp()
      })

      setComment('')
      setMessage('Comment posted successfully!')
    } catch (err) {
      console.error('Error posting comment:', err)
      setMessage('Could not post your comment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleCloseVoting = async () => {
    if (!isCreator || !isActive || submitting) return

    const confirmed = window.confirm('Are you sure you want to close voting and finalize this decision?')
    if (!confirmed) return

    try {
      setSubmitting(true)
      await updateDoc(doc(db, 'rooms', roomId), {
        status: 'completed',
        completedAt: serverTimestamp()
      })
      setMessage('Voting has been closed.')
    } catch (err) {
      console.error('Error closing voting:', err)
      setMessage('Could not close voting. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="py-20 text-center text-sm text-slate-500 dark:text-slate-400">Loading decision room...</div>
  }

  if (error || !room) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-sm text-rose-600 dark:text-rose-400">{error || 'Room not found.'}</p>
        <Link to="/dashboard" className="mt-5 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">Back to Dashboard</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isActive ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                {isActive ? 'Active' : 'Completed'}
              </span>
              <span className="text-sm text-slate-400">Decision Room</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{room.title}</h1>
            {room.description && <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{room.description}</p>}
          </div>
          <button type="button" onClick={() => window.history.back()} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
            <MoreHorizontal size={19} /> Back
          </button>
        </div>

        <div className="mt-7 grid gap-4 border-t border-slate-100 pt-6 dark:border-slate-700 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-center gap-3">
            <Users size={19} className="text-indigo-500" />
            <div>
              <p className="text-xs text-slate-400">Participants</p>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{totalMembers} members</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock3 size={19} className="text-indigo-500" />
            <div>
              <p className="text-xs text-slate-400">Voting deadline</p>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{formatDate(room.deadline)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {participantProfiles[room.createdBy]?.photoURL || room.creatorPhotoURL ? (
              <img src={participantProfiles[room.createdBy]?.photoURL || room.creatorPhotoURL} alt="Room creator" className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                {(participantProfiles[room.createdBy]?.displayName || room.creatorName || 'R').charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <p className="text-xs text-slate-400">Created by</p>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{participantProfiles[room.createdBy]?.displayName || room.creatorName || 'Room Creator'}</p>
            </div>
          </div>
        </div>
      </section>

      {deadlinePassed && room.status === 'active' && (
        <section className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/40">
          <h2 className="font-semibold text-amber-900 dark:text-amber-200">Voting deadline has passed</h2>
          <p className="mt-2 text-sm text-amber-800 dark:text-amber-300">Voting and discussion are now closed. The decision results are still available.</p>
        </section>
      )}

      <section className="mb-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 dark:border-indigo-900 dark:bg-indigo-950/40">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">INVITATION CODE</p>
              <p className="mt-2 text-2xl font-bold tracking-widest text-slate-900 dark:text-white">{room.invitationCode}</p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Share this code with people you'd like to invite.</p>
            </div>
            <button type="button" onClick={handleCopyCode} className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300 dark:hover:bg-slate-700">
              <Copy size={17} /> {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          {copied && <p className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">Invitation code copied successfully!</p>}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">PARTICIPATION</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Member activity in this room</p>
            </div>
            <div className="flex -space-x-2">
              {[room.createdBy, ...(room.participants || [])].filter(Boolean).filter((userId, index, members) => members.indexOf(userId) === index).slice(0, 5).map((userId) => {
                const member = participantProfiles[userId]
                const memberName = member?.displayName || (userId === room.createdBy ? room.creatorName : 'Participant')

                return (
                  <div key={userId} title={memberName}>
                    {member?.photoURL || (userId === room.createdBy && room.creatorPhotoURL) ? (
                      <img src={member?.photoURL || room.creatorPhotoURL} alt={memberName} className="h-9 w-9 rounded-full border-2 border-white object-cover dark:border-slate-900" />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-indigo-100 text-xs font-bold text-indigo-600 dark:border-slate-900 dark:bg-indigo-950 dark:text-indigo-300">
                        {memberName?.charAt(0).toUpperCase() || 'U'}
                      </div>
                    )}
                  </div>
                )
              })}
              {(room.participants?.length || 0) + 1 > 5 && (
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-semibold text-slate-600 dark:border-slate-900 dark:bg-slate-700 dark:text-slate-200">
                  +{(room.participants?.length || 0) + 1 - 5}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{participationRate}%</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Participation rate</p>
            </div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{votes.length} of {totalMembers} members</p>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400" style={{ width: `${Math.min(participationRate, 100)}%` }} />
          </div>
        </div>
      </section>

      {!canParticipate && (
        <section className="mb-8 rounded-xl border border-indigo-100 bg-indigo-50 p-5 dark:border-indigo-900 dark:bg-indigo-950/40">
          <h2 className="font-semibold text-indigo-900 dark:text-indigo-200">Join this room to participate</h2>
          <p className="mt-2 text-sm text-indigo-700 dark:text-indigo-300">You can view this room, but you must join before voting or commenting.</p>
          {!deadlinePassed && isActive && <Link to="/join-room" className="mt-4 inline-flex rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">Join a Room</Link>}
        </section>
      )}

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">The Three Suggestions</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Explore each suggestion before making your decision.</p>
          {isCreator && isActive && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              You can replace suggestions until the first vote is submitted.
            </p>
          )}
        </div>

        {options.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-600">
            <p className="font-semibold text-slate-700 dark:text-slate-200">No suggestions found</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">This room does not have its three suggestions yet.</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {options.map((option, index) => (
              <article key={option.id} className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800/50">
                {option.imageUrl ? (
                  <img src={option.imageUrl} alt={option.title} className="h-48 w-full object-cover" />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-slate-100 text-slate-400 dark:bg-slate-800">
                    <ImagePlus size={35} />
                  </div>
                )}
                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">Suggestion {index + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{option.title}</h3>
                  {(option.placeType || option.country) && (
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {[option.placeType, option.country].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{option.description || 'No description provided.'}</p>
                  {option.whyRecommended && (
                    <div className="mt-4 rounded-lg bg-indigo-50 p-3 dark:bg-indigo-950/50">
                      <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">Why we recommend it</p>
                      <p className="mt-1 text-xs leading-5 text-indigo-800 dark:text-indigo-200">{option.whyRecommended}</p>
                    </div>
                  )}
                  <p className="mt-4 text-xs text-slate-400">Suggested by {option.creatorName || room.creatorName || 'Room Creator'}</p>
                  {option.imageSource && (
                    <a href={option.imageSource} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">
                      Image: {option.imageLicense || 'Wikimedia Commons'} <ExternalLink size={12} />
                    </a>
                  )}
                  {option.imageArtist && <p className="mt-1 text-xs text-slate-400">Author: {option.imageArtist}</p>}
                  {canReplaceSuggestions && (
                    <button
                      type="button"
                      onClick={() => handleReplaceSuggestion(option)}
                      disabled={Boolean(replacingOptionId) || submitting}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-indigo-200 px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-950"
                    >
                      {replacingOptionId === option.id ? <LoaderCircle size={16} className="animate-spin" /> : <RefreshCw size={16} />}
                      {replacingOptionId === option.id ? 'Generating...' : 'Replace Suggestion'}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {isCreator && hasVoted && (
          <p className="mt-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
            Suggestions can no longer be replaced because voting has started.
          </p>
        )}
      </section>

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-2">
          <Vote size={21} className="text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Cast Your Vote</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Which suggestion do you think is best?</p>
          </div>
        </div>

        {!isActive ? (
          <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Voting is closed. You can view the final decision on the Results page.</p>
        ) : !canParticipate ? (
          <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Join this room before you can vote.</p>
        ) : options.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Voting will be available when the suggestions have been added.</p>
        ) : hasVoted ? (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
            <CheckCircle2 className="shrink-0 text-emerald-600 dark:text-emerald-400" size={21} />
            <div>
              <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Your vote has been submitted.</p>
              <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-400">You voted for {options.find((option) => option.id === myVote.optionId)?.title || 'your selected suggestion'}.</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {options.map((option, index) => (
              <div key={option.id} className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-5 dark:border-indigo-900 dark:bg-indigo-950/30">
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">Option {index + 1}</p>
                <h3 className="mt-2 font-bold text-slate-900 dark:text-white">{option.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{option.description || 'No description provided.'}</p>
                <button type="button" onClick={() => handleVote(option.id)} disabled={submitting || Boolean(replacingOptionId)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
                  <Vote size={17} /> {submitting ? 'Submitting...' : 'Vote for this suggestion'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {options.length > 0 && (
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-6 flex items-center gap-2">
            <BarChart3 size={21} className="text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Voting Summary</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">See how the group is voting. This summary updates live.</p>
            </div>
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-5 dark:bg-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Votes</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{votes.length}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-5 dark:bg-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">Suggestions</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{options.length}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-5 dark:bg-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">Participation</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{participationRate}%</p>
            </div>
          </div>

          <div className="space-y-5">
            {options.map((option) => {
              const optionVotes = getVoteCount(option.id)
              const percentage = votes.length ? Math.round((optionVotes / votes.length) * 100) : 0

              return (
                <div key={option.id}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{option.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{optionVotes} votes · {percentage}%</p>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className="h-full rounded-full bg-indigo-600 transition-all dark:bg-indigo-400" style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              )
            })}
          </div>

          {!votes.length && <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">No votes have been submitted yet. The summary will update when participants vote.</p>}
        </section>
      )}

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <MessageCircle size={21} className="text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Discussion & Opinions</h2>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Read what others think and share your own opinions about the suggestions.</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Previous Comments ({comments.length})</h3>

          {comments.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 py-8 text-center dark:border-slate-600">
              <MessageCircle size={23} className="mx-auto mb-3 text-slate-400" />
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">No discussion yet</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Be the first to share your thoughts!</p>
            </div>
          ) : comments.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center gap-3">
                {participantProfiles[item.userId]?.photoURL || item.userPhotoURL ? (
                  <img src={participantProfiles[item.userId]?.photoURL || item.userPhotoURL} alt={item.userName} className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                    {(item.userName || 'P').charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.userName || 'Participant'}</p>
                  <p className="text-xs text-slate-400">{formatDate(item.createdAt)}</p>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">{item.content}</p>
            </div>
          ))}
        </div>

        {canParticipate && isActive && (
          <form onSubmit={handleComment} className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-700">
            <label htmlFor="comment" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Add your opinion</label>
            <textarea id="comment" value={comment} onChange={(event) => setComment(event.target.value)} rows="3" placeholder="What do you think about these suggestions?" className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
            <div className="mt-3 flex justify-end">
              <button type="submit" disabled={submitting || !comment.trim()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60">
                <Send size={16} /> {submitting ? 'Posting...' : 'Post Comment'}
              </button>
            </div>
          </form>
        )}

        {!canParticipate && <p className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">Join this room to add your own comment.</p>}
        {!isActive && <p className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">This room is closed. You can still read the discussion.</p>}
      </section>

      {room.status === 'completed' && (
        <Link to={`/rooms/${roomId}/results`} className="mb-6 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
          <BarChart3 size={18} /> View Results
        </Link>
      )}

      {message && <p className="mb-5 rounded-lg bg-indigo-50 p-4 text-sm text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">{message}</p>}

      <Link to="/my-rooms" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">← Back to My Rooms</Link>
    </div>
  )
}

export default RoomDetails
