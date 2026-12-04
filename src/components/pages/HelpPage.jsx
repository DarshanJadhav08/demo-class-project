import React, { useState } from 'react';
import {
  Search,
  ChevronDown,
  LifeBuoy,
  Send,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { HELP_FAQS } from '../../data/mockData';

export default function HelpPage({ tickets, onAddTicket, showToast }) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(HELP_FAQS[0].id);
  const [ticketForm, setTicketForm] = useState({
    name: '',
    topic: 'ERP Portal & Fee Receipt',
    message: '',
  });

  const categories = ['All', ...new Set(HELP_FAQS.map((f) => f.category))];

  const filteredFaqs = HELP_FAQS.filter((f) => {
    const mCat = catFilter === 'All' || f.category === catFilter;
    const mSearch =
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
    return mCat && mSearch;
  });

  const handleCreateTicket = (e) => {
    e.preventDefault();
    onAddTicket(ticketForm);
    setTicketForm({ name: '', topic: 'ERP Portal & Fee Receipt', message: '' });
    showToast('Support ticket raised! Ticket ID added to tracker.');
  };

  return (
    <div className="animate-fade-up">
      {/* Banner */}
      <section className="bg-[#0F172A] text-white py-12 lg:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <LifeBuoy className="w-3.5 h-3.5" /> Student & Parent Help Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How Can We Help You Today?
          </h1>
          <div className="relative max-w-xl pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search FAQs: scholarship, demo class, fee receipt, ERP login..."
              className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-slate-800 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Searchable FAQ Accordion */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCatFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                  catFilter === cat
                    ? 'text-white border-transparent'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
                style={catFilter === cat ? { backgroundColor: 'var(--color-primary)' } : undefined}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {faq.category}
                      </span>
                      <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-0.5">
                        {faq.question}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Raise Support Ticket + Live Tracker */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Raise a Support Ticket
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
              Submit batch transfer, fee receipt, or ERP portal queries dynamically.
            </p>
            <form onSubmit={handleCreateTicket} className="space-y-3">
              <input
                required
                value={ticketForm.name}
                onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                placeholder="Your Full Name *"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
              <select
                value={ticketForm.topic}
                onChange={(e) => setTicketForm({ ...ticketForm, topic: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                <option>ERP Portal & Fee Receipt</option>
                <option>Batch Timing Transfer</option>
                <option>SSAT Scholarship Query</option>
                <option>Study Module / Video Access</option>
              </select>
              <textarea
                rows={3}
                required
                value={ticketForm.message}
                onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                placeholder="Describe your request..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                <Send className="w-4 h-4" /> Submit Support Ticket
              </button>
            </form>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              Recent Support Tickets
            </h4>
            <div className="space-y-2.5">
              {tickets.map((tk) => (
                <div
                  key={tk.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">{tk.id}</span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        tk.status === 'Resolved'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {tk.status === 'Resolved' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {tk.status}
                    </span>
                  </div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">{tk.topic} — {tk.name}</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{tk.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
