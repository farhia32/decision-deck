import { MessageCircle, Headphones, Lightbulb } from 'lucide-react'

function Contact() {
 return (
    <div>
 <section className="bg-slate-50 px-6 py-16 md:py-24">
    <div className="mx-auto max-w-4xl text-center">
        <span className="mb-5 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600"> GET IN TOUCH </span>
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl"> Let's Start a Conversation. </h1>
        <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 md:text-lg">Have a question, suggestion, or need a little help?  We'd love to hear from you. Reach out and let us help you make your next group decision a little easier.</p>

    <div className="mt-8 flex justify-center">
         <div className="flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-5 py-3 text-sm font-medium text-indigo-700 shadow-sm">
                 <span className="h-2 w-2 rounded-full bg-indigo-500"></span>  We're here to help
     </div>
    </div>
    </div>
 </section>

<section className="bg-white px-6 py-20">
<div className="mx-auto max-w-7xl">
 <div className="mb-12 text-center">
     <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-indigo-600"> HOW CAN WE HELP? </span>
     <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl"> We're Here to Help </h2>
     <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600"> Whether you have a question, need assistance, or want to share an idea, choose the topic that best describes your enquiry. </p>
</div>

 <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
         <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"><MessageCircle size={27} /></div>
         <h3 className="mb-3 text-xl font-bold text-slate-900"> General Enquiries </h3>
        <p className="text-sm leading-7 text-slate-600"> Have questions about DecisionDeck or how the platform works? We're happy to help you understand more.</p>
 </div>

 <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"><Headphones size={27} /></div>
     <h3 className="mb-3 text-xl font-bold text-slate-900">Technical Support </h3>
    <p className="text-sm leading-7 text-slate-600"> Experiencing difficulties with your account, decision rooms, voting, or other platform features?</p>
 </div>
  
   <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"><Lightbulb size={27} /> </div>
        <h3 className="mb-3 text-xl font-bold text-slate-900"> Feedback & Suggestions </h3>
        <p className="text-sm leading-7 text-slate-600"> Have an idea or suggestion? Share your thoughts and help us make DecisionDeck better. </p>
     </div>
 </div>
 </div>
</section>
</div>
 
    )
}

export default Contact
