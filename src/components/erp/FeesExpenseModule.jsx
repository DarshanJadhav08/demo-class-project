import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  IndianRupee,
  Receipt,
  Printer,
  Plus,
  Search,
  Wallet,
  TrendingUp,
  X,
  CheckCircle2,
  ShieldCheck,
  Download,
  BellRing,
  Trash2,
} from 'lucide-react';
import { MONTHLY_REVENUE_DATA } from '../../data/mockData';
import { formatINR, getFeeStatus, downloadCSV } from '../../utils/format';
import { APP_ENV } from '../../config/env';

export default function FeesExpenseModule({
  role,
  students,
  expenses,
  onCollectFee,
  onAddExpense,
  onToggleExpenseStatus,
  onDeleteExpense,
  showToast,
}) {
  const [subTab, setSubTab] = useState('ledger'); // ledger | expenses
  const [statusFilter, setStatusFilter] = useState('All');
  const [batchFilter, setBatchFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [payStudent, setPayStudent] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [discountWaiver, setDiscountWaiver] = useState('0');
  const [payMode, setPayMode] = useState('UPI / GPay');
  const [receiptData, setReceiptData] = useState(null);
  const [expenseModal, setExpenseModal] = useState(false);
  const [expHeadFilter, setExpHeadFilter] = useState('All');
  const [expStatusFilter, setExpStatusFilter] = useState('All');
  const [expSearch, setExpSearch] = useState('');
  const [newExp, setNewExp] = useState({
    head: 'Faculty Payout',
    category: '',
    paidTo: '',
    center: 'FC Road HQ',
    mode: 'NEFT',
    amount: '',
    status: 'Cleared',
  });

  const totalCollected = students.reduce((a, s) => a + s.paidFee, 0);
  const totalBilled = students.reduce((a, s) => a + s.totalFee, 0);
  const totalPending = Math.max(0, totalBilled - totalCollected);
  const totalExpenses = expenses.reduce((a, e) => a + Number(e.amount), 0);
  const clearedExpenses = expenses
    .filter((e) => e.status === 'Cleared')
    .reduce((a, e) => a + Number(e.amount), 0);
  const pendingExpenses = Math.max(0, totalExpenses - clearedExpenses);
  const decRevenue = MONTHLY_REVENUE_DATA[MONTHLY_REVENUE_DATA.length - 1].collected;
  const netProfit = decRevenue - totalExpenses;

  const EXPENSE_HEAD_COLORS = {
    'Faculty Payout': '#1D4ED8',
    'Campus Rent': '#059669',
    'Printing & Study Material': '#D97706',
    'Utilities & IT': '#7C3AED',
    'Marketing & Events': '#E11D48',
  };

  const expenseBreakdown = Object.entries(
    expenses.reduce((acc, e) => {
      const h = e.head || 'Other';
      acc[h] = (acc[h] || 0) + Number(e.amount);
      return acc;
    }, {})
  ).map(([name, value]) => ({
    name,
    value,
    color: EXPENSE_HEAD_COLORS[name] || '#64748B',
  }));

  const expenseHeads = ['All', ...new Set(expenses.map((e) => e.head || 'Other'))];
  const filteredExpenses = expenses.filter((e) => {
    const mHead = expHeadFilter === 'All' || (e.head || 'Other') === expHeadFilter;
    const mStatus = expStatusFilter === 'All' || e.status === expStatusFilter;
    const q = expSearch.toLowerCase();
    const mSearch =
      !q ||
      (e.category || '').toLowerCase().includes(q) ||
      (e.paidTo || '').toLowerCase().includes(q) ||
      (e.center || '').toLowerCase().includes(q);
    return mHead && mStatus && mSearch;
  });

  const profitChartData = MONTHLY_REVENUE_DATA.map((m) => ({
    month: m.month,
    revenue: m.collected,
    expenses: m.expenses,
    profit: m.collected - m.expenses,
  }));

  const batches = ['All', ...new Set(students.map((s) => s.batch))];

  const visibleStudents = students.filter((s) => {
    if (role === 'student' || role === 'parent') {
      return s.id === students[0].id;
    }
    const status = getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate);
    const matchStatus = statusFilter === 'All' || status === statusFilter;
    const matchBatch = batchFilter === 'All' || s.batch === batchFilter;
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchBatch && matchSearch;
  });

  const openCollectModal = (student) => {
    const due = Math.max(0, student.totalFee - student.paidFee);
    setPayStudent(student);
    setPayAmount(String(due));
    setDiscountWaiver('0');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const amt = Number(payAmount) || 0;
    const waiver = Number(discountWaiver) || 0;
    if (amt + waiver <= 0) return;
    const due = Math.max(0, payStudent.totalFee - payStudent.paidFee);
    const totalSettled = Math.min(amt + waiver, due);
    onCollectFee(payStudent.id, totalSettled);

    const newPaid = payStudent.paidFee + totalSettled;
    const receipt = {
      receiptNo: `ASA-REC-${Math.floor(100000 + Math.random() * 900000)}`,
      date: '04 Dec 2026',
      student: payStudent,
      amountPaidNow: amt,
      waiverNow: waiver,
      totalPaidAfter: newPaid,
      balanceAfter: Math.max(0, payStudent.totalFee - newPaid),
      mode: payMode,
    };
    setPayStudent(null);
    setReceiptData(receipt);
    showToast(`Fee of ${formatINR(amt)}${waiver > 0 ? ` (+ ${formatINR(waiver)} scholarship waiver)` : ''} recorded!`);
  };

  const handleCreateExpense = (e) => {
    e.preventDefault();
    onAddExpense({
      head: newExp.head,
      category: newExp.category,
      paidTo: newExp.paidTo || 'Institute Vendor',
      center: newExp.center,
      mode: newExp.mode,
      amount: Number(newExp.amount),
      date: '2026-12-04',
      status: newExp.status,
    });
    setExpenseModal(false);
    setNewExp({
      head: 'Faculty Payout',
      category: '',
      paidTo: '',
      center: 'FC Road HQ',
      mode: 'NEFT',
      amount: '',
      status: 'Cleared',
    });
    showToast('Expense & recipient payout logged! Net Profit recalculated.');
  };

  return (
    <div className="space-y-5">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Fees, Installments, GST Receipts & Expense P&L
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Collect fees online/offline, auto-generate printable GST receipts, and monitor institute net profit.
          </p>
        </div>

        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            onClick={() => setSubTab('ledger')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
              subTab === 'ledger' ? 'text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
            style={subTab === 'ledger' ? { backgroundColor: 'var(--color-primary)' } : undefined}
          >
            Fee Ledger & Receipts
          </button>
          {(role === 'admin' || role === 'teacher') && (
            <button
              onClick={() => setSubTab('expenses')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                subTab === 'expenses' ? 'text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
              }`}
              style={subTab === 'expenses' ? { backgroundColor: 'var(--color-primary)' } : undefined}
            >
              Expense & Net Profit
            </button>
          )}
        </div>
      </div>

      {subTab === 'ledger' ? (
        <>
          {/* Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
            <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Total Fee Billed (Roster)</div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{formatINR(totalBilled)}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Total Collected</div>
              <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{formatINR(totalCollected)}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Pending Installments</div>
              <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">{formatINR(totalPending)}</div>
            </div>
          </div>

          {/* Filter & Search */}
          {role !== 'student' && role !== 'parent' && (
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {['All', 'Paid', 'Partial', 'Overdue'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      statusFilter === st
                        ? 'text-white border-transparent shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                    style={statusFilter === st ? { backgroundColor: 'var(--color-accent)' } : undefined}
                  >
                    {st}
                  </button>
                ))}
                <select
                  value={batchFilter}
                  onChange={(e) => setBatchFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  {batches.map((b) => (
                    <option key={b} value={b}>
                      {b === 'All' ? 'All Batches' : b}
                    </option>
                  ))}
                </select>
                {(statusFilter !== 'All' || batchFilter !== 'All' || search) && (
                  <button
                    onClick={() => {
                      setStatusFilter('All');
                      setBatchFilter('All');
                      setSearch('');
                    }}
                    className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-500/10 hover:bg-rose-500/20"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => {
                    const overdueList = students.filter(
                      (s) => getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate) === 'Overdue'
                    );
                    showToast(
                      overdueList.length > 0
                        ? `Sent automated WhatsApp Fee Reminders to ${overdueList.length} overdue parents!`
                        : 'Zero overdue accounts right now!'
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500/25"
                >
                  <BellRing className="w-3.5 h-3.5" /> Bulk Overdue Reminder
                </button>
                <button
                  onClick={() => {
                    downloadCSV(
                      'aarambh-fee-ledger.csv',
                      ['Roll No', 'Student', 'Batch', 'Total Fee', 'Paid', 'Balance', 'Due Date', 'Status'],
                      visibleStudents.map((s) => [
                        s.rollNo,
                        s.name,
                        s.batch,
                        s.totalFee,
                        s.paidFee,
                        Math.max(0, s.totalFee - s.paidFee),
                        s.nextDueDate,
                        getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate),
                      ])
                    );
                    showToast('Exported Fee Ledger CSV!');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Download className="w-3.5 h-3.5" /> CSV
                </button>
                <div className="relative flex-1 sm:w-56">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search student or roll no..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Fee Table */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-3.5 px-4 font-bold">Scholar</th>
                    <th className="py-3.5 px-4 font-bold">Total Fee</th>
                    <th className="py-3.5 px-4 font-bold">Paid</th>
                    <th className="py-3.5 px-4 font-bold">Balance</th>
                    <th className="py-3.5 px-4 font-bold">Due Date</th>
                    <th className="py-3.5 px-4 font-bold">Status</th>
                    <th className="py-3.5 px-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm tabular-nums">
                  {visibleStudents.map((s) => {
                    const balance = Math.max(0, s.totalFee - s.paidFee);
                    const status = getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900 dark:text-white">{s.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{s.rollNo} • {s.batch}</div>
                        </td>
                        <td className="py-3.5 px-4 font-semibold">{formatINR(s.totalFee)}</td>
                        <td className="py-3.5 px-4 font-semibold text-emerald-600 dark:text-emerald-400">
                          {formatINR(s.paidFee)}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          {formatINR(balance)}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">{s.nextDueDate}</td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              status === 'Paid'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : status === 'Overdue'
                                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                            }`}
                          >
                            {status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                          {balance > 0 && role === 'admin' && (
                            <button
                              onClick={() =>
                                showToast(`WhatsApp fee reminder (${formatINR(balance)}) sent to ${s.parentName}!`)
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20"
                              title="Send Fee Reminder"
                            >
                              <BellRing className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {balance > 0 ? (
                            <button
                              onClick={() => openCollectModal(s)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95"
                              style={{ backgroundColor: 'var(--color-accent)' }}
                            >
                              <IndianRupee className="w-3.5 h-3.5" />
                              {role === 'parent' || role === 'student' ? 'Pay Online' : 'Collect Fee'}
                            </button>
                          ) : (
                            <button
                              onClick={() =>
                                setReceiptData({
                                  receiptNo: `ASA-REC-${s.id.slice(-4)}99`,
                                  date: '04 Dec 2026',
                                  student: s,
                                  amountPaidNow: s.paidFee,
                                  totalPaidAfter: s.paidFee,
                                  balanceAfter: 0,
                                  mode: 'Verified Ledger',
                                })
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              View Receipt
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* EXPENSE & PAYOUT TRACKER (WHERE SPENT & WHO PAID) */
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 tabular-nums">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs font-semibold text-slate-500">Dec Gross Revenue</div>
              <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">{formatINR(decRevenue)}</div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs font-semibold text-slate-500">Total Expenses Logged</div>
              <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">{formatINR(totalExpenses)}</div>
              <div className="text-[11px] text-slate-500 mt-1">Cleared: {formatINR(clearedExpenses)}</div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs font-semibold text-slate-500">Pending Vendor / Staff Bills</div>
              <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">{formatINR(pendingExpenses)}</div>
              <div className="text-[11px] text-slate-500 mt-1">Click status pill to clear</div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> Net Monthly Surplus
              </div>
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                {formatINR(netProfit)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <h3 className="font-bold text-sm sm:text-base mb-4">Revenue vs. Expenses & Net Profit Trend</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={profitChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis tick={{ fontSize: 11 }} stroke="#64748b" tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                    <Tooltip
                      formatter={(val) => formatINR(val)}
                      contentStyle={{ borderRadius: '12px', backgroundColor: '#0B132B', color: '#fff', border: 'none', fontSize: '12px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="revenue" name="Fee Revenue" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="expenses" name="Expenses" fill="#E11D48" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="profit" name="Net Profit" fill="#059669" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Where Money Went: Category Breakdown */}
            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-sm sm:text-base text-[#0B132B] dark:text-white">
                  Where Funds Were Spent (By Head)
                </h3>
                <p className="text-xs text-slate-500 mb-3">Department-wise expense share</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-3">
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expenseBreakdown}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={74}
                        paddingAngle={4}
                      >
                        {expenseBreakdown.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val) => formatINR(val)}
                        contentStyle={{ borderRadius: '12px', backgroundColor: '#0B132B', color: '#fff', border: 'none', fontSize: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 tabular-nums">
                  {expenseBreakdown.map((item) => (
                    <div key={item.name} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 truncate">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="truncate">{item.name}</span>
                      </div>
                      <div className="font-bold text-[#0B132B] dark:text-white pl-4 mt-0.5">
                        {formatINR(item.value)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Expense & Recipient Payout Register */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white flex items-center gap-2">
                  <Wallet className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
                  Expense & Recipient Payout Register (Who Was Paid & Where Spent)
                </h3>
                <p className="text-xs text-slate-500">
                  Complete audit of faculty honorariums, campus rent, printing vendors, and IT bills
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    downloadCSV(
                      'aarambh-expenses-payouts.csv',
                      ['Date', 'Head', 'Purpose / Description', 'Paid To', 'Center', 'Mode', 'Amount', 'Status'],
                      filteredExpenses.map((e) => [
                        e.date,
                        e.head || 'Other',
                        e.category,
                        e.paidTo || 'Vendor',
                        e.center || 'FC Road HQ',
                        e.mode || 'NEFT',
                        e.amount,
                        e.status,
                      ])
                    );
                    showToast('Exported Expense & Payout Register CSV!');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Download className="w-3.5 h-3.5" /> CSV
                </button>
                <button
                  onClick={() => setExpenseModal(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  <Plus className="w-3.5 h-3.5" /> Add Expense / Payout
                </button>
              </div>
            </div>

            {/* Expense Filters */}
            <div className="px-4 sm:px-5 py-3 bg-slate-50/70 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {expenseHeads.map((hd) => (
                  <button
                    key={hd}
                    onClick={() => setExpHeadFilter(hd)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      expHeadFilter === hd
                        ? 'text-white border-transparent'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                    style={expHeadFilter === hd ? { backgroundColor: 'var(--color-primary)' } : undefined}
                  >
                    {hd}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {['All', 'Cleared', 'Pending'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setExpStatusFilter(st)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                      expStatusFilter === st
                        ? 'text-white border-transparent'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                    style={expStatusFilter === st ? { backgroundColor: 'var(--color-accent)' } : undefined}
                  >
                    {st}
                  </button>
                ))}
                <div className="relative w-full sm:w-56">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    value={expSearch}
                    onChange={(e) => setExpSearch(e.target.value)}
                    placeholder="Search recipient or item..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4 font-bold">Where Spent (Purpose & Head)</th>
                    <th className="py-3 px-4 font-bold">Paid To (Recipient)</th>
                    <th className="py-3 px-4 font-bold">Center & Mode</th>
                    <th className="py-3 px-4 font-bold">Date</th>
                    <th className="py-3 px-4 font-bold">Amount</th>
                    <th className="py-3 px-4 font-bold text-right">Status & Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm tabular-nums">
                  {filteredExpenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mb-1">
                          {exp.head || 'General'}
                        </span>
                        <div className="font-bold text-[#0B132B] dark:text-white">{exp.category}</div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">
                        {exp.paidTo || 'Institute Vendor'}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400">
                        <div>{exp.center || 'FC Road HQ'}</div>
                        <div className="font-mono text-[11px]">{exp.mode || 'NEFT'}</div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500">{exp.date}</td>
                      <td className="py-3.5 px-4 font-extrabold text-rose-600 dark:text-rose-400">
                        -{formatINR(exp.amount)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => onToggleExpenseStatus?.(exp.id)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              exp.status === 'Cleared'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                            }`}
                          >
                            {exp.status}
                          </button>
                          {onDeleteExpense && (
                            <button
                              onClick={() => {
                                onDeleteExpense(exp.id);
                                showToast('Expense entry removed.');
                              }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-500/10"
                              title="Delete Expense"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* COLLECT FEE MODAL */}
      {payStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <div>
                <h3 className="font-bold">Collect Installment / Online Pay</h3>
                <p className="text-xs text-slate-200">{payStudent.name} ({payStudent.rollNo})</p>
              </div>
              <button onClick={() => setPayStudent(null)} className="p-1 rounded-lg hover:bg-white/15">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handlePaymentSubmit} className="p-5 space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs space-y-1 tabular-nums">
                <div className="flex justify-between">
                  <span>Total Program Fee</span>
                  <span className="font-bold">{formatINR(payStudent.totalFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Already Paid</span>
                  <span className="font-bold text-emerald-600">{formatINR(payStudent.paidFee)}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-700 font-bold">
                  <span>Remaining Balance</span>
                  <span className="text-amber-600">{formatINR(payStudent.totalFee - payStudent.paidFee)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Amount to Pay (₹) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={payStudent.totalFee - payStudent.paidFee}
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Scholarship Waiver (₹)</label>
                  <input
                    type="number"
                    min={0}
                    max={payStudent.totalFee - payStudent.paidFee}
                    value={discountWaiver}
                    onChange={(e) => setDiscountWaiver(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Payment Mode</label>
                <select
                  value={payMode}
                  onChange={(e) => setPayMode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option>UPI / GPay / PhonePe</option>
                  <option>Razorpay Card / NetBanking</option>
                  <option>NEFT / Cheque</option>
                  <option>Cash Counter</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white shadow-md"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Confirm Payment & Generate GST Receipt
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PRINTABLE GST / COACHING FEE RECEIPT MODAL */}
      {receiptData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-indigo-950 text-white flex items-center justify-between no-print">
              <span className="font-bold text-sm flex items-center gap-2">
                <Receipt className="w-4 h-4 text-teal-400" /> Official Tax & Fee Receipt
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-teal-600 text-xs font-bold hover:bg-teal-500"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / PDF
                </button>
                <button onClick={() => setReceiptData(null)} className="p-1 rounded-lg hover:bg-white/15">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{APP_ENV.appName.toUpperCase()}</h3>
                  <p className="text-[11px] text-slate-500">{APP_ENV.campusAddress} • GSTIN: {APP_ENV.gstin}</p>
                </div>
                <div className="text-right text-xs tabular-nums">
                  <div className="font-bold text-slate-900">{receiptData.receiptNo}</div>
                  <div className="text-slate-500">Date: {receiptData.date}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-500">Student Name:</span>
                  <div className="font-bold text-slate-900">{receiptData.student.name}</div>
                </div>
                <div>
                  <span className="text-slate-500">Roll No & Batch:</span>
                  <div className="font-bold text-slate-900 tabular-nums">
                    {receiptData.student.rollNo} ({receiptData.student.batch})
                  </div>
                </div>
                <div>
                  <span className="text-slate-500">Course Enrolled:</span>
                  <div className="font-semibold text-slate-800">{receiptData.student.course}</div>
                </div>
                <div>
                  <span className="text-slate-500">Payment Mode:</span>
                  <div className="font-semibold text-slate-800">{receiptData.mode}</div>
                </div>
              </div>

              <div className="space-y-2 text-xs tabular-nums border-t border-b border-slate-200 py-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Tuition & Academic Fee (Incl. 18% GST)</span>
                  <span className="font-bold">{formatINR(receiptData.amountPaidNow)}</span>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Cumulative Fee Paid to Date</span>
                  <span className="font-bold">{formatINR(receiptData.totalPaidAfter)}</span>
                </div>
                <div className="flex justify-between text-slate-800 font-bold">
                  <span>Remaining Balance</span>
                  <span>{formatINR(receiptData.balanceAfter)}</span>
                </div>
              </div>

              <div className="flex items-end justify-between pt-2">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" /> Digitally Verified Payment
                </div>
                <div className="text-center">
                  <div className="w-24 h-12 rounded-full border-2 border-indigo-900/40 flex flex-col items-center justify-center text-[9px] font-extrabold text-indigo-900 uppercase tracking-wider rotate-[-6deg]">
                    <ShieldCheck className="w-4 h-4" />
                    AARAMBH SEAL
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Authorized Signatory</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD EXPENSE & PAYOUT MODAL */}
      {expenseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <div>
                <h3 className="font-display font-bold">Log New Institute Expense / Payout</h3>
                <p className="text-[11px] text-slate-300">Record where funds were spent & who received payment</p>
              </div>
              <button onClick={() => setExpenseModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleCreateExpense} className="p-5 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Expense Head *</label>
                  <select
                    value={newExp.head}
                    onChange={(e) => setNewExp({ ...newExp, head: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>Faculty Payout</option>
                    <option>Campus Rent</option>
                    <option>Printing & Study Material</option>
                    <option>Utilities & IT</option>
                    <option>Marketing & Events</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Paid To (Recipient Name) *</label>
                  <input
                    required
                    value={newExp.paidTo}
                    onChange={(e) => setNewExp({ ...newExp, paidTo: e.target.value })}
                    placeholder="e.g., Dr. Snehal Joshi / Vendor"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Where Spent / Purpose Description *</label>
                <input
                  required
                  value={newExp.category}
                  onChange={(e) => setNewExp({ ...newExp, category: e.target.value })}
                  placeholder="e.g., Olympiad Math Visiting Lecture Honorarium"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Center</label>
                  <select
                    value={newExp.center}
                    onChange={(e) => setNewExp({ ...newExp, center: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>FC Road HQ</option>
                    <option>Kothrud Hub</option>
                    <option>Viman Nagar</option>
                    <option>All Centers</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Mode</label>
                  <select
                    value={newExp.mode}
                    onChange={(e) => setNewExp({ ...newExp, mode: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>NEFT</option>
                    <option>UPI</option>
                    <option>Bank Transfer</option>
                    <option>Cheque</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    min={100}
                    value={newExp.amount}
                    onChange={(e) => setNewExp({ ...newExp, amount: e.target.value })}
                    placeholder="15000"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Save Expense & Recipient Record
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
