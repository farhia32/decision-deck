function Dashboard() {
return (
  <div className="min-h-screen bg-slate-50 px-6 py-10">
  <div className="mx-auto max-w-7xl">
<section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
    <div>
        <p className="mb-2 text-sm font-semibold text-indigo-600"> YOUR WORKSPACE </p>
         <h1 className="text-3xl font-bold tracking-tight text-slate-900"> Welcome back! </h1>
        <p className="mt-2 text-slate-600"> Here's an overview of your decisions and activities.</p>
    </div>
    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"> Create a Decision </button>
</section>
 </div>
        </div>
    )
}

export default Dashboard
