import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserRound, Camera, Pencil, FolderOpen, Users, CheckCircle2, LockKeyhole, Mail, ChevronRight, LogOut, Save } from 'lucide-react'
import { onAuthStateChanged, signOut, updateProfile, updatePassword, updateEmail, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth'
import { doc, getDoc, setDoc, collection, getDocs, query, where } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

const CLOUDINARY_CLOUD_NAME = 'em7vym32'
const CLOUDINARY_UPLOAD_PRESET = 'decisiondeck_profiles'

function Profile() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({ created: 0, joined: 0, completed: 0 })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [activeForm, setActiveForm] = useState('')
  const [name, setName] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [newEmail, setNewEmail] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null)
        setLoading(false)
        navigate('/login', { replace: true })
        return
      }

      try {
        const userRef = doc(db, 'users', currentUser.uid)
        const userSnapshot = await getDoc(userRef)
        const profileData = userSnapshot.exists() ? userSnapshot.data() : {}

        const profile = {
          displayName: profileData.displayName || currentUser.displayName || '',
          email: currentUser.email || '',
          photoURL: profileData.photoURL || currentUser.photoURL || '',
          creationTime: currentUser.metadata.creationTime
        }

        setUser(profile)
        setName(profile.displayName)
        setNewEmail(profile.email)

        await setDoc(doc(db, 'publicProfiles', currentUser.uid), {
          displayName: profile.displayName,
          photoURL: profile.photoURL
        }, { merge: true })

        const createdQuery = query(collection(db, 'rooms'), where('createdBy', '==', currentUser.uid))
        const joinedQuery = query(collection(db, 'rooms'), where('participants', 'array-contains', currentUser.uid))

        const [createdSnapshot, joinedSnapshot] = await Promise.all([
          getDocs(createdQuery),
          getDocs(joinedQuery)
        ])

        const createdRooms = createdSnapshot.docs.map((item) => ({
          id: item.id,
          ...item.data()
        }))

        const joinedRooms = joinedSnapshot.docs.map((item) => ({
          id: item.id,
          ...item.data()
        }))

        const allRooms = [...createdRooms, ...joinedRooms]
        const uniqueRooms = [...new Map(allRooms.map((room) => [room.id, room])).values()]

        setStats({
          created: createdRooms.length,
          joined: joinedRooms.filter((room) => room.createdBy !== currentUser.uid).length,
          completed: uniqueRooms.filter((room) => room.status === 'completed').length
        })
      } catch (err) {
        console.error('Error loading profile:', err)
        setError('Unable to load all your profile information.')
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [navigate])

  const saveProfile = async (event) => {
    event.preventDefault()
    if (!auth.currentUser) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const trimmedName = name.trim()
      if (!trimmedName) {
        setError('Please enter your name.')
        return
      }

      await updateProfile(auth.currentUser, { displayName: trimmedName })

      await Promise.all([
        setDoc(doc(db, 'users', auth.currentUser.uid), {
          displayName: trimmedName,
          email: auth.currentUser.email
        }, { merge: true }),
        setDoc(doc(db, 'publicProfiles', auth.currentUser.uid), {
          displayName: trimmedName,
          photoURL: user?.photoURL || ''
        }, { merge: true })
      ])

      setUser((previous) => ({ ...previous, displayName: trimmedName }))
      setMessage('Your profile has been updated successfully.')
      setActiveForm('')
    } catch (err) {
      console.error('Profile update error:', err)
      setError('Could not update your profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const uploadPhoto = async (event) => {
    const file = event.target.files?.[0]
    if (!file || !auth.currentUser) return

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Your image must be smaller than 5 MB.')
      event.target.value = ''
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error?.message || 'Cloudinary upload failed.')
      }

      const photoURL = result.secure_url
      const currentName = user?.displayName || auth.currentUser.displayName || ''

      await updateProfile(auth.currentUser, { photoURL })

      await Promise.all([
        setDoc(doc(db, 'users', auth.currentUser.uid), {
          photoURL
        }, { merge: true }),
        setDoc(doc(db, 'publicProfiles', auth.currentUser.uid), {
          displayName: currentName,
          photoURL
        }, { merge: true })
      ])

      setUser((previous) => ({ ...previous, photoURL }))
      setMessage('Your profile picture has been updated.')
    } catch (err) {
      console.error('Photo upload error:', err)
      setError(err.message || 'Could not upload your picture. Please try again.')
    } finally {
      setSaving(false)
      event.target.value = ''
    }
  }

  const updateAccountPassword = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword)

      await reauthenticateWithCredential(auth.currentUser, credential)
      await updatePassword(auth.currentUser, newPassword)

      setCurrentPassword('')
      setNewPassword('')
      setActiveForm('')
      setMessage('Your password has been updated.')
    } catch (err) {
      console.error('Password update error:', err)
      setError(err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential'
        ? 'Your current password is incorrect.'
        : err.message)
    } finally {
      setSaving(false)
    }
  }

  const updateAccountEmail = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword)

      await reauthenticateWithCredential(auth.currentUser, credential)
      await updateEmail(auth.currentUser, newEmail.trim())

      await setDoc(doc(db, 'users', auth.currentUser.uid), {
        email: newEmail.trim()
      }, { merge: true })

      setUser((previous) => ({ ...previous, email: newEmail.trim() }))
      setCurrentPassword('')
      setActiveForm('')
      setMessage('Your email address has been updated.')
    } catch (err) {
      console.error('Email update error:', err)
      setError(err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential'
        ? 'Your current password is incorrect.'
        : err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      navigate('/login', { replace: true })
    } catch (err) {
      console.error('Sign out error:', err)
      setError('Unable to sign out. Please try again.')
    }
  }

  const inputClass = "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900"

  if (loading) {
    return <div className="py-20 text-center text-slate-500 dark:text-slate-400">Loading your profile...</div>
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">YOUR ACCOUNT</p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Profile</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Manage your personal information and account settings.</p>
      </div>

      {message && <p className="mb-5 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">{message}</p>}
      {error && <p className="mb-5 rounded-lg bg-rose-50 p-4 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-400">{error}</p>}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              {user?.photoURL
                ? <img src={user.photoURL} alt="Profile" className="h-full w-full object-cover" />
                : <UserRound size={42} />}

              <button type="button" onClick={() => fileInputRef.current?.click()} disabled={saving} aria-label="Upload profile picture" className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-white disabled:opacity-50 dark:border-slate-900">
                <Camera size={15} />
              </button>

              <input ref={fileInputRef} type="file" accept="image/*" onChange={uploadPhoto} className="hidden" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user?.displayName || 'Add your name'}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
              <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                Member since {user?.creationTime ? new Date(user.creationTime).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'Unavailable'}
              </p>
              <button type="button" onClick={() => fileInputRef.current?.click()} disabled={saving} className="mt-2 text-xs font-semibold text-indigo-600 hover:text-indigo-700 disabled:opacity-50 dark:text-indigo-400 dark:hover:text-indigo-300">
                {saving ? 'Uploading...' : 'Change profile picture'}
              </button>
            </div>
          </div>

          <button type="button" onClick={() => { setActiveForm(activeForm === 'profile' ? '' : 'profile'); setError(''); setMessage('') }} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">
            <Pencil size={16} /> Edit Profile
          </button>
        </div>

        {activeForm === 'profile' && (
          <form onSubmit={saveProfile} className="mt-7 space-y-4 border-t border-slate-100 pt-6 dark:border-slate-700">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
            <input value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} className={inputClass} />
            <div className="flex gap-3">
              <button disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50">
                <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button type="button" onClick={() => setActiveForm('')} className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</button>
            </div>
          </form>
        )}
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Rooms Created', value: stats.created, icon: FolderOpen, color: 'text-indigo-600 dark:text-indigo-400' },
          { label: 'Rooms Joined', value: stats.joined, icon: Users, color: 'text-blue-600 dark:text-blue-400' },
          { label: 'Decisions Completed', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-600 dark:text-emerald-400' }
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
              <item.icon size={22} className={item.color} />
            </div>
            <h3 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">{item.value}</h3>
          </div>
        ))}
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Account Information</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your current account details.</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</p>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{user?.displayName || 'Not provided'}</div>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</p>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{user?.email}</div>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Account Security</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Keep your account details up to date.</p>

        <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-700">
          <button type="button" onClick={() => { setActiveForm(activeForm === 'password' ? '' : 'password'); setError(''); setMessage('') }} className="flex w-full items-center justify-between py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <div className="flex items-center gap-4">
              <LockKeyhole size={21} className="text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Change Password</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Update your account password.</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-slate-400 dark:text-slate-500" />
          </button>

          {activeForm === 'password' && (
            <form onSubmit={updateAccountPassword} className="space-y-4 py-5">
              <input type="password" placeholder="Current password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required className={inputClass} />
              <input type="password" placeholder="New password (at least 6 characters)" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required minLength={6} className={inputClass} />
              <button disabled={saving} className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50">{saving ? 'Updating...' : 'Update Password'}</button>
            </form>
          )}

          <button type="button" onClick={() => { setActiveForm(activeForm === 'email' ? '' : 'email'); setError(''); setMessage('') }} className="flex w-full items-center justify-between py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <div className="flex items-center gap-4">
              <Mail size={21} className="text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Update Email Address</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Change the email linked to your account.</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-slate-400 dark:text-slate-500" />
          </button>

          {activeForm === 'email' && (
            <form onSubmit={updateAccountEmail} className="space-y-4 py-5">
              <input type="email" placeholder="New email address" value={newEmail} onChange={(event) => setNewEmail(event.target.value)} required className={inputClass} />
              <input type="password" placeholder="Current password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required className={inputClass} />
              <button disabled={saving} className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50">{saving ? 'Updating...' : 'Update Email'}</button>
            </form>
          )}
        </div>
      </section>

      <section className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-rose-100 bg-white p-6 dark:border-rose-900/50 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">Sign Out</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Sign out of your DecisionDeck account on this device.</p>
        </div>
        <button type="button" onClick={handleSignOut} className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 px-5 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400 dark:hover:bg-rose-950/40">
          <LogOut size={17} /> Sign Out
        </button>
      </section>
    </div>
  )
}

export default Profile
