import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PlusCircle, Sparkles, LoaderCircle, RefreshCw, ImagePlus, ExternalLink } from 'lucide-react'
import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'
import { generateRoomSuggestions } from '../firebase/aiSuggestions'
import { findPlaceImage } from '../firebase/placeImages'

const emptySuggestion = () => ({
  title: '',
  country: '',
  placeType: '',
  description: '',
  whyRecommended: '',
  imageSearchTerm: '',
  imageUrl: '',
  imageSource: '',
  imageLicense: '',
  imageArtist: ''
})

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
  const [generating, setGenerating] = useState(false)
  const [replacingIndex, setReplacingIndex] = useState(null)
  const [error, setError] = useState('')
  const [aiError, setAiError] = useState('')
  const [roomTitle, setRoomTitle] = useState('')
  const [description, setDescription] = useState('')
  const [aiPrompt, setAiPrompt] = useState('')
  const [suggestions, setSuggestions] = useState([
    emptySuggestion(),
    emptySuggestion(),
    emptySuggestion()
  ])

  const handleSuggestionChange = (index, field, value) => {
    setSuggestions((current) =>
      current.map((suggestion, i) =>
        i === index ? { ...suggestion, [field]: value } : suggestion
      )
    )
  }

  const addImagesToSuggestions = async (places) => {
    return Promise.all(places.map(async (place) => {
      const image = await findPlaceImage(place.imageSearchTerm || `${place.title} ${place.country}`)
      return { ...place, ...(image || {}) }
    }))
  }

  const handleGenerateSuggestions = async () => {
    setAiError('')

    if (!roomTitle.trim() || !description.trim()) {
      setAiError('Please enter your room title and description first.')
      return
    }

    try {
      setGenerating(true)
      const fullDescription = aiPrompt.trim()
        ? `${description.trim()}\nAdditional guidance: ${aiPrompt.trim()}`
        : description.trim()

      const places = await generateRoomSuggestions(roomTitle.trim(), fullDescription)

      if (!Array.isArray(places) || places.length !== 3) {
        throw new Error('The AI did not return exactly three place recommendations.')
      }

      const preparedPlaces = places.map((place) => ({
        ...emptySuggestion(),
        ...place
      }))

      const placesWithImages = await addImagesToSuggestions(preparedPlaces)
      setSuggestions(placesWithImages)
    } catch (err) {
      console.error('Error generating place recommendations:', err)
      setAiError(err.message || 'Could not generate recommendations. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  const handleReplaceSuggestion = async (index) => {
    setAiError('')

    if (!roomTitle.trim() || !description.trim()) {
      setAiError('Please complete your room title and description first.')
      return
    }

    try {
      setReplacingIndex(index)

      const existingPlaces = suggestions
        .filter((place, i) => i !== index && place.title.trim())
        .map((place) => place.title)
        .join(', ')

      const prompt = `${description}\nAdditional guidance: Suggest three alternative places. Do not recommend these existing places: ${existingPlaces}. Make the recommendations different from the existing options.`

      const places = await generateRoomSuggestions(roomTitle.trim(), prompt)
      const replacement = places.find((place) =>
        !suggestions.some((existing, i) =>
          i !== index && existing.title.toLowerCase() === place.title.toLowerCase()
        )
      ) || places[0]

      const preparedPlace = {
        ...emptySuggestion(),
        ...replacement
      }

      const image = await findPlaceImage(preparedPlace.imageSearchTerm || `${preparedPlace.title} ${preparedPlace.country}`)

      setSuggestions((current) =>
        current.map((place, i) =>
          i === index ? { ...preparedPlace, ...(image || {}) } : place
        )
      )
    } catch (err) {
      console.error('Error replacing recommendation:', err)
      setAiError(err.message || 'Could not replace this recommendation.')
    } finally {
      setReplacingIndex(null)
    }
  }

  const handleCreateRoom = async (event) => {
    event.preventDefault()
    setError('')

    const currentUser = auth.currentUser

    if (!currentUser) {
      setError('Please log in before creating a room.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const title = roomTitle.trim()
    const roomDescription = description.trim()
    const deadline = formData.get('deadline')
    const access = formData.get('access')

    if (!title || !roomDescription || suggestions.some((place) => !place.title.trim() || !place.description.trim())) {
      setError('Please complete the room details and all three recommendations.')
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
        description: roomDescription,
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

      suggestions.forEach((place, index) => {
        const optionRef = doc(collection(db, 'rooms', roomRef.id, 'options'))

        batch.set(optionRef, {
          position: index + 1,
          title: place.title.trim(),
          country: place.country.trim(),
          placeType: place.placeType.trim(),
          description: place.description.trim(),
          whyRecommended: place.whyRecommended.trim(),
          imageUrl: place.imageUrl.trim(),
          imageSource: place.imageSource,
          imageLicense: place.imageLicense,
          imageArtist: place.imageArtist,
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

  const inputClass = 'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900'
  const labelClass = 'mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200'

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-10">
        <p className="mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">CREATE A DECISION ROOM</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Bring your group together.</h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">Discover places, compare your options and let everyone decide together.</p>
      </div>

      <form onSubmit={handleCreateRoom} className="space-y-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Room Details</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Tell everyone what your group needs to decide.</p>
          </div>

          <div className="space-y-6">
            <div>
              <label htmlFor="roomTitle" className={labelClass}>Decision Title <span className="text-rose-500">*</span></label>
              <input type="text" id="roomTitle" name="roomTitle" value={roomTitle} onChange={(event) => setRoomTitle(event.target.value)} placeholder="e.g. Where should we go for our holiday?" required maxLength={100} className={inputClass} />
            </div>
            <div>
              <label htmlFor="description" className={labelClass}>Description <span className="text-rose-500">*</span></label>
              <textarea id="description" name="description" rows="4" value={description} onChange={(event) => setDescription(event.target.value)} required maxLength={1000} placeholder="Describe what your group is looking for. Include preferences, budget, location or activities..." className={`${inputClass} resize-none`} />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-6 shadow-sm dark:border-indigo-900 dark:bg-indigo-950/20 sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-900/60">
              <Sparkles size={22} className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">AI Place Discovery</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Discover three places anywhere in the world.</p>
            </div>
          </div>

          <label htmlFor="aiPrompt" className={labelClass}>Additional preferences <span className="font-normal text-slate-400">(Optional)</span></label>
          <textarea id="aiPrompt" rows="3" value={aiPrompt} onChange={(event) => setAiPrompt(event.target.value)} placeholder="e.g. Somewhere tropical, family-friendly and affordable..." className={`${inputClass} resize-none`} />

          {aiError && <p className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{aiError}</p>}

          <button type="button" onClick={handleGenerateSuggestions} disabled={generating || replacingIndex !== null} className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
            {generating ? <LoaderCircle size={18} className="animate-spin" /> : <Sparkles size={18} />}
            {generating ? 'Finding Places...' : 'Generate Place Recommendations'}
          </button>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">AI recommendations are optional. You can also enter your own places manually below.</p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Place Recommendations</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Review, edit or replace the three places your group can vote for.</p>
          </div>

          <div className="space-y-7">
            {suggestions.map((place, index) => (
              <article key={index} className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                {place.imageUrl ? (
                  <img src={place.imageUrl} alt={place.title || 'Place recommendation'} className="h-56 w-full object-cover" />
                ) : (
                  <div className="flex h-44 flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400 dark:bg-slate-800">
                    <ImagePlus size={30}/>
                    <span className="text-sm">Place photograph will appear here</span>
                  </div>
                )}

                <div className="space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{['First', 'Second', 'Third'][index]} Recommendation</h3>
                    <button type="button" onClick={() => handleReplaceSuggestion(index)} disabled={generating || replacingIndex !== null} className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50 disabled:opacity-50 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-950">
                      {replacingIndex === index ? <LoaderCircle size={15} className="animate-spin"/> : <RefreshCw size={15}/>}
                      {replacingIndex === index ? 'Finding another place...' : 'Replace place'}
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`placeTitle${index}`} className={labelClass}>Place Name <span className="text-rose-500">*</span></label>
                      <input id={`placeTitle${index}`} value={place.title} onChange={(event) => handleSuggestionChange(index, 'title', event.target.value)} placeholder="e.g. Bali" required maxLength={150} className={inputClass}/>
                    </div>
                    <div>
                      <label htmlFor={`placeCountry${index}`} className={labelClass}>Country</label>
                      <input id={`placeCountry${index}`} value={place.country} onChange={(event) => handleSuggestionChange(index, 'country', event.target.value)} placeholder="e.g. Indonesia" className={inputClass}/>
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`placeType${index}`} className={labelClass}>Type of Place</label>
                    <input id={`placeType${index}`} value={place.placeType} onChange={(event) => handleSuggestionChange(index, 'placeType', event.target.value)} placeholder="e.g. Beach destination, hotel, restaurant..." className={inputClass}/>
                  </div>

                  <div>
                    <label htmlFor={`placeDescription${index}`} className={labelClass}>Description <span className="text-rose-500">*</span></label>
                    <textarea id={`placeDescription${index}`} rows="3" value={place.description} onChange={(event) => handleSuggestionChange(index, 'description', event.target.value)} placeholder="Describe what makes this place special..." required maxLength={1000} className={`${inputClass} resize-none`}/>
                  </div>

                  <div>
                    <label htmlFor={`placeReason${index}`} className={labelClass}>Why We Recommend It</label>
                    <textarea id={`placeReason${index}`} rows="2" value={place.whyRecommended} onChange={(event) => handleSuggestionChange(index, 'whyRecommended', event.target.value)} placeholder="Explain why this place suits the decision..." maxLength={1000} className={`${inputClass} resize-none`}/>
                  </div>

                  <div>
                    <label htmlFor={`placeImage${index}`} className={labelClass}>Image URL <span className="font-normal text-slate-400">(Optional)</span></label>
                    <input id={`placeImage${index}`} type="url" value={place.imageUrl} onChange={(event) => handleSuggestionChange(index, 'imageUrl', event.target.value)} placeholder="Paste a photograph URL if you want to change the image..." className={inputClass}/>
                  </div>

                  {place.imageSource && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Image source: <a href={place.imageSource} target="_blank" rel="noreferrer" className="text-indigo-600 underline dark:text-indigo-400">Wikimedia Commons <ExternalLink size={11} className="inline"/></a>
                      {place.imageLicense && ` · ${place.imageLicense}`}
                      {place.imageArtist && ` · ${place.imageArtist}`}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
          <h2 className="mb-5 text-base font-bold text-slate-900 dark:text-white">Voting & Room Settings</h2>

          <div className="mb-6 max-w-sm">
            <label htmlFor="deadline" className={labelClass}>Voting Deadline <span className="font-normal text-slate-400">(Optional)</span></label>
            <input type="date" id="deadline" name="deadline" min={getLocalDateString()} className={inputClass}/>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Voting remains open until the end of the selected date.</p>
          </div>

          <fieldset>
            <div className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Room Access <span className="text-rose-500">*</span></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 transition dark:border-indigo-800 dark:bg-indigo-950/40">
                <input type="radio" name="access" value="public" defaultChecked className="mt-1 h-4 w-4 accent-indigo-600"/>
                <span>
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">Public Room</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">Other users can discover and join your room.</span>
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 dark:border-slate-700 dark:hover:border-indigo-700">
                <input type="radio" name="access" value="private" className="mt-1 h-4 w-4 accent-indigo-600"/>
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
          <button type="submit" disabled={loading || generating || replacingIndex !== null} className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
            <PlusCircle size={18}/> {loading ? 'Creating Decision...' : 'Create Decision'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateRoom
