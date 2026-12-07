import { Link } from 'react-router-dom'
import { MessageCircle, Headphones, Lightbulb , Send, Plus, ArrowRight} from 'lucide-react'
import { useState } from 'react'

function Contact() {

const [openFaq, setOpenFaq] = useState(null)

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

<section className="bg-slate-50 px-6 py-20 md:py-24">
  <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-start">
        <div className="pt-4">
        <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-indigo-600">SEND US A MESSAGE </span>
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"> We'd Love to Hear From You. </h2>
         <p className="mb-8 max-w-lg text-base leading-8 text-slate-600"> Have a question, encountered an issue, or simply want to share your thoughts? Fill out the form and tell us what's on your mind. </p>

  <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <h3 className="mb-2 text-lg font-semibold text-slate-900"> Every message matters. </h3>
        <p className="text-sm leading-7 text-slate-600"> Your feedback helps us create a better decision-making experience for everyone. </p>
 </div>
     </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
     <form onSubmit={(event) => event.preventDefault()} className="space-y-6">
     <div>
     <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700"> Full Name </label>
     <input type="text" id="name" name="name" placeholder="Enter your full name" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
    </div>

     <div>
     <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700"> Email Address </label>
     <input type="email" id="email" name="email" placeholder="you@example.com" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/>
 </div>

    <div>
     <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-slate-700"> Subject </label>
    <select id="subject" name="subject" defaultValue="" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
         <option value="" disabled>Select a subject</option>
         <option value="general">General Enquiry</option>
         <option value="support">Technical Support</option>
         <option value="feedback">Feedback & Suggestions</option>
         <option value="other">Other</option>
 </select>
</div>

    <div>
     <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700"> Your Message</label>
     <textarea id="message" name="message" rows="5" placeholder="Tell us how we can help..." className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" ></textarea>
 </div>

    <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-700"> Send Message
        <Send size={18} />
     </button>
 </form>
     </div>
    </div>
</section>

<section className="bg-white px-6 py-20 md:py-24">
    <div className="mx-auto max-w-4xl">
   <div className="mb-12 text-center">
        <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-indigo-600"> GOT QUESTIONS? </span>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"> Frequently Asked Questions </h2>
        <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600"> Find quick answers to some of the most common questions about using DecisionDeck. </p>
    </div>

   <div className="space-y-4">
 {[
 {
   question: 'What is DecisionDeck?',
   answer: 'DecisionDeck is a collaborative platform that helps individuals and groups organize choices, discuss alternatives, and make decisions together.'
},
{
   question: 'How do I create a decision room?',
   answer: 'Create an account, sign in, and use your dashboard to create a decision room. You can add your question, provide details, and invite others to participate.'
},
{
  question: 'How can I invite others to my decision room?',
  answer: 'Each decision room has a unique invitation code that you can share with other participants so they can join the discussion.'
 },
 {
  question: 'Can participants vote on different options?',
   answer: 'Yes. Participants can review the available options and cast their votes. Each participant is allowed one vote per decision.'
 },
 {
   question: 'How does the AI Assistant help?',
    answer: 'The AI Assistant can suggest possible options, compare alternatives, and summarize discussion points to help participants understand their choices.'
},
 {
    question: 'Does the AI Assistant make the final decision?',
     answer: 'No. The AI Assistant provides helpful insights, but the final decision always belongs to the people participating in the room.'
}
].map((faq, index) => (
    <div key={index} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50" >
       <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
         <span className="font-semibold text-slate-900"> {faq.question} </span>
        <Plus size={20}
         className={`shrink-0 text-indigo-600 transition-transform ${openFaq === index ? 'rotate-45' : ''}`}/>
</button>

{openFaq === index && (
     <div className="border-t border-slate-200 px-6 py-5">
      <p className="text-sm leading-7 text-slate-600"> {faq.answer} </p>
     </div>
 )}
 </div>
 ))}
 </div>
    </div>
</section>

<section className="bg-slate-50 px-6 py-20 md:py-24">
 <div className="mx-auto max-w-7xl">
     <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-indigo-50 px-6 py-16 text-center md:px-16">
            <span className="mb-5 inline-block rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-600"> LET'S MAKE IT HAPPEN </span>
            <h2 className="mx-auto mb-6 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 md:text-5xl"> Your Next Great Decision Starts Here. </h2>
            <p className="mx-auto mb-9 max-w-2xl text-base leading-8 text-slate-600 md:text-lg"> Bring your ideas together, invite others into the conversation, and turn group discussions into confident decisions with DecisionDeck. </p>

 <div className="flex flex-wrap items-center justify-center gap-4">
   <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-700"> Get Started 
     <ArrowRight size={18} />
 </Link>

  <Link to="/about" className="rounded-lg border border-indigo-200 bg-white px-7 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-100"> Learn More </Link>
</div>

     <p className="mt-7 text-sm text-slate-500"> Better conversations. Better decisions. Together. </p>
        </div>
    </div>
</section>
</div>
 
)
}

export default Contact
