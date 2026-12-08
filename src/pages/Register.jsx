import AuthLayout from '../layouts/AuthLayout'

function Register() {
return (
  <AuthLayout>
     <div className="mb-8">
            <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">  GET STARTED </span>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900"> Create your account </h2>
            <p className="text-sm leading-7 text-slate-600"> Join DecisionDeck and start making better decisions together. </p>
     </div>
</AuthLayout>
    )
}

export default Register
