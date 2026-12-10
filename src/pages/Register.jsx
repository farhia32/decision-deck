import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { createUserWithEmailAndPassword, updateProfile, signOut } from 'firebase/auth'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'
import AuthLayout from '../layouts/AuthLayout'

function Register() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleRegister = async (event) => {
        event.preventDefault()
        setError('')

        const trimmedName = fullName.trim()
        const trimmedEmail = email.trim()

        if (!trimmedName) {
            setError('Please enter your full name.')
            return
        }

        if (password !== confirmPassword) {
            setError('Your passwords do not match.')
            return
        }

        if (password.length < 6) {
            setError('Your password must contain at least 6 characters.')
            return
        }

        try {
            setLoading(true)

            const userCredential = await createUserWithEmailAndPassword(auth, trimmedEmail, password)
            const currentUser = userCredential.user

            await updateProfile(currentUser, { displayName: trimmedName })

            await setDoc(doc(db, 'users', currentUser.uid), {
                uid: currentUser.uid,
                displayName: trimmedName,
                email: trimmedEmail,
                photoURL: '',
                createdAt: serverTimestamp()
            })

            await signOut(auth)

            navigate('/login', {
                state: { message: 'Account created successfully! Please sign in.' },
                replace: true
            })
        } catch (error) {
            console.error('Registration error:', error)

            if (error.code === 'auth/email-already-in-use') {
                setError('This email is already registered.')
            } else if (error.code === 'auth/invalid-email') {
                setError('Please enter a valid email address.')
            } else if (error.code === 'auth/weak-password') {
                setError('Please choose a stronger password.')
            } else if (error.code === 'permission-denied') {
                setError('Your account was created, but your profile could not be saved. Please check your Firestore permissions.')
            } else {
                setError(error.message || 'Unable to create your account. Please try again.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout>
            <div className="mb-5">
                <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">GET STARTED</span>
                <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">Create your account</h2>
                <p className="text-sm leading-6 text-slate-600">Join DecisionDeck and start making better decisions together.</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-3">
                <div>
                    <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-slate-700">Full Name</label>
                    <input type="text" id="fullName" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Enter your full name" autoComplete="name" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                </div>

                <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email Address</label>
                    <input type="email" id="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email address" autoComplete="email" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                </div>

                <div>
                    <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                    <div className="relative">
                        <input type={showPassword ? 'text' : 'password'} id="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Create a password" autoComplete="new-password" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                <div>
                    <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-slate-700">Confirm Password</label>
                    <div className="relative">
                        <input type={showConfirmPassword ? 'text' : 'password'} id="confirmPassword" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm your password" autoComplete="new-password" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600" aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}>
                            {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <input type="checkbox" id="terms" required className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                    <label htmlFor="terms" className="text-sm leading-6 text-slate-600">
                        I agree to the <span className="font-semibold text-indigo-600">Terms and Conditions</span> and <span className="font-semibold text-indigo-600">Privacy Policy</span>.
                    </label>
                </div>

                {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

                <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
                    {loading ? 'Creating Account...' : 'Create Account'}
                    {!loading && <ArrowRight size={18} />}
                </button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-600">
                Already have an account? <Link to="/login" className="font-semibold text-indigo-600 transition hover:text-indigo-700">Sign in</Link>
            </p>

            <div className="mt-5 border-t border-slate-200 pt-4 text-center">
                <Link to="/" className="text-sm font-medium text-slate-500 transition hover:text-indigo-600">Back to Home</Link>
            </div>
        </AuthLayout>
    )
}

export default Register
