import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import AuthLayout from '../layouts/AuthLayout'

function Register() {
const [showPassword, setShowPassword] = useState(false)  
const [showConfirmPassword, setShowConfirmPassword] = useState(false)

return (
  <AuthLayout>
     <div className="mb-5">
         <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">  GET STARTED </span>
         <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900"> Create your account </h2>
         <p className="text-sm leading-6 text-slate-600"> Join DecisionDeck and start making better decisions together. </p>
     </div>
<div>
    <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-slate-700"> Full Name </label>
    <input type="text" id="fullName" name="fullName" placeholder="Enter your full name" autoComplete="name" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
</div>

<div>
    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700"> Email Address </label>
    <input type="email" id="email" name="email" placeholder="Enter your email address" autoComplete="email" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
</div>

<div>
    <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700"> Password </label>
    <div className="relative">
    <input type={showPassword ? 'text' : 'password'} id="password" name="password" placeholder="Create a password" autoComplete="new-password" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
     <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600"
         aria-label={showPassword ? 'Hide password' : 'Show password'} >
        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
    </button>
    </div>
</div>

<div>
    <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-slate-700"> Confirm Password </label>
    <div className="relative">
     <input type={showConfirmPassword ? 'text' : 'password'} id="confirmPassword" name="confirmPassword" placeholder="Confirm your password" autoComplete="new-password" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
     <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600" aria-label={showConfirmPassword ? 'Hide password' : 'Show password'} >
       {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
     </button>
    </div>
</div>

<div className="mb-3 flex items-start gap-3">
    <input type="checkbox" id="terms" name="terms" required className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"/>
    <label htmlFor="terms" className="text-sm leading-6 text-slate-600">
     I agree to the <span className="font-semibold text-indigo-600">Terms and Conditions</span> and <span className="font-semibold text-indigo-600">Privacy Policy</span>.
    </label>
</div>

<button type="submit"className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-700">
Create Account <ArrowRight size={18} />
</button>


<p className="mt-5 text-center text-sm text-slate-600">
    Already have an account?{' '}
<Link to="/login" className="font-semibold text-indigo-600 transition hover:text-indigo-700" > Sign in </Link></p>

<div className="mt-5 border-t border-slate-200 pt-4 text-center">
<Link to="/" className="text-sm font-medium text-slate-500 transition hover:text-indigo-600"> Back to Home </Link>
</div>

</AuthLayout>
    )
}

export default Register
