import { Layers, Users, Sparkles } from 'lucide-react'

function AuthLayout({ children }) {
return (
  <div className="grid min-h-screen bg-white lg:grid-cols-2">
    <section className="relative sticky top-0 hidden h-screen overflow-hidden bg-indigo-600 px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500 opacity-50"></div>
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-700 opacity-60"></div>

    <div className="relative z-10">
    <div className="flex items-center gap-3">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-indigo-600"> <Layers size={26} /> </div>
    <span className="text-2xl font-bold"> DecisionDeck </span>
    </div>
 </div>

 <div className="relative z-10 max-w-xl">
     <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400 bg-indigo-500/40 px-4 py-2 text-sm font-medium text-indigo-50"><Sparkles size={16} /> Better decisions, together </span>
     <h1 className="mb-6 text-4xl font-bold leading-tight xl:text-5xl"> Great decisions start with everyone at the table. </h1>
    <p className="max-w-lg text-base leading-8 text-indigo-100"> Bring people, ideas and perspectives together. Create a space where every voice matters and every decision moves forward.</p>

   <div className="mt-10 flex items-center gap-4 rounded-2xl border border-indigo-400/60 bg-white/10 p-5 backdrop-blur-sm">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15"> <Users size={25} /> </div>
<div>
   <p className="font-semibold text-white"> Decide better, together. </p>
     <p className="mt-1 text-sm text-indigo-100"> One space for ideas, discussions and decisions.</p>
</div>
</div>
 </div>

 <p className="relative z-10 text-sm text-indigo-200"> © {new Date().getFullYear()} DecisionDeck. All rights reserved. </p>
</section>

 <section className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 sm:px-10">
     <div className="w-full max-w-md">
     <div className="mb-8 flex items-center gap-3 lg:hidden">
         <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white"> <Layers size={24} /></div>
        <span className="text-xl font-bold text-slate-900"> DecisionDeck </span>
        </div>

     {children}
 </div>
</section>
        </div>
    )
}

export default AuthLayout
