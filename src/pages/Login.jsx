import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/firebase'
import AuthLayout from '../layouts/AuthLayout'

function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()
    const successMessage = location.state?.message

    const handleLogin = async (event) => {
        event.preventDefault()
        setError('')
        setLoading(true)

        try {
            await signInWithEmailAndPassword(auth, email.trim(), password)
            navigate('/dashboard', { replace: true })
        } catch (error) {
            console.error(error)

            if (['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'].includes(error.code)) {
                setError('Incorrect email or password.')
            } else if (error.code === 'auth/too-many-requests') {
                setError('Too many attempts. Please try again later.')
            } else {
                setError('Something went wrong. Please try again.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout>
            <div className="mb-8">
                <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">WELCOME BACK</span>
                <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">Sign in to your account</h2>
                <p className="text-sm leading-7 text-slate-600">Continue bringing ideas together and making better decisions.</p>
            </div>

            {successMessage && (
                <p className="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{successMessage}</p>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
                <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email Address</label>
                    <input type="email" id="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email address" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label htmlFor="password" className="text-sm font-semibold text-slate-700">Password</label>
                        <Link to="/forgot-password" className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700">Forgot password?</Link>
                    </div>

                    <div className="relative">
                        <input type={showPassword ? 'text' : 'password'} id="password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

                <div className="flex items-center gap-3">
                    <input type="checkbox" id="remember" name="remember" className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                    <label htmlFor="remember" className="text-sm text-slate-600">Remember me</label>
                </div>

                <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
                    {loading ? 'Signing in...' : 'Sign In'}
                    {!loading && <ArrowRight size={18} />}
                </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-600">
                Don't have an account? <Link to="/register" className="font-semibold text-indigo-600 transition hover:text-indigo-700">Create an account</Link>
            </p>

            <div className="mt-8 border-t border-slate-200 pt-6 text-center">
                <Link to="/" className="text-sm font-medium text-slate-500 transition hover:text-indigo-600">Back to Home</Link>
            </div>
        </AuthLayout>
    )
}

export default Login
