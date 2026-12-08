import AuthLayout from '../layouts/AuthLayout'

function Register() {
return (
  <AuthLayout>
     <div className="mb-8">
            <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">  GET STARTED </span>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900"> Create your account </h2>
            <p className="text-sm leading-7 text-slate-600"> Join DecisionDeck and start making better decisions together. </p>
     </div>

<div className="mb-5">
    <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-slate-700"> Full Name </label>
    <input type="text" id="fullName" name="fullName" placeholder="Enter your full name" autoComplete="name" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
</div>

<div className="mb-5">
    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700"> Email Addres </label>
    <input type="email" id="email" name="email" placeholder="Enter your email address" autoComplete="email" required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
</div>


</AuthLayout>
    )
}

export default Register
