import { Link } from 'react-router-dom'
import { ArrowRight, Users, Lightbulb } from 'lucide-react'
import aboutHero from '../assets/images/about-hero.jpg'
import aboutProblem from '../assets/images/about-problem.jpg'

function About() {
return (
<div>
  <section className="bg-slate-50 px-6 py-12 md:py-16">
    <div className="mx-auto grid max-w-7xl items-start gap-14 md:grid-cols-2">
        <div>
 <span className="mb-5 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600"> ABOUT DECISIONDECK </span>
         <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl"> Better Decisions Begin with <span className="text-indigo-600"> Better Conversations.</span> </h1>
          <p className="mb-8 max-w-xl text-lg leading-8 text-slate-600"> DecisionDeck is a collaborative decision-making platform that brings people together to organize ideas, compare options, share opinions and make decisions with confidence. </p>
     <div className="flex flex-wrap gap-4">
            <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"> Get Started <ArrowRight size={18} /> </Link>
            <Link to="/contact" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"> Contact Us </Link>
     </div>
 </div>
    <div className="relative">
     <div className="rounded-3xl border border-indigo-100 bg-indigo-50 p-3 shadow-sm md:p-4">
      <img src={aboutHero} alt="A group of people collaborating and sharing ideas around a table" className="h-[320px] w-full rounded-2xl object-cover md:h-[430px]" />
</div>
    <div className="absolute -bottom-7 -left-3 flex max-w-xs items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-lg md:-left-8">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"> <Users size={24} /> </div>
<div>
   <h3 className="text-sm font-bold text-slate-900">Every Voice Matters</h3>
  <p className="text-xs leading-5 text-slate-500">Better decisions through collaboration.</p>
 </div>
  </div>
     <div className="absolute -right-2 -top-5 flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-md md:-right-5">
         <Lightbulb size={20} className="text-indigo-600" />
         <span className="text-sm font-semibold text-slate-700">Ideas into action</span>
     </div>
 </div>
   </div>
     </section>

 <section className="bg-white px-6 py-16 md:py-20">
    <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
            <img src={aboutProblem} alt="A group discussing ideas and working through different opinions" className="h-[320px] w-full object-cover md:h-[420px]" />
        </div>
        <div>
 <span className="mb-4 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600"> THE CHALLENGE </span>
     <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl"> Good Decisions Shouldn't Be This Difficult. </h2>
    <p className="mb-6 text-base leading-8 text-slate-600"> Whether planning an event, choosing a destination or making a team decision, bringing different opinions together can quickly become overwhelming. </p>
    <div className="space-y-5">
        <div className="flex items-start gap-4">
         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <Users size={20} />
     </div>
 <div>
         <h3 className="mb-1 font-semibold text-slate-900">Scattered Opinions</h3>
         <p className="text-sm leading-6 text-slate-600"> Ideas get lost across chats, messages and conversations. </p>
     </div>
  </div>
     <div className="flex items-start gap-4">
         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <Lightbulb size={20} /> </div>
            <div>
               <h3 className="mb-1 font-semibold text-slate-900">Too Many Choices</h3>
                <p className="text-sm leading-6 text-slate-600">  Comparing different options without a clear structure can be difficult. </p>
         </div>
  </div>
     <div className="flex items-start gap-4">
     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <ArrowRight size={20} /> </div>
        <div>
             <h3 className="mb-1 font-semibold text-slate-900">Slow Decisions</h3>
             <p className="text-sm leading-6 text-slate-600"> Reaching an agreement can take longer when everyone struggles to stay on the same page.</p>
     </div>
    </div>
</div>
 </div>
 </div>
</section>
     </div>
)
}

export default About;
