// @ts-nocheck
import React, { useState, useEffect, useMemo } from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Trash2,
  Edit3,
  Download,
  History,
  LayoutDashboard,
  PieChart,
  Settings,
  Lock,
  X,
  Check
} from 'lucide-react';

const ROLES = {
  STUDENT: {
    id: 'STUDENT',
    label: 'นักเรียน',
    userName: 'สมาชิกห้องเรียน',
    pinRequired: false,
    badgeColor: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    description: 'ดูยอดเงินคงเหลือและตรวจสอบประวัติรายการรับ-จ่ายทั้งหมด'
  },
  TREASURER: {
    id: 'TREASURER',
    label: 'เหรัญญิก',
    userName: 'น.ส.ณัฐธิดา รักเรียน',
    pinRequired: true,
    defaultPin: '1234',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    description: 'บันทึกรายรับ-รายจ่าย แก้ไข และจัดการรายการธุรกรรม'
  },
  ADVISOR: {
    id: 'ADVISOR',
    label: 'ครูที่ปรึกษา',
    userName: 'อ.สมชาย ใจดี',
    pinRequired: true,
    defaultPin: '9999',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    description: 'ตรวจสอบความถูกต้องและกดอนุมัติยืนยันรายการของเหรัญญิก'
  }
};

const CATEGORIES = {
  income: ['เก็บเงินรายสัปดาห์', 'เงินสนับสนุนกิจกรรม', 'เงินบริจาค/สมทบทุน', 'ยอดยกมา', 'รายรับอื่นๆ'],
  expense: ['อุปกรณ์การเรียน/ห้องเรียน', 'ค่าจัดบอร์ด/ตกแต่งห้อง', 'กิจกรรมกีฬาสี/วันสำคัญ', 'ค่าถ่ายเอกสาร/ปริ้นงาน', 'รายจ่ายอื่นๆ']
};

const formatTHB = (amount) => {
  return Number(amount || 0).toLocaleString('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

const formatDateTH = (dateStr) => {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeRole, setActiveRole] = useState('STUDENT');
  const [unlockedRoles, setUnlockedRoles] = useState({ STUDENT: true, TREASURER: false, ADVISOR: false });

  // โหลดข้อมูลเริ่มต้นจาก localStorage หรือเริ่มที่ 0 บาท
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('classroom_fund_txs');
    return saved ? JSON.parse(saved) : [];
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('classroom_fund_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('classroom_fund_settings');
    return saved ? JSON.parse(saved) : {
      className: 'ม.5/2',
      planName: 'แผนการเรียนวิทย์-คณิต',
      semester: 'ภาคเรียนที่ 2/2569',
      treasurerPin: '1234',
      advisorPin: '9999'
    };
  });

  // บันทึกลง LocalStorage ทุกครั้งที่มีการเปลี่ยนแปลง
  useEffect(() => {
    localStorage.setItem('classroom_fund_txs', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('classroom_fund_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('classroom_fund_settings', JSON.stringify(settings));
  }, [settings]);

  const [pinModalRole, setPinModalRole] = useState(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deletingTx, setDeletingTx] = useState(null);
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const summary = useMemo(() => {
    let totalIncome = 0;
    let totalExpense = 0;
    let verifiedCount = 0;

    transactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') totalIncome += amt;
      if (tx.type === 'expense') totalExpense += amt;
      if (tx.verified) verifiedCount += 1;
    });

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      verifiedCount,
      totalCount: transactions.length
    };
  }, [transactions]);

  const addAuditLog = (action, detail) => {
    const roleObj = ROLES[activeRole];
    const newLog = {
      id: Date.now().toString(),
      action,
      detail,
      roleLabel: roleObj.label,
      actorName: roleObj.userName,
      timeStr: new Date().toLocaleString('th-TH')
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const handleSelectRole = (roleKey) => {
    if (unlockedRoles[roleKey]) {
      setActiveRole(roleKey);
      return;
    }
    setPinModalRole(roleKey);
    setPinInput('');
    setPinError('');
  };

  const handleVerifyPin = (e) => {
    e.preventDefault();
    const expectedPin = pinModalRole === 'TREASURER' ? settings.treasurerPin : settings.advisorPin;

    if (pinInput === expectedPin) {
      setUnlockedRoles((prev) => ({ ...prev, [pinModalRole]: true }));
      setActiveRole(pinModalRole);
      setPinModalRole(null);
      showToast(`ปลดล็อกสิทธิ์ "${ROLES[pinModalRole].label}" สำเร็จ`);
    } else {
      setPinError('รหัส PIN ไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง');
    }
  };

  const handleSaveTransaction = (formData) => {
    const roleObj = ROLES[activeRole];
    if (editingTx) {
      setTransactions((prev) =>
        prev.map((item) => (item.id === editingTx.id ? { ...item, ...formData, amount: Number(formData.amount) } : item))
      );
      addAuditLog('แก้ไขรายการ', `แก้ไข "${formData.description}" เป็น ฿${formatTHB(formData.amount)}`);
      showToast('แก้ไขรายการเรียบร้อยแล้ว');
    } else {
      const newTx = {
        id: 'tx_' + Date.now(),
        ...formData,
        amount: Number(formData.amount),
        recordedBy: roleObj.userName,
        verified: false
      };
      setTransactions((prev) => [newTx, ...prev]);
      addAuditLog(
        formData.type === 'income' ? 'บันทึกรายรับ' : 'บันทึกรายจ่าย',
        `${formData.description} จำนวน ฿${formatTHB(formData.amount)}`
      );
      showToast('บันทึกข้อมูลสำเร็จ!');
    }
    setIsFormOpen(false);
    setEditingTx(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingTx) return;
    setTransactions((prev) => prev.filter((item) => item.id !== deletingTx.id));
    addAuditLog('ลบรายการ', `ลบรายการ "${deletingTx.description}" จำนวน ฿${formatTHB(deletingTx.amount)}`);
    showToast('ลบรายการเรียบร้อยแล้ว');
    setDeletingTx(null);
  };

  const handleToggleVerify = (tx) => {
    if (activeRole !== 'ADVISOR') {
      showToast('เฉพาะ "ครูที่ปรึกษา" เท่านั้นที่สามารถกดยืนยันรายการได้', 'error');
      return;
    }
    const nextStatus = !tx.verified;
    setTransactions((prev) =>
      prev.map((item) => (item.id === tx.id ? { ...item, verified: nextStatus, verifiedBy: nextStatus ? ROLES.ADVISOR.userName : null } : item))
    );
    addAuditLog(nextStatus ? 'อนุมัติตรวจสอบรายการ' : 'ยกเลิกการอนุมัติ', `รายการ "${tx.description}"`);
    showToast(nextStatus ? 'ครูที่ปรึกษายืนยันความถูกต้องแล้ว' : 'ยกเลิกสถานะยืนยันแล้ว');
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    addAuditLog('อัปเดตการตั้งค่า', 'แก้ไขข้อมูลห้องเรียนหรือรหัสผ่าน PIN');
    showToast('บันทึกการตั้งค่าเรียบร้อยแล้ว');
  };

  const canCreateOrEdit = activeRole === 'TREASURER';
  const canVerify = activeRole === 'ADVISOR';
  const currentRoleInfo = ROLES[activeRole];

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 font-sans selection:bg-emerald-500/30">
      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-30 bg-[#0D1017]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-wide text-white">CLASSROOM FUND</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {settings.className}
                </span>
              </div>
              <p className="text-xs text-slate-400">ระบบบันทึกและตรวจสอบเงินกองกลางห้องเรียน</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-xl border border-white/10">
            <span className="text-xs text-slate-400 px-2 hidden sm:inline">บทบาท:</span>
            {Object.keys(ROLES).map((key) => {
              const r = ROLES[key];
              const isSelected = activeRole === key;
              const isUnlocked = unlockedRoles[key];
              return (
                <button
                  key={key}
                  onClick={() => handleSelectRole(key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isSelected ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {key === 'ADVISOR' && <ShieldCheck className="w-3.5 h-3.5" />}
                  {key === 'TREASURER' && <UserCheck className="w-3.5 h-3.5" />}
                  {key === 'STUDENT' && <GraduationCap className="w-3.5 h-3.5" />}
                  <span>{r.label}</span>
                  {r.pinRequired && !isUnlocked && <Lock className="w-3 h-3 opacity-70" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between border-t border-white/5 overflow-x-auto">
          <nav className="flex items-center gap-1 py-2">
            {[
              { id: 'dashboard', label: 'แดชบอร์ด', icon: LayoutDashboard },
              { id: 'history', label: 'ประวัติรายการ', icon: History },
              { id: 'reports', label: 'รายงานและสถิติ', icon: PieChart },
              { id: 'settings', label: 'ตั้งค่าห้องเรียน', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    active ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 py-2">
            <button
              onClick={() => setIsAuditOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Audit Log ({auditLogs.length})</span>
            </button>

            {canCreateOrEdit && (
              <button
                onClick={() => {
                  setEditingTx(null);
                  setIsFormOpen(true);
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>เพิ่มรายการ</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ROLE STATUS BANNER */}
      <div className="bg-white/[0.02] border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full border font-medium ${currentRoleInfo.badgeColor}`}>
              {currentRoleInfo.label}
            </span>
            <span className="text-slate-300">{currentRoleInfo.description}</span>
          </div>
          <div className="text-slate-400">
            {settings.className} ({settings.planName}) • {settings.semester}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-4 py-8">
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
          <ReportsView transactions={transactions} summary={summary} settings={settings} showToast={showToast} />
        )}

        {activeTab === 'settings' && (
          <SettingsView settings={settings} activeRole={activeRole} onSaveSettings={handleSaveSettings} />
        )}
      </main>

      {/* PIN UNLOCK MODAL */}
      {pinModalRole && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121620] border border-white/10 rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <Lock className="w-5 h-5" />
                <span>ยืนยันรหัสผ่าน ({ROLES[pinModalRole].label})</span>
              </div>
              <button onClick={() => setPinModalRole(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              กรุณากรอกรหัส PIN 4 หลักเพื่อเข้าใช้งานสิทธิ์ของ{ROLES[pinModalRole].label}
              <br />
              <span className="text-slate-500">(รหัสเริ่มต้น: เหรัญญิก = 1234, ครูที่ปรึกษา = 9999)</span>
            </p>
            <form onSubmit={handleVerifyPin} className="space-y-4">
              <input
                type="password"
                maxLength={6}
                autoFocus
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="กรอกรหัส PIN..."
                className="w-full bg-black/50 border border-white/15 rounded-xl px-4 py-3 text-center text-xl tracking-[0.5em] font-bold text-white focus:outline-none focus:border-emerald-500"
              />
              {pinError && <p className="text-xs text-rose-400 text-center">{pinError}</p>}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPinModalRole(null)}
                  className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-semibold"
                >
                  ปลดล็อกสิทธิ์
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TRANSACTION FORM MODAL */}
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

      {/* DELETE CONFIRM MODAL */}
      {deletingTx && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121620] border border-white/10 rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-white mb-2">ยืนยันการลบรายการ?</h3>
            <p className="text-sm text-slate-400 mb-6">
              คุณต้องการลบรายการ <strong className="text-white">"{deletingTx.description}"</strong> จำนวน{' '}
              <strong className="text-rose-400">฿{formatTHB(deletingTx.amount)}</strong> ใช่หรือไม่?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeletingTx(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-semibold"
              >
                ลบรายการ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AUDIT LOG MODAL */}
      {isAuditOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121620] border border-white/10 rounded-2xl max-w-xl w-full p-6 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-400" />
                ประวัติการทำรายการ (Audit Log)
              </h3>
              <button onClick={() => setIsAuditOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto py-4 space-y-3 flex-1">
              {auditLogs.length === 0 ? (
                <p className="text-center text-slate-500 py-8 text-sm">ยังไม่มีประวัติการทำรายการ</p>
              ) : (
                auditLogs.map((log) => (
                  <div key={log.id} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs">
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span className="font-semibold text-emerald-400">
                        {log.action} • โดย {log.roleLabel}
                      </span>
                      <span>{log.timeStr}</span>
                    </div>
                    <p className="text-slate-200">{log.detail}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#161B26] border border-white/15 px-4 py-3 rounded-xl shadow-2xl text-sm">
          <CheckCircle2 className={`w-5 h-5 ${toast.type === 'error' ? 'text-rose-400' : 'text-emerald-400'}`} />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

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
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">แดชบอร์ดสรุปยอดเงินห้องเรียน</h1>
          <p className="text-sm text-slate-400 mt-1">
            {settings.className} ({settings.planName}) • {settings.semester}
          </p>
        </div>
        {canCreateOrEdit && (
          <button
            onClick={onOpenNew}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm shadow-lg shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            บันทึกรายรับ / รายจ่าย
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/15 via-[#121620] to-[#121620] border border-emerald-500/30">
          <div className="flex items-center justify-between text-slate-300 text-sm mb-3">
            <span>ยอดเงินคงเหลือสุทธิ</span>
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white tracking-tight">฿ {formatTHB(summary.balance)}</div>
          <div className="mt-3 text-xs text-emerald-300/80 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              ตรวจสอบแล้ว {summary.verifiedCount}/{summary.totalCount} รายการ
            </span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#121620] border border-white/10">
          <div className="flex items-center justify-between text-slate-400 text-sm mb-3">
            <span>รายรับสะสมทั้งหมด</span>
            <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-400">+฿ {formatTHB(summary.totalIncome)}</div>
          <p className="mt-3 text-xs text-slate-500">ยอดเงินเก็บเข้ากองกลางทั้งหมด</p>
        </div>

        <div className="p-6 rounded-2xl bg-[#121620] border border-white/10">
          <div className="flex items-center justify-between text-slate-400 text-sm mb-3">
            <span>รายจ่ายสะสมทั้งหมด</span>
            <div className="p-2 rounded-lg bg-rose-500/15 text-rose-400">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-rose-400">-฿ {formatTHB(summary.totalExpense)}</div>
          <p className="mt-3 text-xs text-slate-500">ยอดเงินเบิกจ่ายสำหรับกิจกรรมห้อง</p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#121620] border border-white/10 overflow-hidden">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-white">รายการธุรกรรมล่าสุด</h2>
            <p className="text-xs text-slate-400">แสดงรายการล่าสุดพร้อมสถานะการอนุมัติ</p>
          </div>
          <button onClick={onViewAll} className="text-xs text-emerald-400 hover:text-emerald-300 font-medium">
            ดูทั้งหมด ({transactions.length}) →
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-slate-400 text-sm">ยังไม่มีรายการรับ–จ่ายในระบบ (เริ่มต้น ฿0.00)</p>
            {canCreateOrEdit && (
              <button
                onClick={onOpenNew}
                className="mt-4 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium hover:bg-emerald-500/30"
              >
                + เพิ่มรายการแรกของห้องเรียน
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {transactions.slice(0, 6).map((tx) => (
              <div key={tx.id} className="p-4 hover:bg-white/[0.02] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`p-2.5 rounded-xl mt-0.5 ${
                      tx.type === 'income' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                    }`}
                  >
                    {tx.type === 'income' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="font-medium text-white text-sm">{tx.description}</div>
                    <div className="text-xs text-slate-400 mt-0.5 flex flex-wrap items-center gap-2">
                      <span>{formatDateTH(tx.date)}</span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300">{tx.category}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <button
                    onClick={() => onToggleVerify(tx)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                      tx.verified
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                    } ${canVerify ? 'cursor-pointer hover:scale-105' : 'cursor-default'}`}
                  >
                    {tx.verified ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>ครูอนุมัติแล้ว</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5" />
                        <span>{canVerify ? 'กดเพื่ออนุมัติ' : 'รอครูตรวจสอบ'}</span>
                      </>
                    )}
                  </button>

                  <div className={`font-bold text-sm min-w-[100px] text-right ${tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {tx.type === 'income' ? '+' : '-'}฿{formatTHB(tx.amount)}
                  </div>

                  {canCreateOrEdit && (
                    <div className="flex items-center gap-1 pl-2 border-l border-white/10">
                      <button onClick={() => onEdit(tx)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDelete(tx)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function HistoryView({ transactions, canCreateOrEdit, canVerify, onOpenNew, onEdit, onDelete, onToggleVerify }) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filtered = transactions.filter((tx) => {
    const matchSearch =
      tx.description.toLowerCase().includes(search.toLowerCase()) || tx.category.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'all' || tx.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">ประวัติรายการรับ–จ่ายทั้งหมด</h1>
        {canCreateOrEdit && (
          <button
            onClick={onOpenNew}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm"
          >
            <Plus className="w-4 h-4" />
            เพิ่มรายการใหม่
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหารายการ..."
            className="w-full bg-[#121620] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div className="flex bg-[#121620] p-1 rounded-xl border border-white/10">
          {[
            { id: 'all', label: 'ทั้งหมด' },
            { id: 'income', label: 'รายรับ' },
            { id: 'expense', label: 'รายจ่าย' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium ${
                filterType === f.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#121620] border border-white/10 divide-y divide-white/5">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">ไม่พบรายการที่ค้นหา</div>
        ) : (
          filtered.map((tx) => (
            <div key={tx.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-medium text-white text-sm">{tx.description}</div>
                <div className="text-xs text-slate-400 mt-1">
                  {formatDateTH(tx.date)} • {tx.category}
                </div>
              </div>
              <div className="flex items-center gap-3 ml-auto">
                <button
                  onClick={() => onToggleVerify(tx)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                    tx.verified
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                  }`}
                >
                  {tx.verified ? 'ครูอนุมัติแล้ว' : canVerify ? 'กดเพื่ออนุมัติ' : 'รอครูตรวจสอบ'}
                </button>
                <span className={`font-bold text-sm min-w-[100px] text-right ${tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {tx.type === 'income' ? '+' : '-'}฿{formatTHB(tx.amount)}
                </span>
                {canCreateOrEdit && (
                  <div className="flex gap-1">
                    <button onClick={() => onEdit(tx)} className="p-1.5 text-slate-400 hover:text-white">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => onDelete(tx)} className="p-1.5 text-slate-400 hover:text-rose-400">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function ReportsView({ transactions, summary, settings, showToast }) {
  const handleExportCSV = () => {
    const headers = ['วันที่', 'ประเภท', 'หมวดหมู่', 'รายการ', 'จำนวนเงิน', 'สถานะ'];
    const rows = transactions.map((tx) => [
      tx.date,
      tx.type === 'income' ? 'รายรับ' : 'รายจ่าย',
      tx.category,
      `"${tx.description}"`,
      tx.amount,
      tx.verified ? 'อนุมัติแล้ว' : 'รอตรวจสอบ'
    ]);
    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `classroom-fund-${settings.className}.csv`;
    a.click();
    showToast('ดาวน์โหลดรายงาน CSV เรียบร้อยแล้ว');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">รายงานสรุปบัญชีห้องเรียน</h1>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-medium"
        >
          <Download className="w-4 h-4" />
          ส่งออกไฟล์ CSV
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-[#121620] border border-white/10 space-y-4">
        <h3 className="font-semibold text-white">สรุปภาพรวม ({settings.className})</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-black/30">
            <div className="text-slate-400">รายรับรวม</div>
            <div className="text-xl font-bold text-emerald-400 mt-1">฿ {formatTHB(summary.totalIncome)}</div>
          </div>
          <div className="p-4 rounded-xl bg-black/30">
            <div className="text-slate-400">รายจ่ายรวม</div>
            <div className="text-xl font-bold text-rose-400 mt-1">฿ {formatTHB(summary.totalExpense)}</div>
          </div>
          <div className="p-4 rounded-xl bg-black/30">
            <div className="text-slate-400">ยอดคงเหลือสุทธิ</div>
            <div className="text-xl font-bold text-white mt-1">฿ {formatTHB(summary.balance)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsView({ settings, activeRole, onSaveSettings }) {
  const [form, setForm] = useState(settings);
  const canEditSettings = activeRole === 'TREASURER' || activeRole === 'ADVISOR';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canEditSettings) return;
    onSaveSettings(form);
  };

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">ตั้งค่าห้องเรียนและรหัส PIN</h1>
      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-[#121620] border border-white/10 space-y-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1.5">ชื่อห้องเรียน</label>
          <input
            type="text"
            disabled={!canEditSettings}
            value={form.className}
            onChange={(e) => setForm({ ...form, className: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white disabled:opacity-50"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1.5">ภาคเรียน</label>
          <input
            type="text"
            disabled={!canEditSettings}
            value={form.semester}
            onChange={(e) => setForm({ ...form, semester: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white disabled:opacity-50"
          />
        </div>

        {canEditSettings && (
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
            <div>
              <label className="block text-xs text-emerald-400 mb-1.5">รหัส PIN เหรัญญิก</label>
              <input
                type="text"
                maxLength={6}
                value={form.treasurerPin}
                onChange={(e) => setForm({ ...form, treasurerPin: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-amber-400 mb-1.5">รหัส PIN ครูที่ปรึกษา</label>
              <input
                type="text"
                maxLength={6}
                value={form.advisorPin}
                onChange={(e) => setForm({ ...form, advisorPin: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>
        )}

        {canEditSettings ? (
          <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm">
            บันทึกการตั้งค่า
          </button>
        ) : (
          <p className="text-xs text-amber-400">* กรุณาปลดล็อกสิทธิ์เหรัญญิกหรือครูที่ปรึกษาก่อนแก้ไข</p>
        )}
      </form>
    </div>
  );
}

function TransactionFormModal({ initialData, onClose, onSave }) {
  const [type, setType] = useState(initialData?.type || 'income');
  const [amount, setAmount] = useState(initialData?.amount || '');
  const [category, setCategory] = useState(initialData?.category || CATEGORIES.income[0]);
  const [description, setDescription] = useState(initialData?.description || '');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0 || !description.trim()) return;
    onSave({ type, amount: Number(amount), category, description: description.trim(), date });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#121620] border border-white/10 rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">บันทึกรายรับ / รายจ่าย</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 bg-black/40 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`py-2 rounded-lg text-sm font-semibold transition-all ${type === 'income' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'}`}
            >
              + รายรับ
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`py-2 rounded-lg text-sm font-semibold transition-all ${type === 'expense' ? 'bg-rose-500 text-white' : 'text-slate-400'}`}
            >
              - รายจ่าย
            </button>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">จำนวนเงิน (บาท) *</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-lg font-bold text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">รายละเอียดรายการ *</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="เช่น เก็บเงินห้องสัปดาห์ที่ 1"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">หมวดหมู่</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white"
              >
                {CATEGORIES[type].map((cat) => (
                  <option key={cat} value={cat} className="bg-[#121620]">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">วันที่</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium">
              ยกเลิก
            </button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-semibold">
              บันทึกรายการ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}