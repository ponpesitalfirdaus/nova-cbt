import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  FileText,
  Users,
  BarChart3,
  HelpCircle,
  FileBarChart,
  Settings,
  Bell,
  Search,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
  Plus,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Download,
  Play,
  Flag,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Trash2,
  Copy,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const STORAGE_KEY = 'nova_cbt_v1_state';

const DEMO_USERS = {
  admin: { name: 'Dr. Eleanor Vance', role: 'admin', roleLabel: 'Super Admin', email: 'admin@novacbt.edu', avatar: 'EV' },
  teacher: { name: 'Bpk. Hendra Kusuma', role: 'teacher', roleLabel: 'Guru Senior', email: 'hendra@novacbt.edu', avatar: 'HK' },
  proctor: { name: 'Ibu Sari Wulandari', role: 'proctor', roleLabel: 'Pengawas Ujian', email: 'sari@novacbt.edu', avatar: 'SW' },
  student: { name: 'Aulia Pratama', role: 'student', roleLabel: 'Peserta Ujian', email: 'aulia@student.novacbt.edu', avatar: 'AP', nis: '2026001', className: 'XII IPA 1' },
};

const INITIAL_EXAMS = [
  { id: 'EX-101', name: 'Intro to Computer Science', code: 'CS101', schedule: 'Jan 7, 09:00 - 11:30', status: 'In Progress', active: 342, total: 450, duration: 90, questionCount: 5 },
  { id: 'EX-102', name: 'Calculus II Midterm', code: 'MATH201', schedule: '14:00 - 16:30', status: 'Active', active: 215, total: 300, duration: 120, questionCount: 5 },
  { id: 'EX-103', name: 'World History', code: 'HIST105', schedule: 'Jan 8, 10:00 - 12:30', status: 'Upcoming', active: 0, total: 310, duration: 90, questionCount: 5 },
  { id: 'EX-104', name: 'Data Structures', code: 'CS202', schedule: 'Jan 8, 10:00 - 12:30', status: 'Upcoming', active: 0, total: 310, duration: 90, questionCount: 5 },
];

const INITIAL_QUESTIONS = [
  {
    id: 'Q1',
    subject: 'CS101',
    type: 'Pilihan Ganda',
    difficulty: 'Mudah',
    text: 'Struktur data yang menggunakan prinsip LIFO (Last In, First Out) adalah...',
    options: ['Queue', 'Stack', 'Linked List', 'Binary Tree'],
    answer: 1,
  },
  {
    id: 'Q2',
    subject: 'CS101',
    type: 'Pilihan Ganda',
    difficulty: 'Sedang',
    text: 'Berapakah kompleksitas waktu pencarian pada Binary Search untuk array yang sudah terurut?',
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
    answer: 2,
  },
  {
    id: 'Q3',
    subject: 'MATH201',
    type: 'Pilihan Ganda',
    difficulty: 'Sedang',
    text: 'Turunan pertama dari f(x) = 3x² + 5x - 2 adalah...',
    options: ['6x + 5', '3x + 5', '6x - 2', 'x² + 5'],
    answer: 0,
  },
  {
    id: 'Q4',
    subject: 'CS101',
    type: 'Pilihan Ganda',
    difficulty: 'Sulit',
    text: 'Protokol yang digunakan untuk mengenkripsi komunikasi web secara aman adalah...',
    options: ['HTTP', 'FTP', 'HTTPS (TLS/SSL)', 'SMTP'],
    answer: 2,
  },
  {
    id: 'Q5',
    subject: 'HIST105',
    type: 'Pilihan Ganda',
    difficulty: 'Mudah',
    text: 'Revolusi Industri pertama kali dimulai pada abad ke-18 di negara...',
    options: ['Prancis', 'Inggris', 'Jerman', 'Amerika Serikat'],
    answer: 1,
  },
];

const INITIAL_STUDENTS = [
  { id: 'S1', name: 'Aulia Pratama', nis: '2026001', className: 'XII IPA 1', exam: 'CS101', progress: 80, score: 88, status: 'Online', timeLeft: '42:15', warnings: 0 },
  { id: 'S2', name: 'Bima Sakti', nis: '2026002', className: 'XII IPA 1', exam: 'CS101', progress: 60, score: 74, status: 'Online', timeLeft: '38:50', warnings: 1 },
  { id: 'S3', name: 'Citra Kirana', nis: '2026003', className: 'XII IPA 2', exam: 'MATH201', progress: 100, score: 92, status: 'Selesai', timeLeft: '00:00', warnings: 0 },
  { id: 'S4', name: 'Dimas Anggara', nis: '2026004', className: 'XII IPA 2', exam: 'CS101', progress: 40, score: 65, status: 'Offline', timeLeft: '51:10', warnings: 2 },
  { id: 'S5', name: 'Eka Putri', nis: '2026005', className: 'XII IPS 1', exam: 'HIST105', progress: 100, score: 85, status: 'Selesai', timeLeft: '00:00', warnings: 0 },
];

const PROGRESS_DATA = [
  { day: 'Jan 1', completion: 32, average: 22 },
  { day: 'Tue', completion: 56, average: 42 },
  { day: 'Wed', completion: 66, average: 35 },
  { day: 'Thu', completion: 88, average: 76 },
  { day: 'Fri', completion: 64, average: 54 },
  { day: 'Sat', completion: 84, average: 49 },
  { day: 'Sun', completion: 74, average: 72 },
];

const SCORE_DIST = [
  { range: '90-100', count: 42 },
  { range: '80-89', count: 78 },
  { range: '70-79', count: 64 },
  { range: '60-69', count: 28 },
  { range: '<60', count: 12 },
];

const PIE_COLORS = ['#10B981', '#2563EB', '#06B6D4', '#F59E0B'];

function downloadCSV(filename, rows) {
  const headers = ['NIS', 'Nama', 'Kelas', 'Ujian', 'Progress (%)', 'Nilai', 'Status'];
  const csvContent = [
    headers.join(','),
    ...rows.map((r) => [r.nis, `"${r.name}"`, r.className, r.exam, r.progress, r.score, r.status].join(',')),
  ].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState(null);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('admin@novacbt.edu');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);

  // Data State
  const [exams, setExams] = useState(INITIAL_EXAMS);
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [subjectFilter, setSubjectFilter] = useState('ALL');

  // New Question Modal State
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [newQText, setNewQText] = useState('');
  const [newQSubject, setNewQSubject] = useState('CS101');
  const [newQDifficulty, setNewQDifficulty] = useState('Sedang');

  // Exam Engine State
  const [activeExamSession, setActiveExamSession] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [timeLeft, setTimeLeft] = useState(1800);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [examResult, setExamResult] = useState(null);

  // Load saved state
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.questions) setQuestions(parsed.questions);
        if (parsed.exams) setExams(parsed.exams);
        if (parsed.answers) setAnswers(parsed.answers);
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Persist state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ questions, exams, answers }));
    } catch {
      // Ignore storage errors
    }
  }, [questions, exams, answers]);

  // Countdown timer during exam
  useEffect(() => {
    if (!activeExamSession || examResult) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeExamSession, examResult]);

  // Exam Integrity Monitor (Tab switch detection)
  useEffect(() => {
    if (!activeExamSession || examResult) return;
    const onVisibilityChange = () => {
      if (document.hidden) {
        setTabWarnings((w) => w + 1);
        showToast('Peringatan: Anda terdeteksi meninggalkan tab ujian!', 'warning');
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [activeExamSession, examResult]);

  // All hooks placed before conditional returns
  const navItems = useMemo(() => {
    if (!user) return [];
    if (user.role === 'student') {
      return [
        { id: 'dashboard', label: 'Beranda Ujian', icon: LayoutDashboard },
        { id: 'exams', label: 'Jadwal & Ujian', icon: FileText },
        { id: 'reports', label: 'Riwayat & Nilai', icon: FileBarChart },
        { id: 'settings', label: 'Pengaturan', icon: Settings },
      ];
    }
    if (user.role === 'proctor') {
      return [
        { id: 'dashboard', label: 'Monitoring Live', icon: LayoutDashboard },
        { id: 'students', label: 'Daftar Peserta', icon: Users },
        { id: 'exams', label: 'Sesi Ujian', icon: FileText },
        { id: 'settings', label: 'Pengaturan', icon: Settings },
      ];
    }
    return [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'exams', label: 'Examinations', icon: FileText },
      { id: 'students', label: 'Students', icon: Users },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'questions', label: 'Questions', icon: HelpCircle },
      { id: 'reports', label: 'Reports', icon: FileBarChart },
      { id: 'settings', label: 'Settings', icon: Settings },
    ];
  }, [user]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchSubj = subjectFilter === 'ALL' || q.subject === subjectFilter;
      const matchSearch = q.text.toLowerCase().includes(globalSearch.toLowerCase());
      return matchSubj && matchSearch;
    });
  }, [questions, subjectFilter, globalSearch]);

  const statusDistribution = useMemo(() => {
    const online = students.filter((s) => s.status === 'Online').length;
    const selesai = students.filter((s) => s.status === 'Selesai').length;
    const offline = students.filter((s) => s.status === 'Offline').length;
    return [
      { name: 'Selesai', value: selesai },
      { name: 'Mengerjakan', value: online },
      { name: 'Offline', value: offline },
    ];
  }, [students]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = (roleKey) => {
    setUser(DEMO_USERS[roleKey]);
    setActiveTab('dashboard');
    showToast(`Berhasil masuk sebagai ${DEMO_USERS[roleKey].roleLabel}`);
  };

  const handleStartExam = (exam) => {
    setActiveExamSession(exam);
    setCurrentQIndex(0);
    setAnswers({});
    setFlagged({});
    setTabWarnings(0);
    setExamResult(null);
    setTimeLeft(exam.duration * 60);
    setShowConfirmFinish(false);
  };

  const handleFinishExam = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) correct++;
    });
    const score = Math.round((correct / questions.length) * 100);
    setExamResult({ correct, total: questions.length, score, warnings: tabWarnings });
    setShowConfirmFinish(false);
    showToast('Ujian berhasil diselesaikan dan dinilai otomatis!');
  };

  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!newQText.trim()) return;
    const newItem = {
      id: `Q${Date.now()}`,
      subject: newQSubject,
      type: 'Pilihan Ganda',
      difficulty: newQDifficulty,
      text: newQText,
      options: ['Pilihan A', 'Pilihan B', 'Pilihan C', 'Pilihan D'],
      answer: 0,
    };
    setQuestions([newItem, ...questions]);
    setNewQText('');
    setShowAddQuestion(false);
    showToast('Soal baru berhasil ditambahkan ke Bank Soal');
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const bgMain = darkMode ? 'bg-[#0F172A] text-slate-100' : 'bg-[#F8FAFC] text-slate-900';
  const bgCard = darkMode ? 'bg-[#111827] border-slate-800/80' : 'bg-white border-slate-200';
  const textMuted = darkMode ? 'text-slate-400' : 'text-slate-500';
  const inputClass = darkMode
    ? 'bg-slate-900/70 border-slate-700/80 text-white placeholder-slate-500 focus:ring-blue-500'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-blue-600';

  // LOGIN SCREEN
  if (!user) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 transition-colors ${bgMain}`}>
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-slate-800/60">
          <div className="p-8 md:p-10 bg-gradient-to-br from-[#111827] via-blue-950 to-slate-900 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight">NOVA CBT</h1>
                  <p className="text-xs text-blue-200">Smart Examination Platform</p>
                </div>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-3">
                Platform Ujian Online Generasi Baru
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Cepat, aman, responsif, dan terintegrasi dengan Firebase Spark Plan (Gratis) untuk sekolah & lembaga pendidikan.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="font-semibold text-cyan-300">Auto-Save</div>
                <div className="text-slate-300 mt-0.5">Pemulihan jawaban lokal</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="font-semibold text-emerald-300">Integrity Monitor</div>
                <div className="text-slate-300 mt-0.5">Deteksi pindah tab</div>
              </div>
            </div>
          </div>

          <div className={`p-8 md:p-10 flex flex-col justify-center ${darkMode ? 'bg-[#111827]' : 'bg-white'}`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold">Selamat Datang</h3>
                <p className={`text-sm mt-1 ${textMuted}`}>Masuk ke akun NOVA CBT Anda</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-xl border ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}
                title="Ubah Tema"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin('admin');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium mb-1.5">Email</label>
                <div className="relative">
                  <Mail className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition ${inputClass}`}
                    placeholder="nama@novacbt.edu"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Password</label>
                <div className="relative">
                  <Lock className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm outline-none transition ${inputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3.5 top-1/2 -translate-y-1/2 ${textMuted}`}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 transition"
              >
                Masuk ke Dashboard
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-700/30">
              <p className={`text-xs text-center mb-3 ${textMuted}`}>Akses Cepat Demo Multi-Role:</p>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(DEMO_USERS).map(([key, u]) => (
                  <button
                    key={key}
                    onClick={() => handleLogin(key)}
                    className={`px-3 py-2 rounded-xl border text-xs font-medium transition ${
                      darkMode ? 'border-slate-700 hover:bg-slate-800 text-slate-200' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    {u.roleLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EXAM ENGINE VIEW (Peserta)
  if (activeExamSession) {
    const currentQ = questions[currentQIndex];
    const answeredCount = Object.keys(answers).length;
    return (
      <div className={`min-h-screen flex flex-col ${bgMain}`}>
        <header className={`sticky top-0 z-20 px-4 md:px-6 py-3 border-b flex items-center justify-between ${bgCard}`}>
          <div>
            <div className="font-bold text-sm md:text-base">{activeExamSession.name}</div>
            <div className={`text-xs ${textMuted}`}>{activeExamSession.code} • {user.name}</div>
          </div>
          <div className="flex items-center gap-3">
            {tabWarnings > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-400 text-xs font-semibold">
                <ShieldAlert className="w-4 h-4" /> Peringatan: {tabWarnings}x
              </div>
            )}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600/15 text-blue-400 font-mono font-bold text-sm">
              <Clock className="w-4 h-4" /> {formatTime(timeLeft)}
            </div>
          </div>
        </header>

        {examResult ? (
          <div className="flex-1 flex items-center justify-center p-4">
            <div className={`w-full max-w-md rounded-2xl border p-8 text-center shadow-xl ${bgCard}`}>
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold mb-1">Ujian Selesai!</h2>
              <p className={`text-sm mb-6 ${textMuted}`}>Terima kasih telah mengerjakan {activeExamSession.name}.</p>
              <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-6">
                {examResult.score}
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs mb-6">
                <div className={`p-3 rounded-xl border ${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'}`}>
                  <div className="font-bold text-emerald-400">{examResult.correct}</div>
                  <div className={textMuted}>Benar</div>
                </div>
                <div className={`p-3 rounded-xl border ${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'}`}>
                  <div className="font-bold text-red-400">{examResult.total - examResult.correct}</div>
                  <div className={textMuted}>Salah</div>
                </div>
                <div className={`p-3 rounded-xl border ${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'}`}>
                  <div className="font-bold text-amber-400">{examResult.warnings}x</div>
                  <div className={textMuted}>Peringatan</div>
                </div>
              </div>
              <button
                onClick={() => setActiveExamSession(null)}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 flex flex-col gap-4">
              <div className={`rounded-2xl border p-6 shadow-sm flex-1 ${bgCard}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-semibold">
                    Soal {currentQIndex + 1} dari {questions.length}
                  </span>
                  <span className={`text-xs ${textMuted}`}>Auto-save aktif • {answeredCount}/{questions.length} terjawab</span>
                </div>
                <p className="text-base md:text-lg font-medium leading-relaxed mb-6">{currentQ.text}</p>
                <div className="space-y-3">
                  {currentQ.options.map((opt, idx) => {
                    const selected = answers[currentQIndex] === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setAnswers({ ...answers, [currentQIndex]: idx })}
                        className={`w-full text-left p-4 rounded-xl border flex items-center gap-3 transition ${
                          selected
                            ? 'border-blue-500 bg-blue-600/15 text-blue-300'
                            : darkMode
                            ? 'border-slate-800 hover:border-slate-600 bg-slate-900/40'
                            : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                            selected ? 'bg-blue-600 text-white' : darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  disabled={currentQIndex === 0}
                  onClick={() => setCurrentQIndex((i) => i - 1)}
                  className={`px-4 py-2.5 rounded-xl border flex items-center gap-2 text-sm font-medium disabled:opacity-40 ${
                    darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" /> Sebelumnya
                </button>
                <button
                  onClick={() => setFlagged({ ...flagged, [currentQIndex]: !flagged[currentQIndex] })}
                  className={`px-4 py-2.5 rounded-xl border flex items-center gap-2 text-sm font-medium transition ${
                    flagged[currentQIndex]
                      ? 'border-amber-500 bg-amber-500/20 text-amber-400'
                      : darkMode
                      ? 'border-slate-700 hover:bg-slate-800'
                      : 'border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <Flag className="w-4 h-4" /> Ragu-ragu
                </button>
                {currentQIndex < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQIndex((i) => i + 1)}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-2 text-sm font-semibold"
                  >
                    Berikutnya <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setShowConfirmFinish(true)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold"
                  >
                    Selesai Ujian
                  </button>
                )}
              </div>
            </div>

            <div className={`rounded-2xl border p-5 h-fit ${bgCard}`}>
              <h3 className="font-semibold text-sm mb-3">Navigasi Nomor Soal</h3>
              <div className="grid grid-cols-5 gap-2 mb-5">
                {questions.map((_, idx) => {
                  const isCurrent = idx === currentQIndex;
                  const isAnswered = answers[idx] !== undefined;
                  const isFlagged = flagged[idx];
                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentQIndex(idx)}
                      className={`h-10 rounded-xl text-xs font-bold border transition ${
                        isCurrent ? 'ring-2 ring-blue-500' : ''
                      } ${
                        isFlagged
                          ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                          : isAnswered
                          ? 'bg-emerald-600 border-emerald-500 text-white'
                          : darkMode
                          ? 'bg-slate-800 border-slate-700 text-slate-300'
                          : 'bg-slate-100 border-slate-300 text-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setShowConfirmFinish(true)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm"
              >
                Kumpulkan Jawaban
              </button>
            </div>
          </div>
        )}

        {showConfirmFinish && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className={`w-full max-w-sm rounded-2xl border p-6 shadow-2xl ${bgCard}`}>
              <h3 className="text-lg font-bold mb-2">Kumpulkan Ujian?</h3>
              <p className={`text-sm mb-5 ${textMuted}`}>
                Anda telah menjawab {answeredCount} dari {questions.length} soal. Jawaban yang dikumpulkan tidak dapat diubah kembali.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmFinish(false)}
                  className={`flex-1 py-2 rounded-xl border text-sm font-medium ${darkMode ? 'border-slate-700' : 'border-slate-300'}`}
                >
                  Batal
                </button>
                <button
                  onClick={handleFinishExam}
                  className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold"
                >
                  Ya, Kumpulkan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // MAIN DASHBOARD LAYOUT
  return (
    <div className={`min-h-screen flex ${bgMain}`}>
      {/* Sidebar Desktop */}
      <aside
        className={`hidden md:flex flex-col border-r transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } ${darkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'}`}
      >
        <div className="p-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          {sidebarOpen && (
            <div className="truncate">
              <div className="font-bold text-base tracking-tight">NOVA CBT</div>
              <div className={`text-[10px] ${textMuted}`}>Smart Exam Platform</div>
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-blue-600/20 to-cyan-500/10 text-blue-400 border border-blue-500/20'
                    : `${textMuted} hover:bg-slate-800/40`
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800/60">
          <button
            onClick={() => setUser(null)}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-black/60 backdrop-blur-sm flex">
          <div className={`w-64 h-full p-4 flex flex-col ${darkMode ? 'bg-[#111827]' : 'bg-white'}`}>
            <div className="flex items-center justify-between mb-6">
              <div className="font-bold text-lg">NOVA CBT</div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                      activeTab === item.id ? 'bg-blue-600/20 text-blue-400' : textMuted
                    }`}
                  >
                    <Icon className="w-5 h-5" /> {item.label}
                  </button>
                );
              })}
            </nav>
            <button onClick={() => setUser(null)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-red-400">
              <LogOut className="w-5 h-5" /> Keluar
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className={`sticky top-0 z-20 px-4 md:px-6 py-3 border-b flex items-center justify-between gap-4 ${bgCard}`}>
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-2 rounded-lg hover:bg-slate-800/40">
              <Menu className="w-5 h-5" />
            </button>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden md:block p-2 rounded-lg hover:bg-slate-800/40">
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${textMuted}`} />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Cari ujian atau soal..."
                className={`pl-9 pr-4 py-1.5 rounded-xl border text-xs w-64 outline-none ${inputClass}`}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
            <button className={`p-2 rounded-xl border relative ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-cyan-400 absolute top-1.5 right-1.5" />
            </button>
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-700/40">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                {user.avatar}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold leading-none">{user.name}</div>
                <div className={`text-[10px] mt-1 ${textMuted}`}>{user.roleLabel}</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 space-y-6 overflow-x-hidden">
          {activeTab === 'dashboard' && user.role === 'student' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold">Halo, {user.name} 👋</h1>
                <p className={`text-sm ${textMuted}`}>Selamat datang di portal ujian NOVA CBT. Siap mengerjakan ujian hari ini?</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exams.map((ex) => (
                  <div key={ex.id} className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 ${bgCard}`}>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-1 rounded-lg bg-blue-600/15 text-blue-400 text-xs font-semibold">{ex.code}</span>
                        <span className={`text-xs ${textMuted}`}>{ex.duration} Menit</span>
                      </div>
                      <h3 className="text-lg font-bold">{ex.name}</h3>
                      <p className={`text-xs mt-1 ${textMuted}`}>{ex.schedule}</p>
                    </div>
                    <button
                      onClick={() => handleStartExam(ex)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4" /> Mulai Ujian Sekarang
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && user.role !== 'student' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold">CBT Platform</h1>
                  <p className={`text-sm ${textMuted}`}>{user.roleLabel} Dashboard</p>
                </div>
                <button
                  onClick={() => {
                    downloadCSV('NOVA_CBT_Laporan_Nilai.csv', students);
                    showToast('File CSV berhasil diunduh!');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Export CSV
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-900/60 to-slate-900 border border-blue-500/20">
                    <div className="text-xs text-blue-200 mb-2">Total Students</div>
                    <div className="text-3xl font-bold text-white">2,845</div>
                    <div className="text-xs text-emerald-400 mt-1">+12% this month</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-900/50 to-slate-900 border border-cyan-500/20">
                    <div className="text-xs text-cyan-200 mb-2">Active Exams</div>
                    <div className="text-3xl font-bold text-white">14</div>
                    <div className="text-xs text-slate-300 mt-1">2 new today</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-900/50 to-slate-900 border border-purple-500/20">
                    <div className="text-xs text-purple-200 mb-2">Completion Rate</div>
                    <div className="text-3xl font-bold text-white">96.4%</div>
                    <div className="text-xs text-slate-300 mt-1">98.1% avg</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-fuchsia-900/50 to-slate-900 border border-fuchsia-500/20">
                    <div className="text-xs text-fuchsia-200 mb-2">Average Score</div>
                    <div className="text-3xl font-bold text-white">74.2%</div>
                    <div className="text-xs text-slate-300 mt-1">71.5% last term</div>
                  </div>
                </div>

                <div className={`xl:col-span-2 p-5 rounded-2xl border ${bgCard}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-sm">Student Progress Overview</h3>
                    <span className={`text-xs ${textMuted}`}>7 Hari Terakhir</span>
                  </div>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={PROGRESS_DATA}>
                        <defs>
                          <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#A855F7" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1E293B' : '#E2E8F0'} />
                        <XAxis dataKey="day" stroke={darkMode ? '#64748B' : '#94A3B8'} fontSize={11} />
                        <YAxis stroke={darkMode ? '#64748B' : '#94A3B8'} fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#334155', borderRadius: 12, fontSize: 12 }} />
                        <Area type="monotone" dataKey="completion" stroke="#38BDF8" fillOpacity={1} fill="url(#colorComp)" strokeWidth={2} />
                        <Area type="monotone" dataKey="average" stroke="#C084FC" fillOpacity={1} fill="url(#colorAvg)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl border overflow-hidden ${bgCard}`}>
                <div className="p-4 border-b border-slate-800/60 font-semibold text-sm">Active Examinations</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-blue-600/20 text-blue-200">
                      <tr>
                        <th className="px-4 py-3">Exam Name</th>
                        <th className="px-4 py-3">Course Code</th>
                        <th className="px-4 py-3">Scheduled Time</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {exams.map((ex) => (
                        <tr key={ex.id} className="hover:bg-slate-800/20">
                          <td className="px-4 py-3 font-medium">{ex.name}</td>
                          <td className="px-4 py-3">{ex.code}</td>
                          <td className={`px-4 py-3 ${textMuted}`}>{ex.schedule}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span>{ex.status} ({ex.active}/{ex.total})</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">{ex.duration}m</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-xl font-bold">Bank Soal</h1>
                <div className="flex items-center gap-2">
                  <select
                    value={subjectFilter}
                    onChange={(e) => setSubjectFilter(e.target.value)}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`}
                  >
                    <option value="ALL">Semua Mapel</option>
                    <option value="CS101">CS101</option>
                    <option value="MATH201">MATH201</option>
                    <option value="HIST105">HIST105</option>
                  </select>
                  <button
                    onClick={() => setShowAddQuestion(true)}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Tambah Soal
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {filteredQuestions.map((q) => (
                  <div key={q.id} className={`p-4 rounded-2xl border flex items-start justify-between gap-4 ${bgCard}`}>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-blue-600/15 text-blue-400 text-[10px] font-semibold">{q.subject}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-700/40 text-[10px]">{q.difficulty}</span>
                      </div>
                      <p className="text-sm font-medium">{q.text}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setQuestions([{ ...q, id: `Q${Date.now()}` }, ...questions]);
                          showToast('Soal diduplikasi');
                        }}
                        className="p-2 rounded-lg hover:bg-slate-800/50 text-slate-400"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setQuestions(questions.filter((item) => item.id !== q.id));
                          showToast('Soal dihapus');
                        }}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'students' || activeTab === 'exams' || activeTab === 'reports') && (
            <div className={`rounded-2xl border overflow-hidden ${bgCard}`}>
              <div className="p-4 border-b border-slate-800/60 flex items-center justify-between">
                <span className="font-semibold text-sm">Monitoring & Rekap Peserta</span>
                <button
                  onClick={() => downloadCSV('NOVA_CBT_Laporan_Nilai.csv', students)}
                  className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Download CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={darkMode ? 'bg-slate-900/60 text-slate-400' : 'bg-slate-50 text-slate-600'}>
                    <tr>
                      <th className="px-4 py-3">Peserta</th>
                      <th className="px-4 py-3">Kelas</th>
                      <th className="px-4 py-3">Ujian</th>
                      <th className="px-4 py-3">Progress</th>
                      <th className="px-4 py-3">Nilai</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {students.map((s) => (
                      <tr key={s.id}>
                        <td className="px-4 py-3 font-medium">{s.name}</td>
                        <td className="px-4 py-3">{s.className}</td>
                        <td className="px-4 py-3">{s.exam}</td>
                        <td className="px-4 py-3">{s.progress}%</td>
                        <td className="px-4 py-3 font-bold text-emerald-400">{s.score}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            s.status === 'Selesai'
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : s.status === 'Online'
                              ? 'bg-blue-500/15 text-blue-400'
                              : 'bg-red-500/15 text-red-400'
                          }`}>
                            {s.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className={`p-5 rounded-2xl border ${bgCard}`}>
                <h3 className="font-semibold text-sm mb-4">Distribusi Nilai</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SCORE_DIST}>
                      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1E293B' : '#E2E8F0'} />
                      <XAxis dataKey="range" stroke="#64748B" fontSize={11} />
                      <YAxis stroke="#64748B" fontSize={11} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#2563EB" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className={`p-5 rounded-2xl border ${bgCard}`}>
                <h3 className="font-semibold text-sm mb-4">Status Kehadiran Peserta</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={statusDistribution} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
                        {statusDistribution.map((_, index) => (
                          <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className={`p-6 rounded-2xl border max-w-xl ${bgCard}`}>
              <h2 className="text-lg font-bold mb-2">Pengaturan Sistem NOVA CBT</h2>
              <p className={`text-sm mb-4 ${textMuted}`}>
                Aplikasi ini dirancang kompatibel dengan Firebase Spark Plan (Gratis Selamanya) dan GitHub.
              </p>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold"
              >
                Ganti ke {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Add Question Modal */}
      {showAddQuestion && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAddQuestion} className={`w-full max-w-md rounded-2xl border p-6 space-y-4 ${bgCard}`}>
            <h3 className="text-lg font-bold">Tambah Soal Baru</h3>
            <div>
              <label className="block text-xs font-medium mb-1">Mata Pelajaran</label>
              <select value={newQSubject} onChange={(e) => setNewQSubject(e.target.value)} className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}>
                <option value="CS101">CS101</option>
                <option value="MATH201">MATH201</option>
                <option value="HIST105">HIST105</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Tingkat Kesulitan</label>
              <select value={newQDifficulty} onChange={(e) => setNewQDifficulty(e.target.value)} className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}>
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Pertanyaan</label>
              <textarea
                rows={3}
                required
                value={newQText}
                onChange={(e) => setNewQText(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
                placeholder="Tulis pertanyaan di sini..."
              />
            </div>
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setShowAddQuestion(false)} className="px-4 py-2 rounded-xl border border-slate-700 text-xs">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold">
                Simpan Soal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 ${
            toast.type === 'warning' ? 'bg-amber-500 text-slate-950' : 'bg-emerald-600 text-white'
          }`}
        >
          {toast.type === 'warning' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          {toast.message}
        </div>
      )}
    </div>
  );
}
