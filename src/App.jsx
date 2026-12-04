import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS } from './data/translations';
import {
  INITIAL_STUDENTS,
  INITIAL_EXPENSES,
  INITIAL_TIMETABLE,
  INITIAL_HOMEWORK,
  INITIAL_LEADERBOARD,
  STUDY_VAULT,
  INITIAL_DOUBTS,
  NOTICES,
  INITIAL_PTM_SLOTS,
  INITIAL_LEADS,
  INITIAL_TESTS,
} from './data/mockData';
import TopBar from './components/TopBar';
import LoginModal from './components/LoginModal';
import PublicWebsite from './components/PublicWebsite';
import ErpLayout from './components/ErpLayout';
import ExecutiveDashboard from './components/erp/ExecutiveDashboard';
import StudentsModule from './components/erp/StudentsModule';
import AttendanceModule from './components/erp/AttendanceModule';
import FeesExpenseModule from './components/erp/FeesExpenseModule';
import ExamsMarksModule from './components/erp/ExamsMarksModule';
import TimetableModule from './components/erp/TimetableModule';
import HomeworkQuizModule from './components/erp/HomeworkQuizModule';
import StudyVaultModule from './components/erp/StudyVaultModule';
import DoubtsNoticesModule from './components/erp/DoubtsNoticesModule';
import StudentToolsModule from './components/erp/StudentToolsModule';
import AdmissionCrmModule from './components/erp/AdmissionCrmModule';
import AdminOperationsModule from './components/erp/AdminOperationsModule';
import BackToTopButton from './components/BackToTopButton';
import FloatingWhatsAppWidget from './components/WhatsAppButton';

function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage quota issues
    }
  }, [key, state]);

  return [state, setState];
}

function ErpPortalRoute({
  t,
  role,
  onSwitchRole,
  mobileNavOpen,
  setMobileNavOpen,
  students,
  expenses,
  timetable,
  homeworkList,
  leaderboard,
  resources,
  doubts,
  notices,
  ptmSlots,
  leads,
  tests,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onUpdateAttendance,
  onMarkAllPresent,
  onCollectFee,
  onAddExpense,
  onToggleExpenseStatus,
  onDeleteExpense,
  onCreateTest,
  onUpdateTestMark,
  onPublishTest,
  onAddClass,
  onDeleteClass,
  onAddHomework,
  onGradeHomework,
  onAddLeaderboardEntry,
  onToggleBookmark,
  onAddResource,
  onAddDoubt,
  onReplyDoubt,
  onAddNotice,
  onBookPtmSlot,
  onAddLead,
  onAdvanceLead,
  onConvertLead,
  onApplyScholarship,
  showToast,
}) {
  const { module } = useParams();
  const navigate = useNavigate();
  const activeTab = module || 'overview';

  useEffect(() => {
    if (role !== 'admin' && (activeTab === 'crm' || activeTab === 'operations')) {
      navigate('/erp/overview', { replace: true });
    }
    if ((role === 'student' || role === 'parent') && activeTab === 'students') {
      navigate('/erp/overview', { replace: true });
    }
  }, [role, activeTab, navigate]);

  return (
    <ErpLayout
      t={t}
      role={role}
      onSwitchRole={onSwitchRole}
      activeTab={activeTab}
      students={students}
      doubts={doubts}
      leads={leads}
      mobileNavOpen={mobileNavOpen}
      setMobileNavOpen={setMobileNavOpen}
    >
      {activeTab === 'overview' && (
        <ExecutiveDashboard
          t={t}
          role={role}
          students={students}
          expenses={expenses}
          doubts={doubts}
          leads={leads}
          onNavigate={(tab) => navigate(`/erp/${tab}`)}
        />
      )}
      {activeTab === 'students' && (
        <StudentsModule
          role={role}
          students={students}
          onAddStudent={onAddStudent}
          onUpdateStudent={onUpdateStudent}
          onDeleteStudent={onDeleteStudent}
          onNavigateTab={(tab) => navigate(`/erp/${tab}`)}
          showToast={showToast}
        />
      )}
      {activeTab === 'attendance' && (
        <AttendanceModule
          role={role}
          students={students}
          onUpdateAttendance={onUpdateAttendance}
          onMarkAllPresent={onMarkAllPresent}
          showToast={showToast}
        />
      )}
      {activeTab === 'fees' && (
        <FeesExpenseModule
          role={role}
          students={students}
          expenses={expenses}
          onCollectFee={onCollectFee}
          onAddExpense={onAddExpense}
          onToggleExpenseStatus={onToggleExpenseStatus}
          onDeleteExpense={onDeleteExpense}
          showToast={showToast}
        />
      )}
      {activeTab === 'exams' && (
        <ExamsMarksModule
          role={role}
          students={students}
          tests={tests}
          onCreateTest={onCreateTest}
          onUpdateTestMark={onUpdateTestMark}
          onPublishTest={onPublishTest}
          showToast={showToast}
        />
      )}
      {activeTab === 'timetable' && (
        <TimetableModule
          role={role}
          timetable={timetable}
          onAddClass={onAddClass}
          onDeleteClass={onDeleteClass}
          showToast={showToast}
        />
      )}
      {activeTab === 'homework' && (
        <HomeworkQuizModule
          role={role}
          homeworkList={homeworkList}
          onAddHomework={onAddHomework}
          onGradeHomework={onGradeHomework}
          leaderboard={leaderboard}
          onAddLeaderboardEntry={onAddLeaderboardEntry}
          showToast={showToast}
        />
      )}
      {activeTab === 'vault' && (
        <StudyVaultModule
          role={role}
          resources={resources}
          onToggleBookmark={onToggleBookmark}
          onAddResource={onAddResource}
          showToast={showToast}
        />
      )}
      {activeTab === 'doubts' && (
        <DoubtsNoticesModule
          role={role}
          doubts={doubts}
          notices={notices}
          onAddDoubt={onAddDoubt}
          onReplyDoubt={onReplyDoubt}
          onAddNotice={onAddNotice}
          showToast={showToast}
        />
      )}
      {activeTab === 'tools' && (
        <StudentToolsModule
          students={students}
          ptmSlots={ptmSlots}
          onBookPtmSlot={onBookPtmSlot}
          showToast={showToast}
        />
      )}
      {activeTab === 'crm' && (
        <AdmissionCrmModule
          leads={leads}
          onAddLead={onAddLead}
          onAdvanceLead={onAdvanceLead}
          onConvertLead={onConvertLead}
          showToast={showToast}
        />
      )}
      {activeTab === 'operations' && role === 'admin' && (
        <AdminOperationsModule
          students={students}
          onApplyScholarship={onApplyScholarship}
          showToast={showToast}
        />
      )}
    </ErpLayout>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState('admin');
  const [darkMode, setDarkMode] = useState(false);
  const [accent, setAccent] = useState('sapphire-navy');
  const [lang, setLang] = useState('en');
  const [loginOpen, setLoginOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [students, setStudents] = usePersistedState('asa_students_v5', INITIAL_STUDENTS);
  const [expenses, setExpenses] = usePersistedState('asa_expenses_v6', INITIAL_EXPENSES);
  const [timetable, setTimetable] = usePersistedState('asa_timetable_v5', INITIAL_TIMETABLE);
  const [homeworkList, setHomeworkList] = usePersistedState('asa_homework_v5', INITIAL_HOMEWORK);
  const [leaderboard, setLeaderboard] = usePersistedState('asa_leaderboard_v5', INITIAL_LEADERBOARD);
  const [resources, setResources] = usePersistedState('asa_vault_v5', STUDY_VAULT);
  const [doubts, setDoubts] = usePersistedState('asa_doubts_v5', INITIAL_DOUBTS);
  const [notices, setNotices] = usePersistedState('asa_notices_v5', NOTICES);
  const [ptmSlots, setPtmSlots] = usePersistedState('asa_ptm_v5', INITIAL_PTM_SLOTS);
  const [leads, setLeads] = usePersistedState('asa_leads_v5', INITIAL_LEADS);
  const [tests, setTests] = usePersistedState('asa_tests_v5', INITIAL_TESTS);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3600);
  };

  const handleResetDemo = () => {
    setStudents(INITIAL_STUDENTS);
    setExpenses(INITIAL_EXPENSES);
    setTimetable(INITIAL_TIMETABLE);
    setHomeworkList(INITIAL_HOMEWORK);
    setLeaderboard(INITIAL_LEADERBOARD);
    setResources(STUDY_VAULT);
    setDoubts(INITIAL_DOUBTS);
    setNotices(NOTICES);
    setPtmSlots(INITIAL_PTM_SLOTS);
    setLeads(INITIAL_LEADS);
    setTests(INITIAL_TESTS);
    showToast('Demo dataset restored to initial state!');
  };

  // Student Roster CRUD
  const handleAddStudent = (stu) => {
    const nextNum = students.length + 1;
    const newStudent = {
      id: `STU-${Date.now().toString().slice(-4)}`,
      rollNo: `ASA-${stu.batch.slice(0, 3)}-${String(nextNum + 10).padStart(2, '0')}`,
      attendancePct: 100,
      avgScore: 85,
      lastStatus: 'Present',
      behavior: { discipline: 5, homework: 5, clarity: 4, remarks: 'Newly admitted scholar.' },
      ...stu,
    };
    setStudents((prev) => [newStudent, ...prev]);
  };

  const handleUpdateStudent = (id, updates) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const handleDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  // Attendance
  const handleUpdateAttendance = (studentId, newStatus) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const delta = newStatus === 'Present' ? 1 : newStatus === 'Absent' ? -2 : 0;
        const nextPct = Math.min(100, Math.max(50, s.attendancePct + (s.lastStatus === newStatus ? 0 : delta)));
        return { ...s, lastStatus: newStatus, attendancePct: nextPct };
      })
    );
  };

  const handleMarkAllPresent = (batchFilter) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (batchFilter !== 'All' && s.batch !== batchFilter) return s;
        const nextPct = s.lastStatus === 'Present' ? s.attendancePct : Math.min(100, s.attendancePct + 1);
        return { ...s, lastStatus: 'Present', attendancePct: nextPct };
      })
    );
  };

  // Fees & Expenses
  const handleCollectFee = (studentId, amount) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, paidFee: Math.min(s.totalFee, s.paidFee + amount) } : s))
    );
  };

  const handleAddExpense = (exp) => {
    setExpenses((prev) => [{ id: `EXP-${Date.now()}`, ...exp }, ...prev]);
  };

  const handleToggleExpenseStatus = (expId) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === expId ? { ...e, status: e.status === 'Cleared' ? 'Pending' : 'Cleared' } : e))
    );
  };

  const handleDeleteExpense = (expId) => {
    setExpenses((prev) => prev.filter((e) => e.id !== expId));
  };

  // Weekly Tests & Marks
  const handleCreateTest = (testObj) => {
    const id = `TST-${Date.now().toString().slice(-4)}`;
    setTests((prev) => [{ id, published: false, marks: {}, ...testObj }, ...prev]);
    return id;
  };

  const handleUpdateTestMark = (testId, studentId, score) => {
    setTests((prev) =>
      prev.map((tItem) =>
        tItem.id === testId ? { ...tItem, marks: { ...tItem.marks, [studentId]: score } } : tItem
      )
    );
    const targetTest = tests.find((tItem) => tItem.id === testId);
    const maxM = targetTest?.maxMarks || 100;
    const pct = Math.round((score / maxM) * 100);
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, avgScore: Math.round((s.avgScore + pct) / 2) } : s))
    );
  };

  const handlePublishTest = (testId) => {
    setTests((prev) => prev.map((tItem) => (tItem.id === testId ? { ...tItem, published: true } : tItem)));
  };

  // Timetable
  const handleAddClass = (cls) => {
    setTimetable((prev) => [...prev, { id: `TT-${Date.now()}`, ...cls }]);
  };

  const handleDeleteClass = (clsId) => {
    setTimetable((prev) => prev.filter((c) => c.id !== clsId));
  };

  // Homework & Quiz
  const handleAddHomework = (hw) => {
    setHomeworkList((prev) => [
      {
        id: `HW-${Date.now()}`,
        assignedBy: 'Prof. Rajesh Sharma',
        submittedCount: 0,
        totalStudents: 35,
        status: 'Pending Review',
        teacherRemark: '',
        score: '',
        ...hw,
      },
      ...prev,
    ]);
  };

  const handleGradeHomework = (id, updates) => {
    setHomeworkList((prev) => prev.map((h) => (h.id === id ? { ...h, ...updates } : h)));
  };

  const handleAddLeaderboardEntry = (entry) => {
    setLeaderboard((prev) => [...prev, entry].sort((a, b) => b.score - a.score || a.timeSec - b.timeSec).slice(0, 6));
  };

  // Study Vault
  const handleToggleBookmark = (resId) => {
    setResources((prev) => prev.map((r) => (r.id === resId ? { ...r, bookmarked: !r.bookmarked } : r)));
  };

  const handleAddResource = (res) => {
    setResources((prev) => [{ id: `RES-${Date.now()}`, bookmarked: false, ...res }, ...prev]);
  };

  // Doubts & Notices
  const handleAddDoubt = (doubt) => {
    setDoubts((prev) => [
      {
        id: `DBT-${Date.now()}`,
        timestamp: 'Just now',
        status: 'Open',
        replies: [],
        ...doubt,
      },
      ...prev,
    ]);
  };

  const handleReplyDoubt = (doubtId, replyObj) => {
    setDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId ? { ...d, status: 'Resolved', replies: [...d.replies, replyObj] } : d
      )
    );
  };

  const handleAddNotice = (notice) => {
    setNotices((prev) => [{ id: `NTC-${Date.now()}`, ...notice }, ...prev]);
  };

  // PTM & CRM
  const handleBookPtmSlot = (slotId, bookedBy) => {
    setPtmSlots((prev) => prev.map((s) => (s.id === slotId ? { ...s, bookedBy } : s)));
  };

  const handleAddLead = (lead) => {
    setLeads((prev) => [{ id: `LD-${Date.now()}`, ...lead }, ...prev]);
  };

  const handleAdvanceLead = (leadId) => {
    const order = ['New Inquiry', 'Demo Attended', 'Follow-up', 'Admitted'];
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const nextIdx = Math.min(order.length - 1, order.indexOf(l.stage) + 1);
        return { ...l, stage: order[nextIdx] };
      })
    );
  };

  const handleConvertLead = (lead) => {
    setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, stage: 'Admitted' } : l)));
    const nextNum = students.length + 1;
    const newStudent = {
      id: `STU-26${nextNum + 10}`,
      rollNo: `ASA-NEW-${String(nextNum).padStart(2, '0')}`,
      name: lead.name,
      batch: lead.batchCode,
      course: lead.courseInterest,
      phone: lead.phone,
      parentName: lead.parentName,
      parentPhone: lead.phone,
      email: `${lead.name.toLowerCase().replace(/\s+/g, '.')}@aarambhscholars.in`,
      address: 'Pune Campus',
      bloodGroup: 'O+',
      totalFee: lead.feeEstimate,
      paidFee: 25000,
      nextDueDate: '2026-12-25',
      attendancePct: 100,
      avgScore: 85,
      lastStatus: 'Present',
      behavior: { discipline: 5, homework: 5, clarity: 4, remarks: 'Newly admitted scholar via CRM.' },
    };
    setStudents((prev) => [newStudent, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090D16] text-[#334155] dark:text-[#F8FAFC] transition-colors">
      <TopBar
        t={t}
        role={role}
        setRole={(r) => {
          setRole(r);
          showToast(`Switched active session to ${t.roles[r]}`);
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        accent={accent}
        setAccent={setAccent}
        lang={lang}
        setLang={setLang}
        onOpenDemo={() => {
          if (location.pathname.startsWith('/erp')) navigate('/');
          setDemoModalOpen(true);
        }}
        onOpenLogin={() => setLoginOpen(true)}
        onResetDemo={handleResetDemo}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      <Routes>
        <Route path="/erp" element={<Navigate to="/erp/overview" replace />} />
        <Route
          path="/erp/:module"
          element={
            <ErpPortalRoute
              t={t}
              role={role}
              onSwitchRole={(r) => {
                setRole(r);
                showToast(`Switched ERP workspace to ${t.roles[r]}`);
              }}
              mobileNavOpen={mobileNavOpen}
              setMobileNavOpen={setMobileNavOpen}
              students={students}
              expenses={expenses}
              timetable={timetable}
              homeworkList={homeworkList}
              leaderboard={leaderboard}
              resources={resources}
              doubts={doubts}
              notices={notices}
              ptmSlots={ptmSlots}
              leads={leads}
              tests={tests}
              onAddStudent={handleAddStudent}
              onUpdateStudent={handleUpdateStudent}
              onDeleteStudent={handleDeleteStudent}
              onUpdateAttendance={handleUpdateAttendance}
              onMarkAllPresent={handleMarkAllPresent}
              onCollectFee={handleCollectFee}
              onAddExpense={handleAddExpense}
              onToggleExpenseStatus={handleToggleExpenseStatus}
              onDeleteExpense={handleDeleteExpense}
              onCreateTest={handleCreateTest}
              onUpdateTestMark={handleUpdateTestMark}
              onPublishTest={handlePublishTest}
              onAddClass={handleAddClass}
              onDeleteClass={handleDeleteClass}
              onAddHomework={handleAddHomework}
              onGradeHomework={handleGradeHomework}
              onAddLeaderboardEntry={handleAddLeaderboardEntry}
              onToggleBookmark={handleToggleBookmark}
              onAddResource={handleAddResource}
              onAddDoubt={handleAddDoubt}
              onReplyDoubt={handleReplyDoubt}
              onAddNotice={handleAddNotice}
              onBookPtmSlot={handleBookPtmSlot}
              onAddLead={handleAddLead}
              onAdvanceLead={handleAdvanceLead}
              onConvertLead={handleConvertLead}
              onApplyScholarship={handleCollectFee}
              showToast={showToast}
            />
          }
        />
        <Route
          path="/*"
          element={
            <PublicWebsite
              t={t}
              onOpenLogin={() => setLoginOpen(true)}
              onAddLead={handleAddLead}
              demoModalOpen={demoModalOpen}
              setDemoModalOpen={setDemoModalOpen}
              showToast={showToast}
            />
          }
        />
      </Routes>

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        currentRole={role}
        onLoginRole={(newRole) => {
          setRole(newRole);
          navigate('/erp/overview');
          showToast(`Signed in as ${t.roles[newRole]}`);
        }}
      />

      {/* Floating Bottom-Right Action Stack: 24h WhatsApp Circle above Back-to-Top Arrow */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 no-print">
        {!location.pathname.startsWith('/erp') && (
          <FloatingWhatsAppWidget
            onOpenDemo={() => {
              setDemoModalOpen(true);
            }}
          />
        )}
        <BackToTopButton />
      </div>

      {toast && (
        <div className="fixed top-28 right-5 z-50 max-w-sm rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-3 shadow-2xl border border-slate-700 dark:border-slate-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold no-print animate-fade-up">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
