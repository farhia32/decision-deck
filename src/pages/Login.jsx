import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import AuthLayout from '../layouts/AuthLayout'

function Login() {
const [showPassword, setShowPassword] = useState(false)

return (
 <AuthLayout>
 <div className="mb-8">
  <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">WELCOME BACK </span>
  <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900"> Sign in to your account </h2>
 <p className="text-sm leading-7 text-slate-600"> Continue bringing ideas together and making better decisions. </p>
</div>

<form onSubmit={(event) => event.preventDefault()} className="space-y-5">
 <div>
   <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700"> Email Address</label>
     <input type="email" id="email" name="email" placeholder="Enter your email address" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
 </div>

 <div>
    <div className="mb-2 flex items-center justify-between">
         <label htmlFor="password" className="text-sm font-semibold text-slate-700"> Password </label>
         <Link to="/forgot-password" className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"> Forgot password? </Link>
     </div>

 <div className="relative">
     <input type={showPassword ? 'text' : 'password'}
      id="password" name="password" placeholder="Enter your password" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
     <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600"
         aria-label={showPassword ? 'Hide password' : 'Show password'} >
     {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
     </button>
  </div>
  </div>

 <div className="flex items-center gap-3">
     <input type="checkbox" id="remember" name="remember" className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"/>
     <label htmlFor="remember" className="text-sm text-slate-600"> Remember me </label>
 </div>

 <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-700" >
     Sign In <ArrowRight size={18} />
 </button>
 </form>

 <p className="mt-8 text-center text-sm text-slate-600"> Don't have an account?{' '}
    <Link to="/register" className="font-semibold text-indigo-600 transition hover:text-indigo-700"> Create an account </Link>
 </p>

 <div className="mt-8 border-t border-slate-200 pt-6 text-center">
     <Link to="/" className="text-sm font-medium text-slate-500 transition hover:text-indigo-600"> Back to Home </Link>
 </div>
 </AuthLayout>
    )
}

export default Login
