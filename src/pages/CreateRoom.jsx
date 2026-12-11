import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PlusCircle, Sparkles } from 'lucide-react'
import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

function generateInvitationCode() {
  const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = 'DD-'

  for (let i = 0; i < 8; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length))
  }

  return code
}

function getLocalDateString() {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
}

function CreateRoom() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCreateRoom = async (event) => {
    event.preventDefault()
    setError('')

    const currentUser = auth.currentUser

    if (!currentUser) {
      setError('Please log in before creating a room.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const title = formData.get('roomTitle').trim()
    const description = formData.get('description').trim()
    const deadline = formData.get('deadline')
    const access = formData.get('access')

    const suggestions = [
      { title: formData.get('suggestionOneTitle').trim(), description: formData.get('suggestionOneDescription').trim() },
      { title: formData.get('suggestionTwoTitle').trim(), description: formData.get('suggestionTwoDescription').trim() },
      { title: formData.get('suggestionThreeTitle').trim(), description: formData.get('suggestionThreeDescription').trim() }
    ]

    if (!title || !description || suggestions.some((suggestion) => !suggestion.title || !suggestion.description)) {
      setError('Please complete the room details and all three suggestions.')
      return
    }

    if (deadline && deadline < getLocalDateString()) {
      setError('Please choose today or a future voting deadline.')
      return
    }

    const deadlineAt = deadline ? (() => {
      const [year, month, day] = deadline.split('-').map(Number)
      return new Date(year, month - 1, day, 23, 59, 59, 999)
    })() : null

    try {
      setLoading(true)
      const batch = writeBatch(db)
      const roomRef = doc(collection(db, 'rooms'))
      const invitationCode = generateInvitationCode()

      batch.set(roomRef, {
        title,
        decisionQuestion: title,
        description,
        createdBy: currentUser.uid,
        creatorName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Room Creator',
        creatorPhotoURL: currentUser.photoURL || '',
        invitationCode,
        participants: [],
        participantCount: 0,
        access,
        allowSuggestions: false,
        options: [],
        status: 'active',
        deadline: deadline || null,
        deadlineAt,
        createdAt: serverTimestamp(),
        completedAt: null
      })

      suggestions.forEach((suggestion, index) => {
        const optionRef = doc(collection(db, 'rooms', roomRef.id, 'options'))

        batch.set(optionRef, {
          position: index + 1,
          title: suggestion.title,
          description: suggestion.description,
          createdBy: currentUser.uid,
          creatorName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Room Creator',
          createdAt: serverTimestamp()
        })
      })

      await batch.commit()
      navigate('/dashboard')
    } catch (err) {
      console.error('Error creating room:', err)
      setError('Could not create your room. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-10">
        <p className="mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">CREATE A DECISION ROOM</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Bring your group together.</h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">Create a decision, provide three suggestions and let everyone decide together.</p>
      </div>

      <form onSubmit={handleCreateRoom} className="space-y-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20 sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Room Details</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Give your decision room a title and description.</p>
          </div>

          <div className="space-y-6">
            <div>
              <label htmlFor="roomTitle" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Room Title <span className="text-rose-500">*</span></label>
              <input type="text" id="roomTitle" name="roomTitle" placeholder="e.g. Weekend Getaway" required maxLength={100} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Room Description <span className="text-rose-500">*</span></label>
              <textarea id="description" name="description" rows="4" required maxLength={1000} placeholder="Describe what your group needs to decide..." className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20 sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Decision Suggestions</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Provide three options that participants can read and vote for.</p>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
              <h3 className="mb-5 text-base font-bold text-slate-900 dark:text-white">First Suggestion</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="suggestionOneTitle" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Suggestion Title <span className="text-rose-500">*</span></label>
                  <input type="text" id="suggestionOneTitle" name="suggestionOneTitle" placeholder="e.g. Naivasha" required maxLength={100} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
                </div>
                <div>
                  <label htmlFor="suggestionOneDescription" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Description <span className="text-rose-500">*</span></label>
                  <textarea id="suggestionOneDescription" name="suggestionOneDescription" rows="3" required maxLength={1000} placeholder="Describe this suggestion..." className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
              <h3 className="mb-5 text-base font-bold text-slate-900 dark:text-white">Second Suggestion</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="suggestionTwoTitle" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Suggestion Title <span className="text-rose-500">*</span></label>
                  <input type="text" id="suggestionTwoTitle" name="suggestionTwoTitle" placeholder="e.g. Ngong Hills" required maxLength={100} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
                </div>
                <div>
                  <label htmlFor="suggestionTwoDescription" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Description <span className="text-rose-500">*</span></label>
                  <textarea id="suggestionTwoDescription" name="suggestionTwoDescription" rows="3" required maxLength={1000} placeholder="Describe this suggestion..." className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
              <h3 className="mb-5 text-base font-bold text-slate-900 dark:text-white">Third Suggestion</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="suggestionThreeTitle" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Suggestion Title <span className="text-rose-500">*</span></label>
                  <input type="text" id="suggestionThreeTitle" name="suggestionThreeTitle" placeholder="e.g. Karura Forest" required maxLength={100} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
                </div>
                <div>
                  <label htmlFor="suggestionThreeDescription" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Description <span className="text-rose-500">*</span></label>
                  <textarea id="suggestionThreeDescription" name="suggestionThreeDescription" rows="3" required maxLength={1000} placeholder="Describe this suggestion..." className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/50">
            <Sparkles size={20} className="shrink-0 text-indigo-600 dark:text-indigo-400" />
            <div>
              <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-200">AI Suggestion Assistant</p>
              <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-300">Coming soon! AI will help generate suggestions and descriptions for your decision room.</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20 sm:p-8">
          <h2 className="mb-5 text-base font-bold text-slate-900 dark:text-white">Voting & Room Settings</h2>

          <div className="mb-6 max-w-sm">
            <label htmlFor="deadline" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Voting Deadline <span className="font-normal text-slate-400">(Optional)</span></label>
            <input type="date" id="deadline" name="deadline" min={getLocalDateString()} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:border-indigo-400 dark:focus:ring-indigo-900" />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Voting remains open until the end of the selected date.</p>
          </div>

          <fieldset>
            <div className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Room Access <span className="text-rose-500">*</span></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 transition dark:border-indigo-800 dark:bg-indigo-950/40">
                <input type="radio" name="access" value="public" defaultChecked className="mt-1 h-4 w-4 accent-indigo-600" />
                <span>
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">Public Room</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">Other users can discover and join your room.</span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 dark:border-slate-700 dark:hover:border-indigo-700">
                <input type="radio" name="access" value="private" className="mt-1 h-4 w-4 accent-indigo-600" />
                <span>
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">Private Room</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">Keep your room restricted to invited participants.</span>
                </span>
              </label>
            </div>
          </fieldset>
        </section>

        {error && <p className="rounded-lg bg-rose-50 p-4 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 dark:border-slate-700 sm:flex-row sm:justify-end">
          <Link to="/dashboard" className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">Cancel</Link>
          <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
            <PlusCircle size={18} /> {loading ? 'Creating Decision...' : 'Create Decision'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateRoom
