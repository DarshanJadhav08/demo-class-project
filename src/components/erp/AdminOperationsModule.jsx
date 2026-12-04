import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  Briefcase,
  Award,
  Send,
  ShieldAlert,
  CheckCircle2,
  Users,
  IndianRupee,
  Server,
  Clock,
  Sparkles,
  BadgePercent,
  MessageSquare,
} from 'lucide-react';
import { FACULTY, CAMPUS_LOCATIONS } from '../../data/mockData';
import { formatINR } from '../../utils/format';
import SmartImage from '../SmartImage';

const INITIAL_PAYROLL = FACULTY.map((f, idx) => ({
  ...f,
  weeklyHours: [18, 16, 17, 19, 15, 14][idx] || 16,
  monthlySalary: [48000, 44000, 42000, 38000, 34000, 36000][idx] || 36000,
  payoutStatus: idx === 3 || idx === 5 ? 'Pending' : 'Cleared',
}));

const INITIAL_BROADCASTS = [
  {
    id: 'BRD-1',
    audience: 'Overdue Fee Parents (2 Scholars)',
    channel: 'WhatsApp + SMS',
    message: 'Dear Parent, gentle reminder for pending Dec installment at Aarambh Scholars Academy. Pay online via Parent ERP.',
    sentAt: 'Today, 10:15 AM',
    delivered: 2,
  },
  {
    id: 'BRD-2',
    audience: 'EVE-12-JEE Scholars & Parents',
    channel: 'WhatsApp Alert',
    message: 'Sunday NTA CBT-09 reporting time is 07:45 AM sharp at FC Road 60-PC Lab. Carry Digital ID Card.',
    sentAt: 'Yesterday, 06:30 PM',
    delivered: 36,
  },
];

const AUDIT_LOGS = [
  { id: 'AUD-1', actor: 'Prof. Rajesh Sharma (Admin)', action: 'Published JEE Electrostatics CBT-08 Results to Parents', time: 'Today, 09:42 AM', type: 'Academic' },
  { id: 'AUD-2', actor: 'Accounts Desk (FC Road)', action: 'Generated GST Receipt #ASA-REC-260199 for Aarav Kulkarni', time: 'Today, 11:10 AM', type: 'Finance' },
  { id: 'AUD-3', actor: 'Mrs. Priya Patil (Faculty)', action: 'Marked 100% Gate QR Attendance for MORN-11-SCI', time: 'Today, 08:25 AM', type: 'Attendance' },
  { id: 'AUD-4', actor: 'Admission Counselor', action: 'Added new walk-in inquiry for Shruti Bhosale (MORN-10A)', time: 'Yesterday, 04:50 PM', type: 'CRM' },
];

export default function AdminOperationsModule({
  students,
  onApplyScholarship,
  showToast,
}) {
  const [subTab, setSubTab] = useState('payroll'); // payroll | scholarship | broadcast | audit
  const [payroll, setPayroll] = useState(INITIAL_PAYROLL);
  const [schStudentId, setSchStudentId] = useState(students[1]?.id || students[0]?.id);
  const [schPct, setSchPct] = useState(15);
  const [audience, setAudience] = useState('All Parents & Scholars');
  const [channel, setChannel] = useState('WhatsApp + SMS');
  const [broadcastMsg, setBroadcastMsg] = useState(
    'Dear Parent, Pre-Board & JEE/NEET Mega Mock Test is scheduled on 08 Dec at 07:45 AM. Check ERP Timetable for Hall details.'
  );
  const [broadcastLog, setBroadcastLog] = useState(INITIAL_BROADCASTS);
  const [auditLogs, setAuditLogs] = useState(AUDIT_LOGS);

  const totalPayroll = payroll.reduce((acc, p) => acc + p.monthlySalary, 0);
  const clearedPayroll = payroll
    .filter((p) => p.payoutStatus === 'Cleared')
    .reduce((acc, p) => acc + p.monthlySalary, 0);

  const toggleSalary = (facId) => {
    setPayroll((prev) =>
      prev.map((p) => {
        if (p.id !== facId) return p;
        const nextStatus = p.payoutStatus === 'Cleared' ? 'Pending' : 'Cleared';
        if (nextStatus === 'Cleared') {
          setAuditLogs((logs) => [
            {
              id: `AUD-${Date.now()}`,
              actor: 'Prof. Rajesh Sharma (Admin)',
              action: `Cleared monthly honorarium ${formatINR(p.monthlySalary)} for ${p.name}`,
              time: 'Just now',
              type: 'Finance',
            },
            ...logs,
          ]);
        }
        return { ...p, payoutStatus: nextStatus };
      })
    );
    showToast('Faculty payroll status updated!');
  };

  const handleScholarshipSubmit = (e) => {
    e.preventDefault();
    const stu = students.find((s) => s.id === schStudentId);
    if (!stu) return;
    const waiverAmt = Math.round((stu.totalFee * schPct) / 100);
    onApplyScholarship(stu.id, waiverAmt);
    setAuditLogs((logs) => [
      {
        id: `AUD-${Date.now()}`,
        actor: 'Prof. Rajesh Sharma (Admin)',
        action: `Approved ${schPct}% ASAT Merit Waiver (${formatINR(waiverAmt)}) for ${stu.name}`,
        time: 'Just now',
        type: 'Finance',
      },
      ...logs,
    ]);
    showToast(`Applied ${schPct}% ASAT waiver (${formatINR(waiverAmt)}) to ${stu.name}'s fee ledger!`);
  };

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastMsg.trim()) return;
    const recipientCount = audience.includes('Overdue') ? 2 : audience.includes('Absent') ? 2 : students.length;
    setBroadcastLog((prev) => [
      {
        id: `BRD-${Date.now()}`,
        audience,
        channel,
        message: broadcastMsg,
        sentAt: 'Just now',
        delivered: recipientCount,
      },
      ...prev,
    ]);
    setAuditLogs((logs) => [
      {
        id: `AUD-${Date.now()}`,
        actor: 'Prof. Rajesh Sharma (Admin)',
        action: `Sent ${channel} broadcast to ${audience} (${recipientCount} recipients)`,
        time: 'Just now',
        type: 'Broadcast',
      },
      ...logs,
    ]);
    showToast(`Broadcast delivered via ${channel} to ${recipientCount} recipients!`);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div
        className="rounded-3xl p-6 text-white shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        style={{ background: 'linear-gradient(135deg, #0B132B 0%, #172554 55%, var(--color-accent) 140%)' }}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 text-amber-300 mb-1.5">
            <Sparkles className="w-3 h-3" /> Director Control Center
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Faculty Payroll, ASAT Scholarships & Broadcast Operations
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
            Manage faculty lecture load & payouts, approve merit concessions, send WhatsApp broadcasts, and audit campus labs.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-950/45 border border-white/15">
          {[
            { id: 'payroll', label: 'Faculty & Payroll' },
            { id: 'scholarship', label: 'ASAT Waivers' },
            { id: 'broadcast', label: 'WhatsApp Broadcast' },
            { id: 'audit', label: 'Labs & Audit Log' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
                subTab === tab.id
                  ? 'bg-white text-[#0B132B] shadow-sm'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: FACULTY & PAYROLL */}
      {subTab === 'payroll' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Total Faculty & HODs</div>
              <div className="font-display text-2xl font-extrabold text-[#0B132B] dark:text-white mt-1">
                {payroll.length} Permanent Mentors
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Monthly Payroll Budget</div>
              <div className="font-display text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">
                {formatINR(totalPayroll)}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Disbursed This Month</div>
              <div className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                {formatINR(clearedPayroll)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-4 font-bold">Faculty & Subject</th>
                      <th className="py-3 px-4 font-bold">Load</th>
                      <th className="py-3 px-4 font-bold">Salary</th>
                      <th className="py-3 px-4 font-bold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm tabular-nums">
                    {payroll.map((fac) => (
                      <tr key={fac.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-slate-200">
                              <SmartImage
                                src={fac.photo}
                                alt={fac.name}
                                fallbackText={fac.name}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            <div>
                              <div className="font-bold text-[#0B132B] dark:text-white">{fac.name}</div>
                              <div className="text-[11px] text-slate-500">{fac.subject} • {fac.batches}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-semibold">{fac.weeklyHours} hrs/wk</td>
                        <td className="py-3 px-4 font-bold">{formatINR(fac.monthlySalary)}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => toggleSalary(fac.id)}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold transition ${
                              fac.payoutStatus === 'Cleared'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                                : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25'
                            }`}
                          >
                            {fac.payoutStatus === 'Cleared' ? 'Cleared ✓' : 'Pay Now →'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <h3 className="font-display font-bold text-sm text-[#0B132B] dark:text-white mb-1">
                Weekly Lecture Load (Hours / Week)
              </h3>
              <p className="text-xs text-slate-500 mb-3">Workload balance across senior subject heads</p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={payroll.map((p) => ({ name: p.name.split(' ').slice(-1)[0], hours: p.weeklyHours }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#64748b" />
                    <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                    <Tooltip contentStyle={{ borderRadius: '12px', backgroundColor: '#0B132B', color: '#fff', border: 'none', fontSize: '12px' }} />
                    <Bar dataKey="hours" name="Weekly Hours" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ASAT SCHOLARSHIP & CONCESSION APPROVER */}
      {subTab === 'scholarship' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white flex items-center gap-2">
              <BadgePercent className="w-5 h-5 text-amber-500" />
              Approve Merit Scholarship Waiver
            </h3>
            <p className="text-xs text-slate-500">
              Select an enrolled scholar and apply an ASAT or sibling concession directly to their live fee ledger.
            </p>
            <form onSubmit={handleScholarshipSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1.5">Select Scholar</label>
                <select
                  value={schStudentId}
                  onChange={(e) => setSchStudentId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.batch}) — Due: {formatINR(Math.max(0, s.totalFee - s.paidFee))}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Scholarship Tier (% Waiver)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[10, 15, 25, 40].map((pct) => (
                    <button
                      type="button"
                      key={pct}
                      onClick={() => setSchPct(pct)}
                      className={`py-2 rounded-xl text-xs font-bold border transition ${
                        schPct === pct
                          ? 'text-white border-transparent'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                      style={schPct === pct ? { backgroundColor: '#1D4ED8' } : undefined}
                    >
                      {pct}% Off
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md hover:opacity-95"
                style={{ backgroundColor: '#059669' }}
              >
                Approve & Credit Waiver to Ledger
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white">
              Current Scholar Fee Concession Overview
            </h3>
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1 tabular-nums">
              {students.map((s) => {
                const due = Math.max(0, s.totalFee - s.paidFee);
                return (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-bold text-sm text-[#0B132B] dark:text-white">{s.name}</div>
                      <div className="text-xs text-slate-500">{s.rollNo} • {s.batch}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-emerald-600">Paid: {formatINR(s.paidFee)}</div>
                      <div className="text-xs font-semibold text-amber-600">Pending: {formatINR(due)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BULK WHATSAPP / SMS BROADCAST */}
      {subTab === 'broadcast' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSendBroadcast}
            className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4"
          >
            <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              Compose Parent / Batch Broadcast
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Target Audience</label>
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option>All Parents & Scholars</option>
                  <option>Overdue Fee Parents (2 Scholars)</option>
                  <option>Today&apos;s Absent Scholars</option>
                  <option>EVE-12-JEE Batch Only</option>
                  <option>MORN-10A Batch Only</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Delivery Channel</label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option>WhatsApp + SMS</option>
                  <option>WhatsApp Official API</option>
                  <option>ERP Push + Email</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Message Content</label>
              <textarea
                rows={4}
                required
                value={broadcastMsg}
                onChange={(e) => setBroadcastMsg(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md hover:opacity-95"
              style={{ backgroundColor: '#059669' }}
            >
              <Send className="w-4 h-4" /> Send Verified Broadcast
            </button>
          </form>

          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white">
              Recent Broadcast Delivery Log
            </h3>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {broadcastLog.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">{b.audience}</span>
                    <span className="text-[11px] text-slate-500">{b.sentAt}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{b.message}</p>
                  <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {b.channel} • {b.delivered} Delivered
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CAMPUS INFRASTRUCTURE & AUDIT LOG */}
      {subTab === 'audit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            {CAMPUS_LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0">
                    <Server className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#0B132B] dark:text-white truncate">{loc.name}</div>
                    <div className="text-xs text-slate-500 truncate">{loc.facilities}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 shrink-0">
                  Online
                </span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-blue-600" />
              Live ERP Activity & Security Audit Trail
            </h3>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-bold text-[#0B132B] dark:text-white">{log.action}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{log.actor}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      {log.type}
                    </span>
                    <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" /> {log.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
