import { Link } from 'react-router-dom'
import { ArrowRight, Users, MessageCircle, CircleCheck, Sparkles, CircleCheckBig , ListChecks, MessagesSquare, ChartNoAxesColumnIncreasing, ShieldCheck } from 'lucide-react'
import friendsImage from '../assets/images/friends.jpg'
import workplaceImage from '../assets/images/workplace.jpg'
import eventImage from '../assets/images/event-planning.jpg'

function Home() {
return (
   <div className="bg-slate-50">

<section className="px-6 pt-10 pb-20 md:pt-14 md:pb-24">
  <div className="mx-auto grid max-w-7xl items-start gap-12 md:grid-cols-2"><div>
  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"><Sparkles size={16} />Built for teams, friends and event planners</div>
   <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl"> Stop debating.<span className="block text-indigo-600"> Start deciding.</span></h1>
    <p className="mb-8 max-w-xl text-base leading-8 text-slate-600 md:text-lg"> DecisionDeck turns endless group chats into clear, organized decision rooms. Suggest options, invite participants, collect votes, discuss trade-offs, and lock in a final choice everyone can stand behind.</p>
      <div className="flex flex-wrap items-center gap-4">
        <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700"> Get Started<ArrowRight size={18} /></Link>
        <a href="#how-it-works" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"> See How It Works</a>
    </div>
  <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-500">
    <span className="flex items-center gap-2"><CircleCheck size={16} className="text-green-600"/> Free to start </span>
    <span className="flex items-center gap-2"><CircleCheck size={16} className="text-green-600" />Invite via link or code </span>
     <span className="flex items-center gap-2"> <CircleCheck size={16} className="text-green-600" /> Clear vote breakdowns </span>
   </div>
</div>

<div className="relative">
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
<div className="mb-6 flex items-center justify-between"><div>
    <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
        <span className="h-2 w-2 rounded-full bg-indigo-500"/> Voting Open </span>

    <h2 className="mt-3 text-xl font-bold text-slate-900"> Q2 Team Offsite Venue </h2>
    <p className="mt-1 text-sm text-slate-500"> 8 of 10 people have voted </p>
    </div> <Users size={25} className="text-indigo-600" /></div>

    <div className="mb-6 rounded-xl bg-slate-50 p-4">
    <div className="mb-3 flex items-center justify-between">
    <span className="text-sm font-medium text-slate-600"> Participation </span>
     <span className="font-bold text-indigo-600"> 80% </span>
    </div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
    <div className="h-full w-4/5 rounded-full bg-indigo-600" /></div>
</div>

<div className="space-y-4">
<div className="rounded-xl border-2 border-indigo-500 bg-indigo-50/50 p-4">
  <div className="mb-3 flex items-center justify-between">
    <span className="font-semibold text-slate-900"> Enashipai Resort & Spa </span>
    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700"> Leading </span>
  </div>

    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-500">5 votes</span>
      <span className="font-bold text-indigo-600">62%</span>
    </div>

   <div className="mt-2 h-2 rounded-full bg-slate-200">
        <div className="h-full w-[62%] rounded-full bg-indigo-600" /></div>
</div>

    <div className="rounded-xl border border-slate-200 p-4">
        <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-slate-800"> Safari Park Hotel </span>
        <span className="text-sm font-semibold text-slate-600"> 25% </span>
        </div>
  <div className="h-2 rounded-full bg-slate-200">
    <div className="h-full w-1/4 rounded-full bg-indigo-400" />
</div>
</div>

   <div className="rounded-xl border border-slate-200 p-4">
  <div className="mb-3 flex items-center justify-between">
     <span className="font-semibold text-slate-800"> Brackenhurst Conference and Retreat Centre </span>
     <span className="text-sm font-semibold text-slate-600"> 13% </span>
 </div>

     <div className="h-2 rounded-full bg-slate-200">
   <div className="h-full w-[13%] rounded-full bg-indigo-400" />
 </div>
 </div>

 </div>

 <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
     <span className="flex items-center gap-2"> <MessageCircle size={16} /> 4 comments </span>
 </div>
 </div>

     <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-green-200 bg-white p-3 shadow-lg"><CircleCheck size={22} className="text-green-600" /><div>
        <p className="text-xs font-semibold text-green-700"> Decision Finalized</p>
        <p className="text-xs text-slate-600"> Enashipai Resort & Spa  - 62%</p>
  </div>
</div>
 </div>

</div>
</section>

<section id="how-it-works" className="bg-white px-6 py-20 md:py-24">
 <div className="mx-auto max-w-7xl">
   <div className="mb-12">
    <h2 className="mb-3 text-3xl font-bold text-slate-900"> How It Works</h2>
    <p className="max-w-2xl text-base leading-7 text-slate-500"> Three simple steps to move any group from open-ended debate to a clear decision. </p>
</div>

 <div className="grid gap-6 md:grid-cols-3">
    <div className="rounded-2xl border border-slate-300 bg-slate-100 p-5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
    <div className="mb-5 flex h-40 items-center justify-center rounded-xl border border-indigo-100 bg-white p-5">
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
 <div className="mb-3 flex items-center justify-between">
    <span className="text-xs font-semibold text-slate-700"> New decision room </span>
        <span className="text-indigo-600"> + </span>
</div>
   <div className="mb-3 space-y-2">
    <div className="h-2 w-3/4 rounded-full bg-indigo-200" />
    <div className="h-2 w-full rounded-full bg-indigo-100" />
    <div className="h-2 w-1/2 rounded-full bg-indigo-100" />
</div>
<div className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-xs font-semibold text-white"> Create Room </div>
</div>
</div>
    <h3 className="mb-2 text-lg font-bold text-slate-900"> 1. Create a decision room </h3>
    <p className="text-sm leading-6 text-slate-500"> Set your decision question, add context, and set an optional voting deadline in under a minute.</p>
</div>

 <div className="rounded-2xl border border-slate-300 bg-slate-100 p-5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
    <div className="mb-5 flex h-40 items-center justify-center rounded-xl border border-indigo-100 bg-white p-5">
        <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center gap-3 rounded-lg border border-indigo-200 bg-white p-3 shadow-sm">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100"> <CircleCheckBig size={16} className="text-indigo-600" />
    </div>
    <div className="h-2 flex-1 rounded-full bg-slate-200" />
    <div className="h-3 w-3 rounded-full bg-indigo-500" />
</div>
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
   <div className="h-7 w-7 rounded-full bg-slate-100" />
    <div className="h-2 flex-1 rounded-full bg-slate-200" />
    <div className="h-3 w-3 rounded-full bg-indigo-300" />
</div>
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
    <div className="h-7 w-7 rounded-full bg-slate-100" />
    <div className="h-2 flex-1 rounded-full bg-slate-200" />
    <div className="h-3 w-3 rounded-full bg-indigo-300" />
</div>
</div>
    </div>
    <h3 className="mb-2 text-lg font-bold text-slate-900">2. Invite people and collect votes</h3>
    <p className="text-sm leading-6 text-slate-500">Share a short invitation code so participants can suggest options, discuss pros and cons, and cast their vote.</p>
</div>



<div className="rounded-2xl border border-slate-300 bg-slate-100 p-5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
    <div className="mb-5 flex h-40 items-center justify-center rounded-xl border border-indigo-200 bg-white p-5">
        <div className="flex w-full max-w-xs items-center gap-4">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[10px] border-indigo-600 bg-indigo-50">
            <div className="absolute inset-[-10px] rotate-45 rounded-full border-[10px] border-transparent border-l-green-500 border-t-green-500" />
            <span className="text-base font-bold text-indigo-700">80%</span>
            </div>
    <div className="flex-1 space-y-3">
<div>
        <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
            <span>Leading</span>
            <span>80%</span>
        </div>
    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
    <div className="h-full w-4/5 rounded-full bg-green-500" />
</div>
</div>
    <div>
        <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
            <span>Option 2</span>
            <span>60%</span>
        </div>
    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
    <div className="h-full w-3/5 rounded-full bg-indigo-500" />
</div>
</div>
        <div>
        <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
        <span>Option 3</span>
        <span>30%</span>
        </div>
    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
    <div className="h-full w-[30%] rounded-full bg-violet-400" />
    </div>
    </div>
</div>
        </div>
    </div>
    <h3 className="mb-2 text-lg font-bold text-slate-900">3. View results and make a decision</h3>
    <p className="text-sm leading-6 text-slate-500">Close voting when everyone has weighed in, see the winning option clearly, and archive the finalized outcome.</p>
</div>
</div>
</div>
</section>

 <section className="bg-white px-6 py-20">
    <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600"> WHO IS IT FOR? </span>
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"> One Platform. Decisions for Every Group. </h2>
            <p className="text-lg leading-8 text-slate-600">  Whether you're planning with friends, collaborating with colleagues or organizing an event, DecisionDeck makes group decisions easier.</p>
        </div>
     <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
     <div className="h-56 overflow-hidden"> <img src={friendsImage} alt="Friends planning together around a table" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
         </div>
         <div className="p-6">
          <h3 className="mb-3 text-xl font-bold text-slate-900"> Friends and Groups </h3>
          <p className="text-base leading-7 text-slate-600">  Make group plans without endless discussions. Compare ideas, share opinions and decide what everyone wants to do together.</p>
    </div>
 </div>
     <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
         <div className="h-56 overflow-hidden">
             <img src={workplaceImage} alt="Colleagues collaborating around a laptop" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
     </div>
        <div className="p-6">
             <h3 className="mb-3 text-xl font-bold text-slate-900"> Teams and Workplaces </h3>
              <p className="text-base leading-7 text-slate-600"> Bring team members together to compare suggestions, discuss possibilities and make collaborative workplace decisions. </p>
        </div>
 </div>
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
        <div className="h-56 overflow-hidden"> <img src={eventImage} alt="Event planners preparing a venue" className="h-full w-full object-cover transition duration-300 hover:scale-105" /> 
    </div>
         <div className="p-6">
        <h3 className="mb-3 text-xl font-bold text-slate-900"> Event Planners </h3>
         <p className="text-base leading-7 text-slate-600"> Organize events with less uncertainty. Gather preferences and agree on venues, activities and event details. </p>
     </div>
 </div>
 </div>
</div>
</section>

<section className="bg-slate-50 px-6 py-20 md:py-24">
    <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600"> BUILT FOR BETTER DECISIONS </span>
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"> Designed for Everyday Group Decisions </h2>
            <p className="text-lg leading-8 text-slate-600"> Everything your group needs to move from scattered opinions to organized discussions and confident decisions. </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"> <ListChecks size={28} /> </div>
                <h3 className="mb-3 text-lg font-bold text-slate-900">  Structured Options </h3>
                <p className="text-sm leading-7 text-slate-600"> Keep every suggestion organized in one place so participants can easily explore and compare their choices. </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">  <MessagesSquare size={28} /> </div>
                <h3 className="mb-3 text-lg font-bold text-slate-900">  Focused Discussion </h3>
                <p className="text-sm leading-7 text-slate-600"> Bring everyone's thoughts together through organized comments and meaningful conversations around each decision. </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"> <ChartNoAxesColumnIncreasing size={28} /> </div>
                <h3 className="mb-3 text-lg font-bold text-slate-900"> Transparent Results </h3>
                <p className="text-sm leading-7 text-slate-600"> Follow participation, view vote breakdowns and see which options are receiving the most support.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"> <ShieldCheck size={28} /></div>
                <h3 className="mb-3 text-lg font-bold text-slate-900"> Creator Controls </h3>
                <p className="text-sm leading-7 text-slate-600"> Give room creators the ability to manage their decisions, moderate participation and finalize outcomes. </p>
            </div>
        </div>
    </div>
</section>

<section className="bg-slate-50 px-6 py-20 md:py-24">
    <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-indigo-50 px-6 py-16 text-center md:px-16">
            <span className="mb-5 inline-block rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-600">  READY TO DECIDE? </span>
            <h2 className="mx-auto mb-6 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 md:text-5xl"> Ready to make your next group decision? </h2>
            <p className="mx-auto mb-9 max-w-2xl text-base leading-8 text-slate-600 md:text-lg"> Bring everyone together, compare your options and make decisions with confidence. Your next great group decision starts here. </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-700"> Get Started Free <ArrowRight size={18} /> </Link>
                <Link to="/login" className="rounded-lg border border-indigo-200 bg-white px-7 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-100">  Login </Link>
            </div>
            <p className="mt-7 text-sm text-slate-500">  Simple group decisions start here. </p>
        </div>
    </div>
</section>
</div>
)
}

export default Home
