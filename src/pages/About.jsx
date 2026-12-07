import { Link } from 'react-router-dom'
import { ArrowRight, Users, Lightbulb , MessageCircle, Vote, Sparkles, LayoutDashboard  } from 'lucide-react'
import aboutHero from '../assets/images/about-hero.jpg'
import aboutProblem from '../assets/images/about-problem.jpg'
import aboutMission from '../assets/images/about-mission.jpg'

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
    <div className="mx-auto grid max-w-7xl items-start gap-12 md:grid-cols-2">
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

<section className="bg-slate-50 px-6 py-16 md:py-20">
 <div className="mx-auto max-w-7xl">
     <div className="mx-auto mb-12 max-w-3xl text-center">
        <span className="mb-4 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600"> OUR PURPOSE </span>
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"> Bringing People Together Through Better Decisions. </h2>
            <p className="text-base leading-8 text-slate-600"> We believe better decisions happen when people have the space and tools to share ideas, understand different perspectives and make choices together.</p>
 </div>
     <div className="grid items-start gap-12 md:grid-cols-2">
         <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <img src={aboutMission} alt="People collaborating and sharing ideas around a laptop" className="h-[320px] w-full object-cover md:h-[400px]" />
         </div>
     <div className="space-y-6">
         <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"> <Lightbulb size={24} />
     </div>
        <h3 className="mb-3 text-xl font-bold text-slate-900">Our Mission</h3>
        <p className="text-sm leading-7 text-slate-600"> To simplify group decision-making by providing one organized space where people can suggest ideas, discuss options and vote with confidence.</p>
 </div>
    <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
         <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"><Users size={24} /> </div>
                    
    <h3 className="mb-3 text-xl font-bold text-slate-900">Our Vision</h3>
    <p className="text-sm leading-7 text-slate-600"> To create a world where making decisions together feels simple, inclusive and productive, no matter the size of the group.</p>
    </div>
    </div>
</div>
</div>
</section>

<section className="bg-white px-6 py-16 md:py-20">
<div className="mx-auto max-w-7xl">
    <div className="mx-auto mb-12 max-w-3xl text-center">
         <span className="mb-4 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600"> WHY DECISIONDECK </span>
         <h2 className="mb-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"> Everything You Need to Decide Together. </h2>
         <p className="text-base leading-8 text-slate-600">From sharing ideas to reaching a final decision, DecisionDeck brings the entire process into one organized space.</p>
    </div>
     <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
     <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><LayoutDashboard size={24} /> </div>
     <h3 className="mb-3 text-lg font-bold text-slate-900">Organized Decisions</h3>
    <p className="text-sm leading-7 text-slate-600"> Keep every decision, option and update together in one dedicated space.</p>
</div>
    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <MessageCircle size={24} /> </div>
        <h3 className="mb-3 text-lg font-bold text-slate-900">Meaningful Discussions</h3>
         <p className="text-sm leading-7 text-slate-600"> Share opinions, exchange perspectives and keep conversations connected to each decision. </p>
 </div>
     <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"> <Vote size={24} /> </div>
         <h3 className="mb-3 text-lg font-bold text-slate-900">Fair Group Voting</h3>
         <p className="text-sm leading-7 text-slate-600"> Give everyone an opportunity to vote and see how the group feels about each option.</p>
    </div>
     <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
     <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Sparkles size={24} /></div>
        <h3 className="mb-3 text-lg font-bold text-slate-900">AI-Powered Assistance</h3>
        <p className="text-sm leading-7 text-slate-600"> Get help generating ideas, comparing options and summarizing group discussions.</p>
</div>
    </div>
    </div>
</section>

<section className="bg-slate-50 px-6 py-20 md:py-24">
 <div className="mx-auto max-w-7xl">
     <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-indigo-50 px-6 py-16 text-center md:px-16">
         <span className="mb-5 inline-block rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-600">  READY TO DECIDE? </span>
         <h2 className="mx-auto mb-6 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 md:text-5xl"> Ready to Make Your Next Group Decision? </h2>
         <p className="mx-auto mb-9 max-w-2xl text-base leading-8 text-slate-600 md:text-lg"> Bring everyone together, compare your options and make decisions with confidence. Your next great group decision starts here. </p>
     <div className="flex flex-wrap items-center justify-center gap-4">
         <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-700"> Get Started  <ArrowRight size={18} /> </Link>
        <Link to="/login" className="rounded-lg border border-indigo-200 bg-white px-7 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-100"> Login </Link>
 </div>
          <p className="mt-7 text-sm text-slate-500"> Simple group decisions start here. </p>
     </div>
    </div>
</section>
     </div>
)
}

export default About;
