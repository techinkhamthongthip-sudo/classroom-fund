// @ts-nocheck
import React, { useState, useEffect, useMemo } from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Search,
  Download,
  History,
  Settings,
  LayoutDashboard,
  Home,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Calendar,
  BarChart3,
  PieChart,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Info,
  Sparkles,
  BookOpen,
  Coins,
  Users,
  Check,
  Lock
} from 'lucide-react';

// ============================================================================
// 1. CONSTANTS & INITIAL DATA (ALL START AT 0)
// ============================================================================

const STORAGE_KEYS = {
  TRANSACTIONS: 'classroom_fund_transactions_v2',
  SETTINGS: 'classroom_fund_settings_v2',
  AUDIT_LOGS: 'classroom_fund_audit_logs_v2',
  ROLE: 'classroom_fund_active_role_v2'
};

const ROLES = {
  ADVISOR: {
    id: 'ADVISOR',
    label: 'ครูที่ปรึกษา',
    eng: 'Advisor',
    userName: 'อ.สมชาย ใจดี',
    badgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    description: 'ตรวจสอบข้อมูลทั้งหมด อนุมัติรายการ และดูประวัติการแก้ไข'
  },
  TREASURER: {
    id: 'TREASURER',
    label: 'เหรัญญิก',
    eng: 'Treasurer',
    userName: 'น.ส.ณัฐธิดา รักเรียน',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    description: 'บันทึกรายรับ-รายจ่าย แก้ไข และจัดการรายการธุรกรรม'
  },
  STUDENT: {
    id: 'STUDENT',
    label: 'นักเรียน',
    eng: 'Student',
    userName: 'นายธนกฤต มุ่งมั่น',
    badgeColor: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
    description: 'ดูยอดเงินคงเหลือ ประวัติรายการรับ-จ่าย และรายงานสรุป'
  }
};

const CATEGORIES = {
  income: [
    'เก็บเงินห้องรายสัปดาห์',
    'เงินบริจาค/สนับสนุน',
    'เงินรางวัลกิจกรรม',
    'รายรับเบ็ดเตล็ด'
  ],
  expense: [
    'ค่าอุปกรณ์การเรียน/เครื่องเขียน',
    'ค่าถ่ายเอกสาร/ชีทเรียน',
    'ค่ากิจกรรม/กีฬาสี',
    'ค่าทำความสะอาด/ของใช้ห้อง',
    'รายจ่ายเบ็ดเตล็ด'
  ]
};

const INITIAL_SETTINGS = {
  classroomName: 'ม.5/2 (แผนการเรียนวิทย์-คณิต)',
  semester: 'ภาคเรียนที่ 2/2569',
  weeklyTarget: 20,
  totalStudents: 38,
  advisorPin: '9999', // รหัสผ่านเริ่มต้นสำหรับครูที่ปรึกษา
  users: [
    { id: 'u1', name: 'อ.สมชาย ใจดี', role: 'ADVISOR', status: 'ใช้งานอยู่' },
    { id: 'u2', name: 'น.ส.ณัฐธิดา รักเรียน', role: 'TREASURER', status: 'ใช้งานอยู่' },
    { id: 'u3', name: 'นายธนกฤต มุ่งมั่น', role: 'STUDENT', status: 'ใช้งานอยู่' },
    { id: 'u4', name: 'น.ส.ปวีณา สดใส', role: 'STUDENT', status: 'ใช้งานอยู่' }
  ]
};

// เริ่มต้นรายการเป็นค่าว่าง (ยอดเงินเริ่มต้น 0.00 บาท)
const INITIAL_TRANSACTIONS = [];

// เริ่มต้นประวัติการแก้ไขเป็นค่าว่าง
const INITIAL_AUDIT_LOGS = [];

// ============================================================================
// 2. UTILITY FUNCTIONS
// ============================================================================

const formatTHB = (amount) => {
  return new Intl.NumberFormat('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount || 0);
};

const formatDateTH = (dateStr) => {
  if (!dateStr) return '-';
  const months = [
    'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
    'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
  ];
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = parseInt(parts[0], 10) + 543;
  const month = months[parseInt(parts[1], 10) - 1] || '';
  const day = parseInt(parts[2], 10);
  return `${day} ${month} ${year}`;
};

// ============================================================================
// 3. TILTED GRID HERO COMPONENT
// ============================================================================

const HERO_CARDS = [
  {
    title: 'เงินกองกลางห้องเรียน',
    subtitle: 'ยอดคงเหลือโปร่งใส ตรวจสอบได้',
    amount: '฿ 0.00',
    tag: 'กองกลาง ม.5/2',
    bg: 'from-[#1E293B] to-[#0F172A]',
    accent: 'border-blue-500/30 text-blue-400',
    icon: Wallet
  },
  {
    title: 'เก็บเงินรายสัปดาห์',
    subtitle: 'บันทึกครบทุกสัปดาห์',
    amount: '+฿ 0.00',
    tag: 'รายรับสม่ำเสมอ',
    bg: 'from-[#172536] to-[#0F172A]',
    accent: 'border-emerald-500/30 text-emerald-400',
    icon: Coins
  },
  {
    title: 'อุปกรณ์การเรียน & ชีท',
    subtitle: 'กระดาษ A4 ปากกาไวท์บอร์ด',
    amount: '-฿ 0.00',
    tag: 'มีใบเสร็จแนบ',
    bg: 'from-[#2A1D29] to-[#11131A]',
    accent: 'border-rose-500/30 text-rose-400',
    icon: BookOpen
  },
  {
    title: 'กิจกรรมกีฬาสี & นิทรรศการ',
    subtitle: 'อุปกรณ์จัดบอร์ดวิทยาศาสตร์',
    amount: '-฿ 0.00',
    tag: 'กิจกรรมห้องเรียน',
    bg: 'from-[#182B2B] to-[#0E1519]',
    accent: 'border-teal-500/30 text-teal-400',
    icon: Sparkles
  },
  {
    title: 'ทุนสนับสนุนกิจกรรม',
    subtitle: 'ผู้ปกครองและครูที่ปรึกษา',
    amount: '+฿ 0.00',
    tag: 'ตรวจสอบแล้ว',
    bg: 'from-[#202238] to-[#11131A]',
    accent: 'border-indigo-500/30 text-indigo-400',
    icon: ShieldCheck
  },
  {
    title: 'รายงานสรุปประจำเทอม',
    subtitle: 'กราฟวิเคราะห์และส่งออก CSV',
    amount: '100% โปร่งใส',
    tag: 'พร้อมส่งมอบ',
    bg: 'from-[#2D211E] to-[#121318]',
    accent: 'border-amber-500/30 text-amber-400',
    icon: BarChart3
  },
  {
    title: 'สมาชิกห้องเรียน',
    subtitle: 'เข้าดูยอดเงินได้ทุกที่ทุกเวลา',
    amount: '38 นักเรียน',
    tag: 'รองรับมือถือ/iPad',
    bg: 'from-[#1B2838] to-[#0E131B]',
    accent: 'border-sky-500/30 text-sky-400',
    icon: Users
  }
];

function TiltedGridHero({ onStart }) {
  return (
    <div className="relative w-full max-w-6xl mx-auto my-8 overflow-hidden rounded-3xl border border-white/10 bg-[#11131A]/90 py-8 sm:py-10 shadow-2xl">
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 45%, #090A0F 98%)'
        }}
      />
      <div className="relative flex flex-col gap-4 -rotate-3 scale-105 select-none">
        <div className="flex w-max animate-marquee-left gap-4 hover:[animation-play-state:paused]">
          {[...HERO_CARDS, ...HERO_CARDS].map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={`r1-${idx}`}
                onClick={onStart}
                className={`group cursor-pointer w-56 sm:w-64 rounded-2xl border ${card.accent} bg-gradient-to-br ${card.bg} p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-500/10`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {card.tag}
                  </span>
                  <div className="p-1.5 rounded-lg bg-white/5">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                  {card.title}
                </div>
                <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                  {card.subtitle}
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-500">สถานะ</span>
                  <span className="text-sm font-bold tracking-tight">
                    {card.amount}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="hidden sm:flex w-max animate-marquee-right gap-4 hover:[animation-play-state:paused]">
          {[...HERO_CARDS.slice().reverse(), ...HERO_CARDS.slice().reverse()].map(
            (card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={`r2-${idx}`}
                  onClick={onStart}
                  className={`group cursor-pointer w-60 rounded-2xl border border-white/10 bg-[#151822]/90 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl border ${card.accent} bg-white/5`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white truncate">
                        {card.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {card.amount}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [activeRole, setActiveRole] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ROLE);
    // ไม่ให้ค้างสิทธิ์ครูที่ปรึกษาอัตโนมัติเมื่อเปิดหน้าเว็บใหม่ ต้องกรอกรหัสผ่านก่อน
    if (saved === 'ADVISOR') return 'STUDENT';
    return saved || 'STUDENT';
  });

  const [isAdvisorUnlocked, setIsAdvisorUnlocked] = useState(false);
  const [isAdvisorModalOpen, setIsAdvisorModalOpen] = useState(false);
  const [advisorPinInput, setAdvisorPinInput] = useState('');
  const [advisorPinError, setAdvisorPinError] = useState('');

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? { ...INITIAL_SETTINGS, ...JSON.parse(saved) } : INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
      return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deletingTx, setDeletingTx] = useState(null);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, activeRole);
  }, [activeRole]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const handleRoleSwitch = (roleId) => {
    if (roleId === 'ADVISOR' && !isAdvisorUnlocked) {
      setAdvisorPinInput('');
      setAdvisorPinError('');
      setIsAdvisorModalOpen(true);
      return;
    }
    setActiveRole(roleId);
    const roleObj = ROLES[roleId];
    showToast(`เปลี่ยนบทบาทเป็น "${roleObj.label}" (${roleObj.userName})`, 'info');
  };

  const handleVerifyAdvisorPin = (e) => {
    e.preventDefault();
    const expectedPin = settings.advisorPin || '9999';
    if (advisorPinInput === expectedPin) {
      setIsAdvisorUnlocked(true);
      setActiveRole('ADVISOR');
      setIsAdvisorModalOpen(false);
      showToast(`ยืนยันตัวตนสำเร็จ เข้าสู่บทบาท "ครูที่ปรึกษา" (${ROLES.ADVISOR.userName})`);
    } else {
      setAdvisorPinError('รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง');
    }
  };

  const addAuditLog = (action, targetId, detail) => {
    const roleObj = ROLES[activeRole];
    const now = new Date();
    const timestamp = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)}`;
    const newLog = {
      id: `LOG-${Date.now().toString().slice(-4)}`,
      timestamp,
      actor: `${roleObj.userName} (${roleObj.label})`,
      action,
      targetId,
      detail
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const summary = useMemo(() => {
    let totalIncome = 0;
    let totalExpense = 0;
    let monthIncome = 0;
    let monthExpense = 0;
    const currentMonthPrefix = new Date().toISOString().slice(0, 7);

    transactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') {
        totalIncome += amt;
        if (tx.date.startsWith(currentMonthPrefix)) monthIncome += amt;
      } else {
        totalExpense += amt;
        if (tx.date.startsWith(currentMonthPrefix)) monthExpense += amt;
      }
    });

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      monthIncome,
      monthExpense
    };
  }, [transactions]);

  const canCreateOrEdit = activeRole === 'TREASURER' || activeRole === 'ADVISOR';
  const canVerify = activeRole === 'ADVISOR';

  const handleSaveTransaction = (formData) => {
    const roleObj = ROLES[activeRole];
    const nowISO = new Date().toISOString();

    if (editingTx) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === editingTx.id
            ? {
                ...item,
                ...formData,
                amount: Number(formData.amount),
                updatedAt: nowISO
              }
            : item
        )
      );
      addAuditLog(
        'แก้ไขรายการ',
        editingTx.id,
        `แก้ไข "${formData.description}" เป็นจำนวน ฿${formatTHB(formData.amount)}`
      );
      showToast('บันทึกการแก้ไขรายการเรียบร้อยแล้ว');
    } else {
      const newId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
      const newTx = {
        id: newId,
        ...formData,
        amount: Number(formData.amount),
        recordedBy: roleObj.userName,
        role: activeRole,
        verified: activeRole === 'ADVISOR',
        createdAt: nowISO,
        updatedAt: nowISO
      };
      setTransactions((prev) => [newTx, ...prev]);
      addAuditLog(
        'เพิ่มรายการ',
        newId,
        `เพิ่ม${formData.type === 'income' ? 'รายรับ' : 'รายจ่าย'} "${
          formData.description
        }" จำนวน ฿${formatTHB(formData.amount)}`
      );
      showToast('บันทึกรายการใหม่สำเร็จ');
    }

    setIsFormOpen(false);
    setEditingTx(null);
  };

  const handleDeleteTransaction = () => {
    if (!deletingTx) return;
    setTransactions((prev) => prev.filter((item) => item.id !== deletingTx.id));
    addAuditLog(
      'ลบ/ยกเลิกรายการ',
      deletingTx.id,
      `ลบรายการ "${deletingTx.description}" จำนวน ฿${formatTHB(deletingTx.amount)}`
    );
    showToast('ลบรายการออกจากระบบแล้ว', 'info');
    setDeletingTx(null);
  };

  const handleToggleVerify = (tx) => {
    if (!canVerify) return;
    const nextStatus = !tx.verified;
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === tx.id ? { ...item, verified: nextStatus } : item
      )
    );
    addAuditLog(
      nextStatus ? 'อนุมัติตรวจสอบ' : 'ยกเลิกการตรวจสอบ',
      tx.id,
      `${nextStatus ? 'ยืนยัน' : 'ยกเลิกยืนยัน'}รายการ "${tx.description}"`
    );
    showToast(
      nextStatus ? 'อนุมัติตรวจสอบรายการแล้ว' : 'เปลี่ยนสถานะเป็นรอตรวจสอบ'
    );
  };

  const handleResetDemoData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setSettings(INITIAL_SETTINGS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    showToast('ล้างข้อมูลทั้งหมดกลับสู่ค่าเริ่มต้น (0.00 บาท) แล้ว');
  };

  const currentRoleInfo = ROLES[activeRole];

  return (
    <div className="min-h-screen bg-[#090A0F] text-white font-sans selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden flex flex-col">
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          animation: marqueeLeft 34s linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight 38s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left, .animate-marquee-right {
            animation: none;
          }
        }
      `}</style>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090A0F]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3">
            {/* โลโก้ตราโรงเรียนมุมซ้ายบน */}
            <button
              onClick={() => setActiveTab('landing')}
              className="flex items-center gap-3 text-left group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-white p-1 border border-white/20 flex items-center justify-center overflow-hidden shadow-md group-hover:scale-105 transition-transform">
                <img
                  src="/school-logo.png"
                  alt="ตราโรงเรียน"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
                  CLASSROOM FUND
                  <span className="hidden sm:inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                    {settings.classroomName.split(' ')[0]}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">
                  ระบบบันทึกและตรวจสอบเงินห้องเรียน
                </div>
              </div>
            </button>

            <div className="flex items-center gap-2 bg-[#11131A] border border-white/10 p-1 rounded-xl">
              <span className="hidden md:inline text-[11px] text-slate-400 pl-2 pr-1">
                บทบาท:
              </span>
              {Object.values(ROLES).map((role) => {
                const isSelected = activeRole === role.id;
                const isLockedAdvisor = role.id === 'ADVISOR' && !isAdvisorUnlocked;
                return (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSwitch(role.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-blue-500 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {role.id === 'ADVISOR' && <ShieldCheck className="w-3.5 h-3.5" />}
                    {role.id === 'TREASURER' && <UserCheck className="w-3.5 h-3.5" />}
                    {role.id === 'STUDENT' && <GraduationCap className="w-3.5 h-3.5" />}
                    <span>{role.label}</span>
                    {isLockedAdvisor && <Lock className="w-3 h-3 opacity-75" />}
                  </button>
                );
              })}
            </div>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto pb-2 no-scrollbar">
            {[
              { id: 'landing', label: 'หน้าแรก', icon: Home },
              { id: 'dashboard', label: 'แดชบอร์ด', icon: LayoutDashboard },
              { id: 'history', label: 'ประวัติรายการ', icon: History },
              { id: 'reports', label: 'รายงานและสถิติ', icon: BarChart3 },
              { id: 'settings', label: 'ตั้งค่าห้องเรียน', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                    active
                      ? 'bg-white/10 text-blue-400 border border-white/10'
                      : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}

            <div className="ml-auto flex items-center gap-2 pl-2">
              <button
                onClick={() => setIsAuditModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white bg-[#11131A] border border-white/10 hover:border-white/20 transition-all whitespace-nowrap"
                title="ดูประวัติการแก้ไขข้อมูล"
              >
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden sm:inline">Audit Log</span>
                <span className="px-1.5 py-0.2 rounded-full bg-white/10 text-[10px] text-slate-300">
                  {auditLogs.length}
                </span>
              </button>

              {canCreateOrEdit && (
                <button
                  onClick={() => {
                    setEditingTx(null);
                    setIsFormOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/20 transition-all whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>เพิ่มรายการ</span>
                </button>
              )}
            </div>
          </nav>
        </div>
      </header>

      <div className="bg-[#11131A] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded-md border font-medium ${currentRoleInfo.badgeColor}`}
            >
              {currentRoleInfo.label}
            </span>
            <span className="text-slate-300 font-medium">
              {currentRoleInfo.userName}
            </span>
            <span className="hidden md:inline text-slate-500">
              • {currentRoleInfo.description}
            </span>
          </div>
          <div className="text-slate-400 flex items-center gap-2">
            <span>{settings.classroomName}</span>
            <span>•</span>
            <span className="text-blue-400">{settings.semester}</span>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'landing' && (
          <LandingView
            summary={summary}
            transactions={transactions}
            settings={settings}
            onGoDashboard={() => setActiveTab('dashboard')}
            onGoHistory={() => setActiveTab('history')}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            summary={summary}
            transactions={transactions}
            settings={settings}
            canCreateOrEdit={canCreateOrEdit}
            canVerify={canVerify}
            onOpenNew={() => {
              setEditingTx(null);
              setIsFormOpen(true);
            }}
            onEdit={(tx) => {
              setEditingTx(tx);
              setIsFormOpen(true);
            }}
            onDelete={(tx) => setDeletingTx(tx)}
            onToggleVerify={handleToggleVerify}
            onViewAll={() => setActiveTab('history')}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            transactions={transactions}
            canCreateOrEdit={canCreateOrEdit}
            canVerify={canVerify}
            onOpenNew={() => {
              setEditingTx(null);
              setIsFormOpen(true);
            }}
            onEdit={(tx) => {
              setEditingTx(tx);
              setIsFormOpen(true);
            }}
            onDelete={(tx) => setDeletingTx(tx)}
            onToggleVerify={handleToggleVerify}
          />
        )}

        {activeTab === 'reports' && (
          <ReportsView
            transactions={transactions}
            summary={summary}
            settings={settings}
            onExportSuccess={() => showToast('ส่งออกไฟล์ CSV เรียบร้อยแล้ว')}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            activeRole={activeRole}
            onSaveSettings={(updated) => {
              setSettings(updated);
              addAuditLog(
                'แก้ไขตั้งค่าห้องเรียน',
                'SETTINGS',
                `อัปเดตข้อมูลห้องเรียน "${updated.classroomName}" (${updated.semester})`
              );
              showToast('บันทึกการตั้งค่าห้องเรียนเรียบร้อยแล้ว');
            }}
            onResetDemo={handleResetDemoData}
          />
        )}
      </main>

      <footer className="border-t border-white/10 bg-[#090A0F] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-400 shrink-0" />
            <span>
              หมายเหตุ: ยอดเงินเริ่มต้นทั้งหมดเริ่มที่ 0.00 บาท และจะอัปเดตเมื่อมีการบันทึกรายการจริง
            </span>
          </div>
          <div>Classroom Fund • ภาษาไทย (THB) • รองรับมือถือ & iPad</div>
        </div>
      </footer>

      {/* Modal ยืนยันรหัสผ่านครูที่ปรึกษา */}
      {isAdvisorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#11131A] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-blue-400 font-bold">
                <Lock className="w-5 h-5" />
                <span>เข้าสู่ระบบครูที่ปรึกษา</span>
              </div>
              <button
                onClick={() => setIsAdvisorModalOpen(false)}
                className="p-1 rounded-lg bg-white/5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              กรุณากรอกรหัสผ่าน PIN เพื่อเข้าใช้งานสิทธิ์ของ <strong className="text-white">ครูที่ปรึกษา</strong>
              <br />
              <span className="text-slate-500">(รหัสเริ่มต้นคือ 9999 สามารถเปลี่ยนได้ในหน้าตั้งค่า)</span>
            </p>
            <form onSubmit={handleVerifyAdvisorPin} className="space-y-4">
              <input
                type="password"
                maxLength={6}
                autoFocus
                value={advisorPinInput}
                onChange={(e) => setAdvisorPinInput(e.target.value)}
                placeholder="กรอกรหัส PIN..."
                className="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/15 text-center text-xl tracking-[0.4em] font-bold text-white focus:outline-none focus:border-blue-500"
              />
              {advisorPinError && (
                <p className="text-xs text-rose-400 text-center">{advisorPinError}</p>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAdvisorModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-semibold shadow-lg shadow-blue-500/20"
                >
                  ยืนยันรหัสผ่าน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isFormOpen && (
        <TransactionFormModal
          initialData={editingTx}
          activeRole={activeRole}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTx(null);
          }}
          onSave={handleSaveTransaction}
        />
      )}

      {deletingTx && (
        <DeleteConfirmModal
          transaction={deletingTx}
          onClose={() => setDeletingTx(null)}
          onConfirm={handleDeleteTransaction}
        />
      )}

      {isAuditModalOpen && (
        <AuditLogModal
          logs={auditLogs}
          onClose={() => setIsAuditModalOpen(false)}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#161923] border border-white/15 shadow-2xl text-sm text-white animate-fade-in">
          <CheckCircle2
            className={`w-4 h-4 shrink-0 ${
              toast.type === 'info' ? 'text-blue-400' : 'text-emerald-400'
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. LANDING PAGE VIEW
// ============================================================================

function LandingView({ summary, transactions, settings, onGoDashboard, onGoHistory }) {
  const features = [
    {
      num: '01',
      title: 'บันทึกรายรับ-รายจ่าย',
      desc: 'บันทึกข้อมูลครบถ้วนทั้งวันที่ หมวดหมู่ รายละเอียด จำนวนเงิน ผู้บันทึก และหมายเหตุ พร้อมตรวจสอบความถูกต้อง'
    },
    {
      num: '02',
      title: 'คำนวณยอดคงเหลืออัตโนมัติ',
      desc: 'ระบบสรุปยอดเงินคงเหลือสุทธิจากผลรวมรายรับลบรายจ่ายทันทีแบบเรียลไทม์ ลดความผิดพลาดจากการคำนวณมือ'
    },
    {
      num: '03',
      title: 'แยกสิทธิ์ตามบทบาทชัดเจน',
      desc: 'รองรับบทบาทครูที่ปรึกษา เหรัญญิก และนักเรียน จำกัดสิทธิ์การแก้ไขและบันทึกประวัติการเปลี่ยนแปลงทุกครั้ง'
    },
    {
      num: '04',
      title: 'รายงานและกราฟสรุปผล',
      desc: 'แสดงผลสรุปรายวัน รายเดือน และรายภาคเรียน พร้อมกราฟเปรียบเทียบสัดส่วนและส่งออกไฟล์ CSV ได้ทันที'
    },
    {
      num: '05',
      title: 'ค้นหาและกรองประวัติรวดเร็ว',
      desc: 'ตรวจสอบรายการย้อนหลังได้ง่ายด้วยระบบค้นหาตามคำสำคัญ กรองตามประเภท หมวดหมู่ และช่วงวันที่ต้องการ'
    },
    {
      num: '06',
      title: 'รองรับมือถือและ iPad เต็มรูปแบบ',
      desc: 'ออกแบบหน้าจอแบบ Responsive ปรับการแสดงผลอัตโนมัติทั้งแนวตั้งและแนวนอน ใช้งานสะดวกทุกที่ทุกเวลา'
    }
  ];

  return (
    <div className="space-y-16 py-4">
      <section className="text-center max-w-4xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-widest uppercase">
          CLASSROOM FUND
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          บริหารจัดการเงินกองกลางห้องเรียน
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400 mt-1">
            โปร่งใส ตรวจสอบได้ทุกบาท
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          บันทึกรายรับ–รายจ่าย • คำนวณยอดคงเหลืออัตโนมัติ • แยกสิทธิ์ครู เหรัญญิก และนักเรียน
          สำหรับห้องเรียน {settings.classroomName}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onGoDashboard}
            className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
          >
            <span>เข้าสู่แดชบอร์ดจัดการเงิน</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            onClick={onGoHistory}
            className="px-6 py-3 rounded-xl bg-[#11131A] hover:bg-white/5 text-slate-200 border border-white/10 font-medium text-sm transition-all"
          >
            ดูประวัติรายการรับ–จ่าย
          </button>
        </div>
      </section>

      <TiltedGridHero onStart={onGoDashboard} />

      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            ฟีเจอร์หลักสำหรับระบบการเงินห้องเรียน
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            ออกแบบมาเพื่อลดภาระงานเหรัญญิกและสร้างความเชื่อมั่นให้สมาชิกทุกคนในห้อง
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {features.map((item) => (
            <div
              key={item.num}
              className="group rounded-2xl border border-white/10 bg-[#11131A]/80 p-6 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#141722]"
            >
              <div className="text-sm font-mono font-semibold text-blue-400 mb-3">
                {item.num}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6 pt-2">
        <div className="text-center space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            สรุปยอดและรายการเคลื่อนไหว (รองรับมือถือ & iPad)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            ข้อมูลอัปเดตแบบเรียลไทม์ตามรายการจริงในระบบ
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 max-w-5xl mx-auto">
          <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-[#11131A] p-6 sm:p-7 flex flex-col justify-between shadow-xl">
            <div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                ยอดเงินคงเหลือสุทธิ (THB)
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
                ฿ {formatTHB(summary.balance)}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">รายรับสะสม</span>
                <span className="font-semibold text-emerald-400">
                  +฿{formatTHB(summary.totalIncome)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">รายจ่ายสะสม</span>
                <span className="font-semibold text-rose-400">
                  -฿{formatTHB(summary.totalExpense)}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-white/15 bg-[#11131A] p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-semibold text-white">
                รายการเคลื่อนไหวล่าสุด
              </div>
              <button
                onClick={onGoDashboard}
                className="text-xs text-blue-400 hover:text-blue-300 font-medium"
              >
                จัดการทั้งหมด →
              </button>
            </div>

            <div className="space-y-3">
              {transactions.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  ยังไม่มีรายการเคลื่อนไหว (เริ่มต้นที่ ฿0.00)
                </div>
              ) : (
                transactions.slice(0, 4).map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between gap-3 py-2 border-b border-white/5 last:border-0"
                  >
                    <div className="min-w-0">
                      <div className="text-sm text-slate-200 truncate">
                        {tx.description}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {formatDateTH(tx.date)} • {tx.category}
                      </div>
                    </div>
                    <div
                      className={`text-sm font-semibold whitespace-nowrap ${
                        tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatTHB(tx.amount)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 6. DASHBOARD VIEW
// ============================================================================

function DashboardView({
  summary,
  transactions,
  settings,
  canCreateOrEdit,
  canVerify,
  onOpenNew,
  onEdit,
  onDelete,
  onToggleVerify,
  onViewAll
}) {
  const verifiedCount = transactions.filter((t) => t.verified).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            แดชบอร์ดสรุปยอดเงินห้องเรียน
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            {settings.classroomName} • {settings.semester}
          </p>
        </div>

        {canCreateOrEdit && (
          <button
            onClick={onOpenNew}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>บันทึกรายรับ / รายจ่าย</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-[#141A29] to-[#11131A] p-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-blue-300">
              ยอดเงินคงเหลือสุทธิ
            </span>
            <div className="p-2 rounded-xl bg-blue-500/15 text-blue-400">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
            ฿ {formatTHB(summary.balance)}
          </div>
          <div className="mt-3 text-xs text-slate-400 flex items-center justify-between">
            <span>ตรวจสอบแล้ว {verifiedCount}/{transactions.length} รายการ</span>
            <span className="text-blue-400">THB</span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#11131A] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              รายรับรวม (เดือนนี้ / สะสม)
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mt-3">
            +฿ {formatTHB(summary.monthIncome)}
          </div>
          <div className="mt-3 text-xs text-slate-400">
            รายรับสะสมทั้งหมด: ฿{formatTHB(summary.totalIncome)}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#11131A] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              รายจ่ายรวม (เดือนนี้ / สะสม)
            </span>
            <div className="p-2 rounded-xl bg-rose-500/15 text-rose-400">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-rose-400 mt-3">
            -฿ {formatTHB(summary.monthExpense)}
          </div>
          <div className="mt-3 text-xs text-slate-400">
            รายจ่ายสะสมทั้งหมด: ฿{formatTHB(summary.totalExpense)}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#11131A] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              รายการธุรกรรมล่าสุด
            </h2>
            <p className="text-xs text-slate-400">
              แสดง 6 รายการล่าสุดพร้อมสถานะการตรวจสอบ
            </p>
          </div>
          <button
            onClick={onViewAll}
            className="text-xs font-medium text-blue-400 hover:text-blue-300 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20"
          >
            ดูทั้งหมด ({transactions.length})
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="text-slate-400 text-sm">ยังไม่มีรายการธุรกรรมในระบบ (เริ่มต้นที่ ฿0.00)</p>
            {canCreateOrEdit && (
              <button
                onClick={onOpenNew}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30 text-xs font-medium hover:bg-blue-500/25"
              >
                <Plus className="w-3.5 h-3.5" /> บันทึกรายการแรกของห้อง
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {transactions.slice(0, 6).map((tx) => (
              <div
                key={tx.id}
                className="p-4 sm:px-6 hover:bg-white/[0.02] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`mt-0.5 p-2 rounded-xl shrink-0 ${
                      tx.type === 'income'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {tx.type === 'income' ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-white truncate">
                        {tx.description}
                      </span>
                      {tx.verified ? (
                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/25">
                          <Check className="w-2.5 h-2.5" /> ครูตรวจแล้ว
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          รอตรวจสอบ
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{formatDateTH(tx.date)}</span>
                      <span>•</span>
                      <span className="text-slate-300">{tx.category}</span>
                      <span>•</span>
                      <span>บันทึกโดย {tx.recordedBy}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-11 sm:pl-0">
                  <div
                    className={`text-base font-bold whitespace-nowrap ${
                      tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {tx.type === 'income' ? '+฿' : '-฿'}
                    {formatTHB(tx.amount)}
                  </div>

                  <div className="flex items-center gap-1">
                    {canVerify && (
                      <button
                        onClick={() => onToggleVerify(tx)}
                        className={`p-2 rounded-lg border text-xs transition-colors ${
                          tx.verified
                            ? 'border-blue-500/30 bg-blue-500/15 text-blue-400'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                        }`}
                        title={
                          tx.verified ? 'ยกเลิกการอนุมัติ' : 'อนุมัติตรวจสอบรายการ'
                        }
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    )}

                    {canCreateOrEdit && (
                      <>
                        <button
                          onClick={() => onEdit(tx)}
                          className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-blue-400 hover:border-blue-500/30 transition-colors"
                          title="แก้ไขรายการ"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(tx)}
                          className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-rose-400 hover:border-rose-500/30 transition-colors"
                          title="ลบรายการ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 7. TRANSACTIONS HISTORY VIEW
// ============================================================================

function HistoryView({
  transactions,
  canCreateOrEdit,
  canVerify,
  onOpenNew,
  onEdit,
  onDelete,
  onToggleVerify
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const allCategories = [...CATEGORIES.income, ...CATEGORIES.expense];

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      if (filterType !== 'all' && tx.type !== filterType) return false;
      if (filterCategory !== 'all' && tx.category !== filterCategory)
        return false;
      if (dateFrom && tx.date < dateFrom) return false;
      if (dateTo && tx.date > dateTo) return false;

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchDesc = tx.description.toLowerCase().includes(q);
        const matchNote = (tx.note || '').toLowerCase().includes(q);
        const matchUser = tx.recordedBy.toLowerCase().includes(q);
        const matchId = tx.id.toLowerCase().includes(q);
        if (!matchDesc && !matchNote && !matchUser && !matchId) return false;
      }
      return true;
    });
  }, [transactions, filterType, filterCategory, dateFrom, dateTo, searchQuery]);

  const filteredTotals = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, tx) => {
        if (tx.type === 'income') acc.income += Number(tx.amount);
        else acc.expense += Number(tx.amount);
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }, [filteredTransactions]);

  const resetFilters = () => {
    setSearchQuery('');
    setFilterType('all');
    setFilterCategory('all');
    setDateFrom('');
    setDateTo('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            ประวัติรายการรับ–จ่ายทั้งหมด
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            ค้นหา กรองตามช่วงวันที่ ประเภท และหมวดหมู่ได้ทันที
          </p>
        </div>

        {canCreateOrEdit && (
          <button
            onClick={onOpenNew}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่มรายการใหม่</span>
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#11131A] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหารายละเอียด, ผู้บันทึก, หมายเหตุ..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">ประเภท: ทั้งหมด</option>
              <option value="income">เฉพาะรายรับ (+)</option>
              <option value="expense">เฉพาะรายจ่าย (-)</option>
            </select>
          </div>

          <div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">หมวดหมู่: ทั้งหมด</option>
              {allCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={resetFilters}
            className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>ล้างตัวกรอง</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-blue-400" /> ช่วงวันที่:
            </span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#090A0F] border border-white/10 text-slate-200 focus:outline-none focus:border-blue-500"
            />
            <span className="text-slate-500">ถึง</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#090A0F] border border-white/10 text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">
              พบ <strong className="text-white">{filteredTransactions.length}</strong> รายการ
            </span>
            <span className="text-emerald-400 font-medium">
              รายรับ: +฿{formatTHB(filteredTotals.income)}
            </span>
            <span className="text-rose-400 font-medium">
              รายจ่าย: -฿{formatTHB(filteredTotals.expense)}
            </span>
          </div>
        </div>
      </div>

      <div className="hidden md:block rounded-2xl border border-white/10 bg-[#11131A] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02] text-xs text-slate-400">
                <th className="py-3.5 px-4 font-medium">วันที่ / รหัส</th>
                <th className="py-3.5 px-4 font-medium">รายการ / หมายเหตุ</th>
                <th className="py-3.5 px-4 font-medium">หมวดหมู่</th>
                <th className="py-3.5 px-4 font-medium">ผู้บันทึก</th>
                <th className="py-3.5 px-4 font-medium text-right">จำนวนเงิน (THB)</th>
                <th className="py-3.5 px-4 font-medium text-center">สถานะ</th>
                {(canCreateOrEdit || canVerify) && (
                  <th className="py-3.5 px-4 font-medium text-right">จัดการ</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    ยังไม่มีรายการในระบบ (เริ่มต้นที่ ฿0.00)
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-slate-200 font-medium">
                        {formatDateTH(tx.date)}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">
                        {tx.id}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="text-white font-medium">
                        {tx.description}
                      </div>
                      {tx.note && (
                        <div className="text-xs text-slate-400 mt-0.5 truncate">
                          หมายเหตุ: {tx.note}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-300">
                      {tx.recordedBy}
                    </td>
                    <td
                      className={`py-3.5 px-4 whitespace-nowrap text-right font-bold ${
                        tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {tx.type === 'income' ? '+฿' : '-฿'}
                      {formatTHB(tx.amount)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-center">
                      {tx.verified ? (
                        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/25">
                          <Check className="w-3 h-3" /> ตรวจแล้ว
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          รอตรวจ
                        </span>
                      )}
                    </td>
                    {(canCreateOrEdit || canVerify) && (
                      <td className="py-3.5 px-4 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {canVerify && (
                            <button
                              onClick={() => onToggleVerify(tx)}
                              className={`p-1.5 rounded-lg border transition-colors ${
                                tx.verified
                                  ? 'border-blue-500/30 bg-blue-500/15 text-blue-400'
                                  : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                              }`}
                              title="อนุมัติ/ยกเลิกตรวจสอบ"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          )}
                          {canCreateOrEdit && (
                            <>
                              <button
                                onClick={() => onEdit(tx)}
                                className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-blue-400"
                                title="แก้ไข"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => onDelete(tx)}
                                className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-rose-400"
                                title="ลบ"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#11131A] p-8 text-center text-sm text-slate-400">
            ยังไม่มีรายการในระบบ (เริ่มต้นที่ ฿0.00)
          </div>
        ) : (
          filteredTransactions.map((tx) => (
            <div
              key={tx.id}
              className="rounded-2xl border border-white/10 bg-[#11131A] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono text-slate-500">
                    {tx.id} • {formatDateTH(tx.date)}
                  </span>
                  <h3 className="text-sm font-semibold text-white mt-0.5">
                    {tx.description}
                  </h3>
                </div>
                <div
                  className={`text-base font-bold whitespace-nowrap ${
                    tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {tx.type === 'income' ? '+฿' : '-฿'}
                  {formatTHB(tx.amount)}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300">
                  {tx.category}
                </span>
                {tx.verified ? (
                  <span className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-400">
                    ครูตรวจแล้ว
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300">
                    รอตรวจสอบ
                  </span>
                )}
              </div>

              {tx.note && (
                <div className="text-xs text-slate-400 bg-white/[0.02] p-2 rounded-lg">
                  หมายเหตุ: {tx.note}
                </div>
              )}

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                <span>โดย {tx.recordedBy}</span>
                <div className="flex items-center gap-2">
                  {canVerify && (
                    <button
                      onClick={() => onToggleVerify(tx)}
                      className="px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-400 font-medium"
                    >
                      {tx.verified ? 'ยกเลิกตรวจ' : 'อนุมัติ'}
                    </button>
                  )}
                  {canCreateOrEdit && (
                    <>
                      <button
                        onClick={() => onEdit(tx)}
                        className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-200"
                      >
                        แก้ไข
                      </button>
                      <button
                        onClick={() => onDelete(tx)}
                        className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-400"
                      >
                        ลบ
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 8. REPORTS & ANALYTICS VIEW
// ============================================================================

function ReportsView({ transactions, summary, settings, onExportSuccess }) {
  const [period, setPeriod] = useState('daily');

  const chartData = useMemo(() => {
    const map = new Map();

    transactions.forEach((tx) => {
      let key = tx.date;
      let label = formatDateTH(tx.date);

      if (period === 'monthly') {
        key = tx.date.slice(0, 7);
        const [y, m] = key.split('-');
        label = `เดือน ${m}/${parseInt(y, 10) + 543}`;
      } else if (period === 'semester') {
        key = settings.semester;
        label = settings.semester;
      }

      if (!map.has(key)) {
        map.set(key, { key, label, income: 0, expense: 0 });
      }
      const entry = map.get(key);
      if (tx.type === 'income') entry.income += Number(tx.amount);
      else entry.expense += Number(tx.amount);
    });

    return Array.from(map.values()).sort((a, b) => a.key.localeCompare(b.key));
  }, [transactions, period, settings.semester]);

  const maxBarValue = useMemo(() => {
    let max = 100;
    chartData.forEach((d) => {
      if (d.income > max) max = d.income;
      if (d.expense > max) max = d.expense;
    });
    return max;
  }, [chartData]);

  const expenseByCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + Number(t.amount);
      });
    return Object.entries(map)
      .map(([name, value]) => ({
        name,
        value,
        percent:
          summary.totalExpense > 0
            ? Math.round((value / summary.totalExpense) * 100)
            : 0
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions, summary.totalExpense]);

  const handleExportCSV = () => {
    const headers = [
      'รหัสรายการ',
      'วันที่',
      'ประเภท',
      'หมวดหมู่',
      'รายละเอียด',
      'จำนวนเงิน (THB)',
      'ผู้บันทึก',
      'สถานะตรวจสอบ',
      'หมายเหตุ'
    ];

    const rows = transactions.map((tx) => [
      tx.id,
      tx.date,
      tx.type === 'income' ? 'รายรับ' : 'รายจ่าย',
      `"${tx.category.replace(/"/g, '""')}"`,
      `"${tx.description.replace(/"/g, '""')}"`,
      tx.type === 'income' ? tx.amount : -tx.amount,
      `"${tx.recordedBy.replace(/"/g, '""')}"`,
      tx.verified ? 'ตรวจสอบแล้ว' : 'รอตรวจสอบ',
      `"${(tx.note || '').replace(/"/g, '""')}"`
    ]);

    const csvContent =
      '\uFEFF' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Classroom_Fund_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onExportSuccess();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">รายงานและสถิติการเงิน</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            วิเคราะห์เปรียบเทียบรายรับ–รายจ่าย และดาวน์โหลดรายงานสรุปผล
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 text-sm font-semibold transition-all"
        >
          <Download className="w-4 h-4" />
          <span>ส่งออกไฟล์ CSV (Excel)</span>
        </button>
      </div>

      <div className="inline-flex p-1 rounded-xl bg-[#11131A] border border-white/10">
        {[
          { id: 'daily', label: 'สรุปรายวัน' },
          { id: 'monthly', label: 'สรุปรายเดือน' },
          { id: 'semester', label: 'สรุปรายภาคเรียน' }
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setPeriod(p.id)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              period === p.id
                ? 'bg-blue-500 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#11131A] p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                กราฟเปรียบเทียบรายรับ vs รายจ่าย
              </h2>
              <p className="text-xs text-slate-400">หน่วย: บาท (THB)</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" /> รายรับ
              </span>
              <span className="flex items-center gap-1.5 text-rose-400">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-400" /> รายจ่าย
              </span>
            </div>
          </div>

          {chartData.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-sm text-slate-500">
              ยังไม่มีข้อมูลสำหรับแสดงกราฟ (เริ่มต้นที่ ฿0.00)
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              {chartData.map((item) => {
                const incWidth = Math.round((item.income / maxBarValue) * 100);
                const expWidth = Math.round((item.expense / maxBarValue) * 100);
                return (
                  <div key={item.key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-300">
                        {item.label}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-emerald-400">
                          +฿{formatTHB(item.income)}
                        </span>
                        <span className="text-rose-400">
                          -฿{formatTHB(item.expense)}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1 bg-[#090A0F] p-2 rounded-xl border border-white/5">
                      <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(incWidth, item.income > 0 ? 4 : 0)}%` }}
                        />
                      </div>
                      <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-rose-400 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(expWidth, item.expense > 0 ? 4 : 0)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#11131A] p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-white">
              สัดส่วนรายจ่ายตามหมวดหมู่
            </h2>
            <p className="text-xs text-slate-400">
              รายจ่ายรวมทั้งหมด ฿{formatTHB(summary.totalExpense)}
            </p>
          </div>

          {expenseByCategory.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-sm text-slate-500">
              ยังไม่มีข้อมูลรายจ่าย
            </div>
          ) : (
            <div className="space-y-4">
              {expenseByCategory.map((cat, idx) => {
                const colors = [
                  'bg-blue-400',
                  'bg-rose-400',
                  'bg-amber-400',
                  'bg-purple-400',
                  'bg-teal-400'
                ];
                const barColor = colors[idx % colors.length];
                return (
                  <div key={cat.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-medium">
                        {cat.name}
                      </span>
                      <span className="text-slate-400">
                        ฿{formatTHB(cat.value)} ({cat.percent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${barColor} rounded-full transition-all duration-500`}
                        style={{ width: `${cat.percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="pt-4 border-t border-white/10">
            <div className="rounded-xl bg-[#090A0F] border border-white/10 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-400">คงเหลือสุทธิ</div>
                <div className="text-lg font-bold text-blue-400 mt-0.5">
                  ฿ {formatTHB(summary.balance)}
                </div>
              </div>
              <PieChart className="w-6 h-6 text-blue-400/70" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. SETTINGS VIEW
// ============================================================================

function SettingsView({ settings, activeRole, onSaveSettings, onResetDemo }) {
  const [form, setForm] = useState(settings);
  const canEditSettings = activeRole === 'ADVISOR' || activeRole === 'TREASURER';

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canEditSettings) return;
    onSaveSettings(form);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">ตั้งค่าห้องเรียนและสิทธิ์</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          กำหนดรายละเอียดห้องเรียน ภาคเรียนปัจจุบัน รหัสผ่านครูที่ปรึกษา และตรวจสอบรายชื่อผู้ใช้งาน
        </p>
      </div>

      {!canEditSettings && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-center gap-3 text-xs text-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            คุณกำลังใช้งานในบทบาท "นักเรียน" จึงสามารถดูข้อมูลตั้งค่าได้เท่านั้น (เปลี่ยนบทบาทด้านบนเพื่อแก้ไข)
          </span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#11131A] p-6 space-y-5"
      >
        <h2 className="text-base font-semibold text-white border-b border-white/10 pb-3">
          ข้อมูลทั่วไปของห้องเรียน & รหัสความปลอดภัย
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              ชื่อห้องเรียน / แผนการเรียน
            </label>
            <input
              type="text"
              disabled={!canEditSettings}
              value={form.classroomName}
              onChange={(e) =>
                setForm({ ...form, classroomName: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white disabled:opacity-60 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              ภาคเรียนปัจจุบัน
            </label>
            <input
              type="text"
              disabled={!canEditSettings}
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white disabled:opacity-60 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              ยอดเก็บเงินรายสัปดาห์เป้าหมาย (บาท/คน)
            </label>
            <input
              type="number"
              min="1"
              disabled={!canEditSettings}
              value={form.weeklyTarget}
              onChange={(e) =>
                setForm({ ...form, weeklyTarget: Number(e.target.value) })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white disabled:opacity-60 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              จำนวนนักเรียนทั้งหมด (คน)
            </label>
            <input
              type="number"
              min="1"
              disabled={!canEditSettings}
              value={form.totalStudents}
              onChange={(e) =>
                setForm({ ...form, totalStudents: Number(e.target.value) })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white disabled:opacity-60 focus:outline-none focus:border-blue-500"
            />
          </div>

          {activeRole === 'ADVISOR' && (
            <div className="sm:col-span-2 pt-2 border-t border-white/10">
              <label className="block text-xs font-medium text-blue-300 mb-1.5">
                รหัสผ่าน PIN สำหรับเข้าสู่บทบาท "ครูที่ปรึกษา"
              </label>
              <input
                type="text"
                maxLength={6}
                value={form.advisorPin || '9999'}
                onChange={(e) =>
                  setForm({ ...form, advisorPin: e.target.value })
                }
                className="w-full sm:w-1/2 px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-blue-500/30 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          )}
        </div>

        {canEditSettings && (
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold transition-all"
            >
              บันทึกการเปลี่ยนแปลง
            </button>
          </div>
        )}
      </form>

      <div className="rounded-2xl border border-white/10 bg-[#11131A] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            รายชื่อผู้ใช้งานและสิทธิ์การเข้าถึง
          </h2>
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
            <span>ล้างข้อมูลทั้งหมด (Reset to 0)</span>
          </button>
        </div>

        <div className="divide-y divide-white/5">
          {settings.users.map((u) => {
            const roleMeta = ROLES[u.role];
            return (
              <div
                key={u.id}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-medium text-white">{u.name}</div>
                  <div className="text-xs text-slate-400">
                    {roleMeta.description}
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg border text-xs font-medium whitespace-nowrap ${roleMeta.badgeColor}`}
                >
                  {roleMeta.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. MODALS
// ============================================================================

function TransactionFormModal({ initialData, activeRole, onClose, onSave }) {
  const [type, setType] = useState(initialData?.type || 'income');
  const [category, setCategory] = useState(
    initialData?.category || CATEGORIES.income[0]
  );
  const [date, setDate] = useState(
    initialData?.date || new Date().toISOString().slice(0, 10)
  );
  const [amount, setAmount] = useState(initialData?.amount || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [note, setNote] = useState(initialData?.note || '');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const numAmount = parseFloat(amount);
    if (!date) {
      setError('กรุณาระบุวันที่ทำรายการ');
      return;
    }
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('กรุณาระบุจำนวนเงินที่มากกว่า 0 บาท');
      return;
    }
    if (!description.trim()) {
      setError('กรุณาระบุรายละเอียดรายการ');
      return;
    }

    setError('');
    setIsSubmitting(true);
    onSave({
      type,
      category,
      date,
      amount: numAmount,
      description: description.trim(),
      note: note.trim()
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#11131A] p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div>
            <h3 className="text-lg font-bold text-white">
              {initialData ? 'แก้ไขรายการธุรกรรม' : 'บันทึกรายการใหม่'}
            </h3>
            <p className="text-xs text-slate-400">
              ผู้บันทึก: {ROLES[activeRole].userName} ({ROLES[activeRole].label})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/5 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#090A0F] border border-white/10">
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                type === 'income'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              + รายรับ (Income)
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                type === 'expense'
                  ? 'bg-rose-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              - รายจ่าย (Expense)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                หมวดหมู่ *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                {CATEGORIES[type].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                วันที่ทำรายการ *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              จำนวนเงิน (บาท THB) *
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-lg font-bold text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              รายละเอียดรายการ *
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="เช่น เก็บเงินห้องสัปดาห์ที่ 1 หรือ ซื้อกระดาษ A4"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              หมายเหตุ / หลักฐานอ้างอิง (ถ้ามี)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="ระบุเลขที่ใบเสร็จ หรือรายละเอียดเพิ่มเติม..."
              className="w-full px-3.5 py-2 rounded-xl bg-[#090A0F] border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-slate-300"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 disabled:opacity-50"
            >
              {initialData ? 'บันทึกการแก้ไข' : 'ยืนยันบันทึกรายการ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteConfirmModal({ transaction, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#11131A] p-6 shadow-2xl space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
          <Trash2 className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">ยืนยันการลบรายการ</h3>
          <p className="text-xs text-slate-400 mt-1">
            คุณต้องการลบรายการ "{transaction.description}" จำนวน{' '}
            <span className="text-white font-semibold">
              ฿{formatTHB(transaction.amount)}
            </span>{' '}
            ใช่หรือไม่? การกระทำนี้จะถูกบันทึกในประวัติการแก้ไข (Audit Log)
          </p>
        </div>
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-slate-300"
          >
            ยกเลิก
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-semibold"
          >
            ยืนยันการลบ
          </button>
        </div>
      </div>
    </div>
  );
}

function AuditLogModal({ logs, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#11131A] p-6 shadow-2xl flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <div>
              <h3 className="text-base font-bold text-white">
                ประวัติการแก้ไขและตรวจสอบข้อมูล (Audit Log)
              </h3>
              <p className="text-xs text-slate-400">
                บันทึกทุกความเคลื่อนไหวเพื่อความโปร่งใสในห้องเรียน
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/5 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto divide-y divide-white/5 my-2 pr-1">
          {logs.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              ยังไม่มีประวัติการแก้ไข
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="py-3.5 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-blue-400">
                    {log.action} ({log.targetId})
                  </span>
                  <span className="text-slate-500 font-mono">
                    {log.timestamp}
                  </span>
                </div>
                <div className="text-sm text-slate-200">{log.detail}</div>
                <div className="text-[11px] text-slate-400">
                  ผู้ดำเนินการ: {log.actor}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}