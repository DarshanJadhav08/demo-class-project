import React, { useState, useEffect } from 'react';
import {
  ClipboardList,
  Timer,
  Trophy,
  Plus,
  CheckCircle2,
  XCircle,
  X,
  Play,
  RotateCcw,
  MessageSquare,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/mockData';

export default function HomeworkQuizModule({
  role,
  homeworkList,
  onAddHomework,
  onGradeHomework,
  leaderboard,
  onAddLeaderboardEntry,
  showToast,
}) {
  const [subTab, setSubTab] = useState(role === 'student' ? 'quiz' : 'homework');
  const [assignModal, setAssignModal] = useState(false);
  const [gradeTarget, setGradeTarget] = useState(null);
  const [gradeForm, setGradeForm] = useState({ score: '', teacherRemark: '', status: 'Graded' });
  const [hwForm, setHwForm] = useState({
    title: '',
    subject: 'Physics',
    batch: 'EVE-12-JEE',
    dueDate: '2026-12-10',
    priority: 'High',
    description: '',
  });

  // Live Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(180); // 3-min mini-test

  useEffect(() => {
    if (!quizStarted || quizSubmitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishQuiz(answers);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [quizStarted, quizSubmitted, answers]);

  const finishQuiz = (finalAnswers) => {
    const score = QUIZ_QUESTIONS.reduce(
      (acc, q, idx) => (finalAnswers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const timeTaken = 180 - secondsLeft;
    setQuizSubmitted(true);
    onAddLeaderboardEntry({
      name: role === 'student' ? 'Aarav Kulkarni (You)' : `${role.toUpperCase()} Demo User`,
      batch: 'EVE-12-JEE',
      score,
      timeSec: Math.max(5, timeTaken),
    });
    showToast(`Quiz Submitted! You scored ${score}/${QUIZ_QUESTIONS.length}. Leaderboard updated!`);
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(180);
    setQuizSubmitted(false);
    setQuizStarted(true);
  };

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    onAddHomework(hwForm);
    setAssignModal(false);
    setHwForm({
      title: '',
      subject: 'Physics',
      batch: 'EVE-12-JEE',
      dueDate: '2026-12-10',
      priority: 'High',
      description: '',
    });
    showToast('Homework assigned to batch & notified on student dashboard!');
  };

  const handleGradeSubmit = (e) => {
    e.preventDefault();
    onGradeHomework(gradeTarget.id, gradeForm);
    setGradeTarget(null);
    showToast('Homework graded & remark saved!');
  };

  const quizScore = QUIZ_QUESTIONS.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Homework Manager & Live MCQ Practice Test Engine
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Track DPP submissions, grade student work, or attempt the timed 5-question live quiz with instant leaderboard!
          </p>
        </div>

        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            onClick={() => setSubTab('homework')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
              subTab === 'homework' ? 'text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
            style={subTab === 'homework' ? { backgroundColor: 'var(--color-primary)' } : undefined}
          >
            Homework & Grading
          </button>
          <button
            onClick={() => setSubTab('quiz')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
              subTab === 'quiz' ? 'text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
            style={subTab === 'quiz' ? { backgroundColor: 'var(--color-accent)' } : undefined}
          >
            Live MCQ Quiz
          </button>
        </div>
      </div>

      {subTab === 'homework' ? (
        <div className="space-y-4">
          {(role === 'admin' || role === 'teacher') && (
            <div className="flex justify-end">
              <button
                onClick={() => setAssignModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                <Plus className="w-4 h-4" /> Assign New Homework / DPP
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeworkList.map((hw) => {
              const pct = Math.round((hw.submittedCount / hw.totalStudents) * 100);
              return (
                <div
                  key={hw.id}
                  className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                        {hw.subject} • {hw.batch}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          hw.priority === 'High'
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {hw.priority} Priority
                      </span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      {hw.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {hw.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between text-xs tabular-nums">
                      <span className="text-slate-500 dark:text-slate-400">Due: {hw.dueDate}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {hw.submittedCount}/{hw.totalStudents} Submitted ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: 'var(--color-accent)' }}
                      />
                    </div>

                    {hw.teacherRemark && (
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-[11px] text-slate-700 dark:text-slate-300 flex items-start gap-2">
                        <MessageSquare className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--color-accent)' }} />
                        <div>
                          <span className="font-bold">Score {hw.score}:</span> {hw.teacherRemark}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-[11px] font-semibold text-slate-500">Status: {hw.status}</span>
                      {role === 'admin' || role === 'teacher' ? (
                        <button
                          onClick={() => {
                            setGradeTarget(hw);
                            setGradeForm({
                              score: hw.score || '23/25',
                              teacherRemark: hw.teacherRemark || '',
                              status: 'Graded',
                            });
                          }}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold text-white"
                          style={{ backgroundColor: 'var(--color-primary)' }}
                        >
                          Grade / Remarks
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            onGradeHomework(hw.id, { status: 'Submitted', submittedCount: Math.min(hw.totalStudents, hw.submittedCount + 1) });
                            showToast(`Homework "${hw.title}" marked submitted!`);
                          }}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold text-white"
                          style={{ backgroundColor: 'var(--color-accent)' }}
                        >
                          {hw.status === 'Submitted' || hw.status === 'Graded' ? 'View Submission' : 'Submit DPP'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* LIVE MCQ QUIZ ENGINE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            {!quizStarted ? (
              <div className="text-center py-8 space-y-4">
                <div
                  className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white shadow-md"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  <ClipboardList className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Aarambh Daily 5-Question Sprint (PCM / PCB)
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  Test your speed & accuracy with 5 curated JEE/NEET/Board MCQs in 3 minutes. Instant solution review and live batch leaderboard update!
                </p>
                <button
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white shadow-md hover:opacity-95"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  <Play className="w-4 h-4" /> Start Timed Quiz Now
                </button>
              </div>
            ) : !quizSubmitted ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 tabular-nums">
                    Question {currentIdx + 1} of {QUIZ_QUESTIONS.length} • {QUIZ_QUESTIONS[currentIdx].subject}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-extrabold tabular-nums">
                    <Timer className="w-4 h-4" />
                    {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {QUIZ_QUESTIONS[currentIdx].question}
                </h4>

                <div className="space-y-2.5">
                  {QUIZ_QUESTIONS[currentIdx].options.map((opt, idx) => {
                    const selected = answers[currentIdx] === idx;
                    return (
                      <button
                        key={opt}
                        onClick={() => setAnswers({ ...answers, [currentIdx]: idx })}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium transition flex items-center gap-3 ${
                          selected
                            ? 'border-2 bg-teal-500/10 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                        style={selected ? { borderColor: 'var(--color-accent)' } : undefined}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            selected ? 'text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                          style={selected ? { backgroundColor: 'var(--color-accent)' } : undefined}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                  <button
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  {currentIdx < QUIZ_QUESTIONS.length - 1 ? (
                    <button
                      onClick={() => setCurrentIdx((i) => i + 1)}
                      className="px-5 py-2 rounded-xl text-xs font-bold text-white"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button
                      onClick={() => finishQuiz(answers)}
                      className="px-5 py-2 rounded-xl text-xs font-bold text-white shadow-sm"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      Submit Test & View Solutions
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Quiz Results & Explanation Review */
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Your Final Score</div>
                    <div className="text-2xl font-extrabold tabular-nums" style={{ color: 'var(--color-accent)' }}>
                      {quizScore} / {QUIZ_QUESTIONS.length} ({Math.round((quizScore / QUIZ_QUESTIONS.length) * 100)}%)
                    </div>
                  </div>
                  <button
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                  </button>
                </div>

                <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userChoice = answers[idx];
                    const isCorrect = userChoice === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                            Q{idx + 1}. {q.question}
                          </span>
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          <span className="font-semibold">Your Answer:</span>{' '}
                          {userChoice !== undefined ? q.options[userChoice] : 'Not Attempted'} •{' '}
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            Correct: {q.options[q.correctIndex]}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 text-xs text-slate-600 dark:text-slate-400">
                          <strong>Explanation:</strong> {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Live Leaderboard */}
          <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <h3 className="font-bold text-sm sm:text-base flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-amber-500" />
              Live Batch Quiz Leaderboard
            </h3>
            <div className="space-y-2.5">
              {leaderboard.map((entry, idx) => (
                <div
                  key={`${entry.name}-${idx}`}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between gap-2 tabular-nums"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        idx === 0
                          ? 'bg-amber-400 text-slate-950'
                          : idx === 1
                          ? 'bg-slate-300 text-slate-900'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{entry.name}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">{entry.batch} • {entry.timeSec}s</div>
                    </div>
                  </div>
                  <span className="font-extrabold text-xs px-2 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    {entry.score}/5
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ASSIGN HOMEWORK MODAL */}
      {assignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-bold">Assign New Homework / DPP</h3>
              <button onClick={() => setAssignModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleAssignSubmit} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Assignment Title *</label>
                <input
                  required
                  value={hwForm.title}
                  onChange={(e) => setHwForm({ ...hwForm, title: e.target.value })}
                  placeholder="e.g., DPP-19: Alternating Current"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Subject</label>
                  <select
                    value={hwForm.subject}
                    onChange={(e) => setHwForm({ ...hwForm, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Mathematics</option>
                    <option>Biology</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Batch</label>
                  <select
                    value={hwForm.batch}
                    onChange={(e) => setHwForm({ ...hwForm, batch: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>EVE-12-JEE</option>
                    <option>MORN-10A</option>
                    <option>MORN-11-SCI</option>
                    <option>WKND-CET-26</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Due Date</label>
                  <input
                    type="date"
                    value={hwForm.dueDate}
                    onChange={(e) => setHwForm({ ...hwForm, dueDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Priority</label>
                  <select
                    value={hwForm.priority}
                    onChange={(e) => setHwForm({ ...hwForm, priority: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>High</option>
                    <option>Medium</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Instructions</label>
                <textarea
                  rows={2}
                  required
                  value={hwForm.description}
                  onChange={(e) => setHwForm({ ...hwForm, description: e.target.value })}
                  placeholder="Solve Q1-Q20 from workbook..."
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Publish Homework
              </button>
            </form>
          </div>
        </div>
      )}

      {/* GRADE / REMARKS MODAL */}
      {gradeTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-bold text-sm">Grade: {gradeTarget.title}</h3>
              <button onClick={() => setGradeTarget(null)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleGradeSubmit} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Score (e.g., 24/25)</label>
                <input
                  required
                  value={gradeForm.score}
                  onChange={(e) => setGradeForm({ ...gradeForm, score: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Teacher Remarks</label>
                <textarea
                  rows={3}
                  required
                  value={gradeForm.teacherRemark}
                  onChange={(e) => setGradeForm({ ...gradeForm, teacherRemark: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Save Grade & Remark
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
