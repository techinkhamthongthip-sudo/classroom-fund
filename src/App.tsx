import React, { useState, useEffect, useMemo } from 'react';
import {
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
  X,
  BarChart3,
  Users,
  Lock
} from 'lucide-react';

const ROLES = {
  ADVISOR: {
    id: 'ADVISOR',
    label: 'ครูที่ปรึกษา',
    userName: 'อ.สมชาย ใจดี',
    badgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30'
  },
  TREASURER: {
    id: 'TREASURER',
    label: 'เหรัญญิก',
    userName: 'น.ส.ณัฐธิดา รักเรียน',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
  },
  STUDENT: {
    id: 'STUDENT',
    label: 'นักเรียน',
    userName: 'นายธนกฤต มุ่งมั่น',
    badgeColor: 'bg-slate-500/15 text-slate-300 border-slate-500/30'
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

const INITIAL_MEMBERS = Array.from({ length: 31 }, (_, i) => {
  const num = i + 1;
  return {
    id: `M-${num}`,
    number: num,
    name: `นักเรียนเลขที่ ${num}`,
    role: num === 1 ? 'เหรัญญิก' : 'สมาชิก',
    avatar: `/${num}.jpg`,
    paidWeeks: 4,
    status: 'ปกติ'
  };
});

const INITIAL_TRANSACTIONS = [
  {
    id: 'TX-1001',
    date: '2026-12-01',
    type: 'income',
    category: 'เก็บเงินห้องรายสัปดาห์',
    description: 'เก็บเงินห้องสัปดาห์ที่ 1 (31 คน x 20 บาท)',
    amount: 620,
    recordedBy: 'น.ส.ณัฐธิดา รักเรียน',
    verified: true,
    note: 'ครบทุกคน'
  }
];

const INITIAL_SETTINGS = {
  classroomName: 'ม.5/2 (แผนการเรียนวิทย์-คณิต)',
  semester: 'ภาคเรียนที่ 2/2569',
  weeklyTarget: 20,
  advisorPin: '9999'
};

const formatTHB = (amount: number) => {
  return new Intl.NumberFormat('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount || 0);
};

const formatDateTH = (dateStr: string) => {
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

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeRole, setActiveRole] = useState<'ADVISOR' | 'TREASURER' | 'STUDENT'>('STUDENT');
  const [isAdvisorUnlocked, setIsAdvisorUnlocked] = useState(false);
  const [isAdvisorModalOpen, setIsAdvisorModalOpen] = useState(false);
  const [advisorPinInput, setAdvisorPinInput] = useState('');
  const [advisorPinError, setAdvisorPinError] = useState('');

  const [transactions, setTransactions] = useState<any[]>(() => {
    const saved = localStorage.getItem('cf_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [members, setMembers] = useState<any[]>(() => {
    const saved = localStorage.getItem('cf_members');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  const [settings] = useState(INITIAL_SETTINGS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('cf_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('cf_members', JSON.stringify(members));
  }, [members]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleRoleSwitch = (roleId: 'ADVISOR' | 'TREASURER' | 'STUDENT') => {
    if (roleId === 'ADVISOR' && !isAdvisorUnlocked) {
      setAdvisorPinInput('');
      setAdvisorPinError('');
      setIsAdvisorModalOpen(true);
      return;
    }
    setActiveRole(roleId);
    showToast(`เปลี่ยนบทบาทเป็น "${ROLES[roleId].label}"`);
  };

  const handleVerifyAdvisorPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (advisorPinInput === settings.advisorPin) {
      setIsAdvisorUnlocked(true);
      setActiveRole('ADVISOR');
      setIsAdvisorModalOpen(false);
      showToast('เข้าสู่บทบาท "ครูที่ปรึกษา" สำเร็จ');
    } else {
      setAdvisorPinError('รหัสผ่านไม่ถูกต้อง (ค่าเริ่มต้น 9999)');
    }
  };

  const summary = useMemo(() => {
    let totalIncome = 0;
    let totalExpense = 0;
    transactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') totalIncome += amt;
      else totalExpense += amt;
    });
    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    };
  }, [transactions]);

  const canCreateOrEdit = activeRole === 'TREASURER' || activeRole === 'ADVISOR';
  const canVerify = activeRole === 'ADVISOR';

  const handleSaveTransaction = (formData: any) => {
    const roleObj = ROLES[activeRole];
    if (editingTx) {
      setTransactions((prev) =>
        prev.map((item) => (item.id === editingTx.id ? { ...item, ...formData } : item))
      );
      showToast('แก้ไขรายการเรียบร้อยแล้ว');
    } else {
      const newTx = {
        id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
        ...formData,
        recordedBy: roleObj.userName,
        verified: activeRole === 'ADVISOR'
      };
      setTransactions((prev) => [newTx, ...prev]);
      showToast('บันทึกรายการใหม่สำเร็จ');
    }
    setIsFormOpen(false);
    setEditingTx(null);
  };

  const handleDeleteTransaction = (id: string) => {
    if (!window.confirm('ต้องการลบรายการนี้ใช่หรือไม่?')) return;
    setTransactions((prev) => prev.filter((item) => item.id !== id));
    showToast('ลบรายการเรียบร้อยแล้ว');
  };

  const handleToggleVerify = (id: string) => {
    if (!canVerify) return;
    setTransactions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, verified: !item.verified } : item))
    );
    showToast('อัปเดตสถานะการตรวจสอบแล้ว');
  };

  const handleUpdateMemberName = (id: string, newName: string) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, name: newName } : m)));
  };

  const handleExportCSV = () => {
    const headers = ['รหัส,วันที่,ประเภท,หมวดหมู่,รายละเอียด,จำนวนเงิน,ผู้บันทึก,สถานะ'];
    const rows = transactions.map(
      (t) =>
        `${t.id},${t.date},${t.type === 'income' ? 'รายรับ' : 'รายจ่าย'},"${t.category}","${t.description}",${t.amount},"${t.recordedBy}",${t.verified ? 'ตรวจแล้ว' : 'รอตรวจ'}`
    );
    const csvContent = '\uFEFF' + [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `classroom-fund-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast('ส่งออกไฟล์ CSV สำเร็จ');
  };

  const currentRoleInfo = ROLES[activeRole];

  return (
    <div className="min-h-screen bg-[#090A0F] text-white font-sans flex flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090A0F]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center overflow-hidden">
                <img
                  src="/school-logo.png"
                  alt="ตราโรงเรียน"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <div className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
                  CLASSROOM FUND
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                    {settings.classroomName.split(' ')[0]}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">ระบบบริหารจัดการเงินกองกลางห้องเรียน</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-[#11131A] border border-white/10 p-1 rounded-xl">
              {Object.values(ROLES).map((role) => {
                const isSelected = activeRole === role.id;
                const isLocked = role.id === 'ADVISOR' && !isAdvisorUnlocked;
                return (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSwitch(role.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                      isSelected ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {role.id === 'ADVISOR' && <ShieldCheck className="w-3.5 h-3.5" />}
                    {role.id === 'TREASURER' && <UserCheck className="w-3.5 h-3.5" />}
                    {role.id === 'STUDENT' && <GraduationCap className="w-3.5 h-3.5" />}
                    <span>{role.label}</span>
                    {isLocked && <Lock className="w-3 h-3 opacity-70" />}
                  </button>
                );
              })}
            </div>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto pb-2">
            {[
              { id: 'dashboard', label: 'แดชบอร์ด', icon: LayoutDashboard },
              { id: 'members', label: `สมาชิก (${members.length})`, icon: Users },
              { id: 'history', label: 'ประวัติรายการ', icon: History },
              { id: 'reports', label: 'ส่งออกรายงาน', icon: BarChart3 }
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
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}

            {canCreateOrEdit && (
              <button
                onClick={() => {
                  setEditingTx(null);
                  setIsFormOpen(true);
                }}
                className="ml-auto flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>เพิ่มรายการ</span>
              </button>
            )}
          </nav>
        </div>
      </header>

      <div className="bg-[#11131A] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center text-xs">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded border ${currentRoleInfo.badgeColor}`}>
              {currentRoleInfo.label}
            </span>
            <span className="text-slate-300">{currentRoleInfo.userName}</span>
          </div>
          <span className="text-slate-400">{settings.classroomName}</span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-blue-500/30 bg-[#11131A] p-6">
                <span className="text-xs text-blue-300">ยอดเงินคงเหลือสุทธิ</span>
                <div className="text-3xl font-bold text-white mt-2">฿ {formatTHB(summary.balance)}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#11131A] p-6">
                <span className="text-xs text-slate-400">รายรับสะสม</span>
                <div className="text-2xl font-bold text-emerald-400 mt-2">
                  +฿ {formatTHB(summary.totalIncome)}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#11131A] p-6">
                <span className="text-xs text-slate-400">รายจ่ายสะสม</span>
                <div className="text-2xl font-bold text-rose-400 mt-2">
                  -฿ {formatTHB(summary.totalExpense)}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#11131A] p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-semibold text-white">รายการเคลื่อนไหวล่าสุด</h2>
                <button
                  onClick={() => setActiveTab('history')}
                  className="text-xs text-blue-400 hover:underline"
                >
                  ดูทั้งหมด →
                </button>
              </div>
              <div className="space-y-3">
                {transactions.slice(0, 5).map((tx) => (
                  <div
                    key={tx.id}
                    className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-0"
                  >
                    <div>
                      <div className="text-sm font-medium text-white">{tx.description}</div>
                      <div className="text-xs text-slate-400">
                        {formatDateTH(tx.date)} • {tx.category}
                      </div>
                    </div>
                    <div
                      className={`font-bold ${
                        tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatTHB(tx.amount)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <h1 className="text-xl font-bold">รายชื่อสมาชิกในห้อง ({members.length} คน)</h1>
                <p className="text-xs text-slate-400">
                  {canCreateOrEdit
                    ? 'สามารถคลิกที่ชื่อเพื่อแก้ไขชื่อสมาชิกได้ทันที'
                    : 'แสดงรายชื่อและสถานะการส่งเงินของสมาชิก'}
                </p>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="ค้นหาเลขที่หรือชื่อ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl bg-[#11131A] border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {members
                .filter(
                  (m) =>
                    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    String(m.number).includes(searchQuery)
                )
                .map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl border border-white/10 bg-[#11131A] p-4 flex items-center gap-3.5 hover:border-white/20 transition-all"
                  >
                    <div className="w-14 h-14 rounded-full bg-slate-800 border border-white/15 overflow-hidden flex-shrink-0 flex items-center justify-center">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = `https://ui-avatars.com/api/?name=${member.number}&background=1e293b&color=94a3b8`;
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] text-blue-400 font-semibold">
                        เลขที่ {member.number} • {member.role}
                      </div>
                      {canCreateOrEdit ? (
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => handleUpdateMemberName(member.id, e.target.value)}
                          className="w-full bg-transparent border-b border-transparent hover:border-white/20 focus:border-blue-400 text-sm font-medium text-white focus:outline-none py-0.5 truncate"
                        />
                      ) : (
                        <div className="text-sm font-medium text-white truncate">{member.name}</div>
                      )}
                      <div className="text-[11px] text-emerald-400 mt-0.5">สถานะ: ปกติ</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            <h1 className="text-xl font-bold">ประวัติรายการทั้งหมด</h1>
            <div className="rounded-2xl border border-white/10 bg-[#11131A] overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-slate-400 text-xs">
                  <tr>
                    <th className="p-3">วันที่</th>
                    <th className="p-3">รายละเอียด</th>
                    <th className="p-3">หมวดหมู่</th>
                    <th className="p-3 text-right">จำนวนเงิน</th>
                    <th className="p-3 text-center">สถานะ</th>
                    {canCreateOrEdit && <th className="p-3 text-center">จัดการ</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/[0.02]">
                      <td className="p-3 whitespace-nowrap">{formatDateTH(tx.date)}</td>
                      <td className="p-3">{tx.description}</td>
                      <td className="p-3 text-xs text-slate-400">{tx.category}</td>
                      <td
                        className={`p-3 text-right font-bold whitespace-nowrap ${
                          tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatTHB(tx.amount)}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleToggleVerify(tx.id)}
                          disabled={!canVerify}
                          className={`px-2 py-1 rounded-lg text-xs ${
                            tx.verified
                              ? 'bg-blue-500/15 text-blue-400'
                              : 'bg-amber-500/15 text-amber-400'
                          }`}
                        >
                          {tx.verified ? 'ตรวจแล้ว' : 'รอตรวจ'}
                        </button>
                      </td>
                      {canCreateOrEdit && (
                        <td className="p-3 text-center">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => {
                                setEditingTx(tx);
                                setIsFormOpen(true);
                              }}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteTransaction(tx.id)}
                              className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="max-w-lg mx-auto rounded-2xl border border-white/10 bg-[#11131A] p-6 text-center space-y-4">
            <h2 className="text-lg font-bold">ส่งออกข้อมูลรายงานบัญชี</h2>
            <p className="text-xs text-slate-400">
              ดาวน์โหลดข้อมูลรายรับ-รายจ่ายทั้งหมดเป็นไฟล์ CSV เพื่อเปิดใน Excel หรือส่งต่อให้เพื่อนและครูที่ปรึกษา
            </p>
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm"
            >
              <Download className="w-4 h-4" />
              <span>ดาวน์โหลดไฟล์ CSV (Excel)</span>
            </button>
          </div>
        )}
      </main>

      {isAdvisorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#11131A] p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="font-bold text-blue-400 flex items-center gap-2">
                <Lock className="w-4 h-4" /> ใส่รหัสครูที่ปรึกษา
              </span>
              <button onClick={() => setIsAdvisorModalOpen(false)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleVerifyAdvisorPin} className="space-y-3">
              <input
                type="password"
                maxLength={6}
                autoFocus
                value={advisorPinInput}
                onChange={(e) => setAdvisorPinInput(e.target.value)}
                placeholder="รหัส PIN (ค่าเริ่มต้น 9999)"
                className="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-white/15 text-center text-xl font-bold tracking-widest text-white"
              />
              {advisorPinError && (
                <p className="text-xs text-rose-400 text-center">{advisorPinError}</p>
              )}
              <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-500 font-semibold text-sm">
                ยืนยัน
              </button>
            </form>
          </div>
        </div>
      )}

      {isFormOpen && (
        <TransactionFormModal
          initialData={editingTx}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTx(null);
          }}
          onSave={handleSaveTransaction}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#161923] border border-white/15 text-sm shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

function TransactionFormModal({ initialData, onClose, onSave }: any) {
  const [type, setType] = useState<'income' | 'expense'>(initialData?.type || 'income');
  const [category, setCategory] = useState(initialData?.category || CATEGORIES.income[0]);
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().slice(0, 10));
  const [amount, setAmount] = useState(initialData?.amount || '');
  const [description, setDescription] = useState(initialData?.description || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;
    onSave({ type, category, date, amount: Number(amount), description });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#11131A] p-6 space-y-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-3">
          <h3 className="font-bold text-white">{initialData ? 'แก้ไขรายการ' : 'บันทึกรายการใหม่'}</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-2 bg-[#090A0F] p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setType('income');
                setCategory(CATEGORIES.income[0]);
              }}
              className={`py-2 rounded-lg text-xs font-bold ${
                type === 'income' ? 'bg-emerald-500 text-black' : 'text-slate-400'
              }`}
            >
              + รายรับ
            </button>
            <button
              type="button"
              onClick={() => {
                setType('expense');
                setCategory(CATEGORIES.expense[0]);
              }}
              className={`py-2 rounded-lg text-xs font-bold ${
                type === 'expense' ? 'bg-rose-500 text-white' : 'text-slate-400'
              }`}
            >
              - รายจ่าย
            </button>
          </div>
          <div>
            <label className="text-xs text-slate-400">หมวดหมู่</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-[#090A0F] border border-white/10 text-sm"
            >
              {CATEGORIES[type].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-400">วันที่</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-[#090A0F] border border-white/10 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">จำนวนเงิน (บาท)</label>
            <input
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full mt-1 px-3 py-2 rounded-xl bg-[#090A0F] border border-white/10 text-sm font-bold"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">รายละเอียด</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="เช่น เก็บเงินห้องสัปดาห์ที่ 1"
              className="w-full mt-1 px-3 py-2 rounded-xl bg-[#090A0F] border border-white/10 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-white/5 text-xs">
              ยกเลิก
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-blue-500 text-xs font-semibold">
              บันทึก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}