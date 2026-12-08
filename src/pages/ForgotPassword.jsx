import { Link } from 'react-router-dom'
import { ArrowLeft, Mail } from 'lucide-react'
import AuthLayout from '../layouts/AuthLayout'

function ForgotPassword() {
return (
 <AuthLayout>
     <div className="mb-8">
        <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600"> PASSWORD RECOVERY</span>
         <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900"> Forgot your password?</h2>
         <p className="text-sm leading-6 text-slate-600"> No worries. Enter the email address associated with your account and we'll help you reset your password.</p>
     </div>

    <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
        <div>
         <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email Address </label>
        <div className="relative"> <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
         <input type="email" id="email" name="email" placeholder="Enter your email address" autoComplete="email" required className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
        </div>
 </div>

  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"> Send Reset Instructions </button>
 </form>

     <div className="mt-7 text-center">
    <Link to="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700">
     <ArrowLeft size={16} />Back to Sign In
     </Link>
    </div>
 </AuthLayout>
    )
}

export default ForgotPassword
