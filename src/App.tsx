// @ts-nocheck
import React, { useState, useEffect, useMemo } from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Search,
  Filter,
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
  FileText,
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
  Check
} from 'lucide-react';

// ============================================================================
// 0. STUDENT DATA (35 คน พร้อมรูปภาพ /images/1.jpg - 35.jpg)
// ============================================================================
const CLASSROOM_STUDENTS = [
  { id: 1, studentId: "33362", name: "นายจักรภัทร มูลคำ", role: "สมาชิก", avatar: "/images/1.jpg" },
  { id: 2, studentId: "33365", name: "นายธนกฤต ทองทาย", role: "สมาชิก", avatar: "/images/2.jpg" },
  { id: 3, studentId: "33457", name: "นายณัฐฎา เลิศเกียรติคุณ", role: "สมาชิก", avatar: "/images/3.jpg" },
  { id: 4, studentId: "36280", name: "นายจักรธรรม อยู่ศิริ", role: "สมาชิก", avatar: "/images/4.jpg" },
  { id: 5, studentId: "36281", name: "นายเจษฎา ภาณิล", role: "สมาชิก", avatar: "/images/5.jpg" },
  { id: 6, studentId: "36282", name: "นายเตชิน คำทองทิพย์", role: "สมาชิก", avatar: "/images/6.jpg" },
  { id: 7, studentId: "36284", name: "นายธนาธิป พลชา", role: "สมาชิก", avatar: "/images/7.jpg" },
  { id: 8, studentId: "36285", name: "นายปัญจนาท บัวบาล", role: "สมาชิก", avatar: "/images/8.jpg" },
  { id: 9, studentId: "36286", name: "นายพรหมพิริยะ เจริญรัมย์", role: "สมาชิก", avatar: "/images/9.jpg" },
  { id: 10, studentId: "36287", name: "นายรัชพล ศรีภูธร", role: "สมาชิก", avatar: "/images/10.jpg" },
  { id: 11, studentId: "36288", name: "นายวีรภาพ สารพล", role: "สมาชิก", avatar: "/images/11.jpg" },
  { id: 12, studentId: "36289", name: "นายอภิกูร มณีสวาท", role: "สมาชิก", avatar: "/images/12.jpg" },
  { id: 13, studentId: "32914", name: "นางสาวมนัญชยา พรหมมี", role: "สมาชิก", avatar: "/images/13.jpg" },
  { id: 14, studentId: "33029", name: "นางสาวกัญญาภัค มาตรนอก", role: "สมาชิก", avatar: "/images/14.jpg" },
  { id: 15, studentId: "33175", name: "นางสาวศิรภัส บุญวัตร", role: "สมาชิก", avatar: "/images/15.jpg" },
  { id: 16, studentId: "33284", name: "นางสาวณิชานันท์ อาสานอก", role: "สมาชิก", avatar: "/images/16.jpg" },
  { id: 17, studentId: "33355", name: "นางสาววรรณภา โสมณี", role: "สมาชิก", avatar: "/images/17.jpg" },
  { id: 18, studentId: "33487", name: "นางสาวศศิประภา พลายแก้ว", role: "สมาชิก", avatar: "/images/18.jpg" },
  { id: 19, studentId: "33488", name: "นางสาวสาธิตา สินสุพรรณ์", role: "สมาชิก", avatar: "/images/19.jpg" },
  { id: 20, studentId: "33489", name: "นางสาวกชนิภา แก้วรักษา", role: "สมาชิก", avatar: "/images/20.jpg" },
  { id: 21, studentId: "33492", name: "นางสาวอรชา วรจักร์", role: "สมาชิก", avatar: "/images/21.jpg" },
  { id: 22, studentId: "36290", name: "นางสาวเขมมิกา ขอห้องกลาง", role: "สมาชิก", avatar: "/images/22.jpg" },
  { id: 23, studentId: "36291", name: "นางสาวจิตรัตน์ดา หงษ์ชมแพ", role: "สมาชิก", avatar: "/images/23.jpg" },
  { id: 24, studentId: "36292", name: "นางสาวชฎาภา ลานนท์", role: "สมาชิก", avatar: "/images/24.jpg" },
  { id: 25, studentId: "36293", name: "นางสาวฐิติยา กำแพงศรีชัย", role: "สมาชิก", avatar: "/images/25.jpg" },
  { id: 26, studentId: "36294", name: "นางสาวณัฏฐกานต์ บุตระกุล", role: "สมาชิก", avatar: "/images/26.jpg" },
  { id: 27, studentId: "36295", name: "นางสาวธนพร วิศิษฐารักษ์", role: "สมาชิก", avatar: "/images/27.jpg" },
  { id: 28, studentId: "36296", name: "นางสาวบัณฑิตา แสนเพียง", role: "สมาชิก", avatar: "/images/28.jpg" },
  { id: 29, studentId: "36298", name: "นางสาวพุทธธิดา กันราช", role: "สมาชิก", avatar: "/images/29.jpg" },
  { id: 30, studentId: "36299", name: "นางสาวเพ็ญพิชชา สมิพวง", role: "สมาชิก", avatar: "/images/30.jpg" },
  { id: 31, studentId: "36300", name: "นางสาวมิ่งกมล พรมบุตร", role: "สมาชิก", avatar: "/images/31.jpg" },
  { id: 32, studentId: "36301", name: "นางสาววรรณวิษา พรมอินทร์", role: "สมาชิก", avatar: "/images/32.jpg" },
  { id: 33, studentId: "36303", name: "นางสาวสุนิตา ฮาดชมภู", role: "สมาชิก", avatar: "/images/33.jpg" },
  { id: 34, studentId: "36304", name: "นางสาวอนัญญา สุพลจิตร", role: "สมาชิก", avatar: "/images/34.jpg" },
  { id: 35, studentId: "36305", name: "นางสาวอารดา โฉมเฉลา", role: "สมาชิก", avatar: "/images/35.jpg" }
];

// ============================================================================
// 1. CONSTANTS & INITIAL MOCK DATA
// ============================================================================

const STORAGE_KEYS = {
  TRANSACTIONS: 'classroom_fund_transactions_v1',
  SETTINGS: 'classroom_fund_settings_v1',
  AUDIT_LOGS: 'classroom_fund_audit_logs_v1',
  ROLE: 'classroom_fund_active_role_v1'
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
  totalStudents: 35,
  users: [
    { id: 'u1', name: 'อ.สมชาย ใจดี', role: 'ADVISOR', status: 'ใช้งานอยู่' },
    { id: 'u2', name: 'น.ส.ณัฐธิดา รักเรียน', role: 'TREASURER', status: 'ใช้งานอยู่' },
    { id: 'u3', name: 'นายธนกฤต มุ่งมั่น', role: 'STUDENT', status: 'ใช้งานอยู่' },
    { id: 'u4', name: 'น.ส.ปวีณา สดใส', role: 'STUDENT', status: 'ใช้งานอยู่' }
  ]
};

const INITIAL_TRANSACTIONS = [
  {
    id: 'TX-1001',
    date: '2026-12-01',
    type: 'income',
    category: 'เก็บเงินห้องรายสัปดาห์',
    description: 'เก็บเงินห้องสัปดาห์ที่ 1 (ครบ 35 คน x 20 บาท)',
    amount: 700,
    recordedBy: 'น.ส.ณัฐธิดา รักเรียน',
    role: 'TREASURER',
    note: 'ส่งครบทุกคนตรงเวลา',
    verified: true,
    createdAt: '2026-12-01T08:30:00Z',
    updatedAt: '2026-12-01T08:30:00Z'
  },
  {
    id: 'TX-1002',
    date: '2026-12-02',
    type: 'expense',
    category: 'ค่าอุปกรณ์การเรียน/เครื่องเขียน',
    description: 'ซื้อกระดาษ A4 2 รีม และปากกาไวท์บอร์ด 1 กล่อง',
    amount: 350,
    recordedBy: 'น.ส.ณัฐธิดา รักเรียน',
    role: 'TREASURER',
    note: 'มีใบเสร็จจากร้านสหกรณ์โรงเรียน',
    verified: true,
    createdAt: '2026-12-02T12:15:00Z',
    updatedAt: '2026-12-02T12:15:00Z'
  },
  {
    id: 'TX-1003',
    date: '2026-12-03',
    type: 'income',
    category: 'เงินบริจาค/สนับสนุน',
    description: 'เงินสนับสนุนกองกลางห้องจากผู้ปกครองและครูที่ปรึกษา',
    amount: 1200,
    recordedBy: 'น.ส.ณัฐธิดา รักเรียน',
    role: 'TREASURER',
    note: 'สมทบทุนสำหรับกิจกรรมปลายภาค',
    verified: true,
    createdAt: '2026-12-03T15:40:00Z',
    updatedAt: '2026-12-03T15:40:00Z'
  },
  {
    id: 'TX-1004',
    date: '2026-12-04',
    type: 'expense',
    category: 'ค่ากิจกรรม/กีฬาสี',
    description: 'ค่าฟิวเจอร์บอร์ด สีโปสเตอร์ และอุปกรณ์จัดบอร์ดนิทรรศการ',
    amount: 480,
    recordedBy: 'น.ส.ณัฐธิดา รักเรียน',
    role: 'TREASURER',
    note: 'เบิกโดยตัวแทนฝ่ายศิลป์',
    verified: false,
    createdAt: '2026-12-04T16:10:00Z',
    updatedAt: '2026-12-04T16:10:00Z'
  },
  {
    id: 'TX-1005',
    date: '2026-12-05',
    type: 'income',
    category: 'เก็บเงินห้องรายสัปดาห์',
    description: 'เก็บเงินห้องสัปดาห์ที่ 2 และยอดยกมาจากเทอมที่ 1',
    amount: 7320,
    recordedBy: 'น.ส.ณัฐธิดา รักเรียน',
    role: 'TREASURER',
    note: 'ยอดยกมา 6,620 บาท + สัปดาห์ที่ 2 อีก 700 บาท',
    verified: true,
    createdAt: '2026-12-05T09:00:00Z',
    updatedAt: '2026-12-05T09:00:00Z'
  }
];

const INITIAL_AUDIT_LOGS = [
  {
    id: 'LOG-01',
    timestamp: '2026-12-05 09:00',
    actor: 'น.ส.ณัฐธิดา รักเรียน (เหรัญญิก)',
    action: 'เพิ่มรายการ',
    targetId: 'TX-1005',
    detail: 'บันทึกรายรับ "เก็บเงินห้องสัปดาห์ที่ 2 และยอดยกมาจากเทอมที่ 1" จำนวน ฿7,320.00'
  },
  {
    id: 'LOG-02',
    timestamp: '2026-12-03 16:05',
    actor: 'อ.สมชาย ใจดี (ครูที่ปรึกษา)',
    action: 'อนุมัติตรวจสอบ',
    targetId: 'TX-1003',
    detail: 'ยืนยันความถูกต้องของรายการเงินสนับสนุน ฿1,200.00'
  }
];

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
    amount: '฿ 8,450.00',
    tag: 'กองกลาง ม.5/2',
    bg: 'from-[#1E293B] to-[#0F172A]',
    accent: 'border-blue-500/30 text-blue-400',
    icon: Wallet
  },
  {
    title: 'เก็บเงินรายสัปดาห์',
    subtitle: 'ครบทั้ง 35 คน ประจำสัปดาห์',
    amount: '+฿ 700.00',
    tag: 'รายรับสม่ำเสมอ',
    bg: 'from-[#172536] to-[#0F172A]',
    accent: 'border-emerald-500/30 text-emerald-400',
    icon: Coins
  },
  {
    title: 'อุปกรณ์การเรียน & ชีท',
    subtitle: 'กระดาษ A4 ปากกาไวท์บอร์ด',
    amount: '-฿ 350.00',
    tag: 'มีใบเสร็จแนบ',
    bg: 'from-[#2A1D29] to-[#11131A]',
    accent: 'border-rose-500/30 text-rose-400',
    icon: BookOpen
  },
  {
    title: 'กิจกรรมกีฬาสี & นิทรรศการ',
    subtitle: 'อุปกรณ์จัดบอร์ดวิทยาศาสตร์',
    amount: '-฿ 480.00',
    tag: 'กิจกรรมห้องเรียน',
    bg: 'from-[#182B2B] to-[#0E1519]',
    accent: 'border-teal-500/30 text-teal-400',
    icon: Sparkles
  },
  {
    title: 'ทุนสนับสนุนกิจกรรม',
    subtitle: 'ผู้ปกครองและครูที่ปรึกษา',
    amount: '+฿ 1,200.00',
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
    subtitle: '35 สมาชิกในห้อง พร้อมรูปถ่าย',
    amount: '35 นักเรียน',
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
// 4. MEMBERS DIRECTORY COMPONENT (รายชื่อ 35 คน + รูปภาพ)
// ============================================================================

function MembersDirectoryView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = useMemo(() => {
    return CLASSROOM_STUDENTS.filter(
      (s) =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.studentId.includes(searchTerm)
    );
  }, [searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#11131A] p-6 rounded-2xl border border-white/10">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            <span>ทำเนียบสมาชิกห้องเรียน (35 คน)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            คลิกที่การ์ดของเพื่อนแต่ละคนเพื่อดูรูปขนาดใหญ่และรายละเอียด
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="ค้นหาด้วยชื่อ หรือรหัสประจำตัว..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Grid แสดงรายชื่อ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            onClick={() => setSelectedStudent(student)}
            className="group cursor-pointer bg-[#11131A] border border-white/10 hover:border-blue-500/60 p-4 rounded-2xl transition-all duration-300 flex items-center gap-4 hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="relative shrink-0">
              <img
                src={student.avatar}
                alt={student.name}
                // เพิ่ม style imageRendering เพื่อป้องกันภาพแตกเบลอ
                style={{ imageRendering: 'high-quality' }}
                className="w-16 h-16 rounded-2xl object-cover border border-white/15 group-hover:border-blue-500 transition-colors shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150';
                }}
              />
              <span className="absolute -bottom-2 -right-2 bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow">
                #{student.id}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-blue-400 font-mono font-medium">
                รหัส: {student.studentId}
              </div>
              <div className="text-sm font-semibold text-white truncate mt-0.5 group-hover:text-blue-300 transition-colors">
                {student.name}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 inline-block px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                {student.role}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <div className="text-center py-12 text-slate-500 text-sm bg-[#11131A] rounded-2xl border border-white/10">
          ไม่พบรายชื่อนักเรียนที่ค้นหา
        </div>
      )}

      {/* Modal แสดงรูปภาพขนาดใหญ่ */}
      {selectedStudent && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedStudent(null)}
        >
          <div 
            className="bg-[#11131A] border border-white/20 rounded-3xl w-full max-w-sm p-6 text-center space-y-5 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedStudent(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* รูปภาพขนาดใหญ่ คมชัด ไม่แตก */}
            <div className="relative inline-block mx-auto pt-2">
              <img
                src={selectedStudent.avatar}
                alt={selectedStudent.name}
                style={{ imageRendering: 'high-quality' }}
                className="w-52 h-52 rounded-3xl object-cover border-2 border-blue-500/50 shadow-xl mx-auto bg-black/40"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300';
                }}
              />
              <span className="absolute bottom-2 right-2 bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                เลขที่ #{selectedStudent.id}
              </span>
            </div>

            {/* รายละเอียดข้อมูล */}
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 py-1 px-3 rounded-full inline-block">
                รหัสประจำตัว: {selectedStudent.studentId}
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                {selectedStudent.name}
              </h3>
              <p className="text-xs text-slate-400">
                สถานะ: <span className="text-slate-200">{selectedStudent.role}</span>
              </p>
            </div>

            <button
              onClick={() => setSelectedStudent(null)}
              className="w-full py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-semibold shadow-lg shadow-blue-500/25 transition-all"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. OTHER SUB-VIEWS & MODALS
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
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">ยอดเงินกองกลางคงเหลือ</span>
            <Wallet className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-3xl font-bold tracking-tight text-white">
            ฿{formatTHB(summary.balance)}
          </div>
          <div className="text-[11px] text-slate-400 mt-2 flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            อัปเดตแบบเรียลไทม์จากทุกรายการ
          </div>
        </div>

        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">รายรับรวมทั้งหมด</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold tracking-tight text-emerald-400">
            +฿{formatTHB(summary.totalIncome)}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            รวมเงินเก็บสัปดาห์ & ทุนสนับสนุน
          </div>
        </div>

        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">รายจ่ายรวมทั้งหมด</span>
            <TrendingDown className="w-5 h-5 text-rose-400" />
          </div>
          <div className="text-3xl font-bold tracking-tight text-rose-400">
            -฿{formatTHB(summary.totalExpense)}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            ค่าอุปกรณ์การเรียน & กิจกรรม
          </div>
        </div>
      </div>

      <div className="bg-[#11131A] border border-white/10 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">
              รายการธุรกรรมล่าสุด
            </h3>
            <p className="text-xs text-slate-400">
              รายการรับ-จ่ายเงินกองกลาง 5 รายการล่าสุด
            </p>
          </div>
          <button
            onClick={onViewAll}
            className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            ดูทั้งหมด →
          </button>
        </div>

        <div className="space-y-2.5">
          {transactions.slice(0, 5).map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#090A0F] border border-white/10 hover:border-white/20 transition-all gap-3"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    tx.type === 'income'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {tx.type === 'income' ? (
                    <ArrowDownRight className="w-5 h-5" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    {tx.description}
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                    <span>{formatDateTH(tx.date)}</span>
                    <span>•</span>
                    <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10">
                      {tx.category}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div
                  className={`text-sm font-bold ${
                    tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {tx.type === 'income' ? '+' : '-'}฿{formatTHB(tx.amount)}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {tx.verified ? (
                    <span className="text-emerald-400 flex items-center gap-1 justify-end">
                      <CheckCircle2 className="w-3 h-3" /> ตรวจสอบแล้ว
                    </span>
                  ) : (
                    <span className="text-amber-400 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" /> รอตรวจสอบ
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HistoryView({
  transactions,
  canCreateOrEdit,
  canVerify,
  onOpenNew,
  onEdit,
  onDelete,
  onToggleVerify
}) {
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchType = filterType === 'all' || tx.type === filterType;
      const matchText =
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.recordedBy.toLowerCase().includes(searchTerm.toLowerCase());
      return matchType && matchText;
    });
  }, [transactions, filterType, searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#11131A] p-5 rounded-2xl border border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          {['all', 'income', 'expense'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                filterType === t
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'bg-[#090A0F] text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {t === 'all' && 'ทั้งหมด'}
              {t === 'income' && 'รายรับ'}
              {t === 'expense' && 'รายจ่าย'}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="ค้นหารายการ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="bg-[#11131A] border border-white/10 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-[#090A0F]/60 text-slate-400">
                <th className="p-4 font-semibold">วันที่ / รหัส</th>
                <th className="p-4 font-semibold">ประเภท / หมวดหมู่</th>
                <th className="p-4 font-semibold">รายละเอียด</th>
                <th className="p-4 font-semibold text-right">จำนวนเงิน</th>
                <th className="p-4 font-semibold">ผู้บันทึก</th>
                <th className="p-4 font-semibold text-center">สถานะ</th>
                <th className="p-4 font-semibold text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="font-mono text-white font-medium">{formatDateTH(tx.date)}</div>
                    <div className="text-[10px] text-slate-500">{tx.id}</div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-medium mb-1 ${
                        tx.type === 'income'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {tx.type === 'income' ? 'รายรับ' : 'รายจ่าย'}
                    </span>
                    <div className="text-slate-300 truncate max-w-[180px]">{tx.category}</div>
                  </td>
                  <td className="p-4 text-slate-300 max-w-[220px]">
                    <div className="font-medium truncate">{tx.description}</div>
                    {tx.note && <div className="text-[10px] text-slate-500 truncate">{tx.note}</div>}
                  </td>
                  <td
                    className={`p-4 text-right font-bold text-sm ${
                      tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}฿{formatTHB(tx.amount)}
                  </td>
                  <td className="p-4 text-slate-400">
                    <div>{tx.recordedBy}</div>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => onToggleVerify(tx)}
                      disabled={!canVerify}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all ${
                        tx.verified
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      } ${!canVerify ? 'cursor-default' : 'hover:opacity-80'}`}
                      title={canVerify ? 'คลิกเพื่อเปลี่ยนสถานะอนุมัติ' : 'เฉพาะครูที่ปรึกษา'}
                    >
                      {tx.verified ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      <span>{tx.verified ? 'ตรวจสอบแล้ว' : 'รอตรวจสอบ'}</span>
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    {canCreateOrEdit && (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEdit(tx)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
                          title="แก้ไขรายการ"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(tx)}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                          title="ลบรายการ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ReportsView({ transactions, summary, settings, onExportSuccess }) {
  const handleExportCSV = () => {
    const headers = ['ID,Date,Type,Category,Description,Amount,RecordedBy,Verified\n'];
    const rows = transactions.map(
      (t) =>
        `"${t.id}","${t.date}","${t.type}","${t.category}","${t.description.replace(
          /"/g,
          '""'
        )}",${t.amount},"${t.recordedBy}",${t.verified}`
    );
    const blob = new Blob([new Uint8Array([0xef, 0xbb, 0xbf]), headers.concat(rows).join('\n')], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `classroom_fund_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onExportSuccess();
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">รายงานสรุปการเงินและส่งออกข้อมูล</h3>
          <p className="text-xs text-slate-400 mt-1">
            สรุปยอดสุทธิสำหรับห้องเรียน {settings.classroomName} ({settings.semester})
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>ดาวน์โหลดรายงาน CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <PieChart className="w-4 h-4 text-blue-400" />
            <span>สัดส่วนรายรับ vs รายจ่าย</span>
          </h4>
          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">รายรับรวม</span>
                <span className="text-emerald-400 font-bold">฿{formatTHB(summary.totalIncome)}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full bg-emerald-400 rounded-full"
                  style={{ width: `${summary.totalIncome > 0 ? 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">รายจ่ายรวม</span>
                <span className="text-rose-400 font-bold">฿{formatTHB(summary.totalExpense)}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full bg-rose-400 rounded-full"
                  style={{
                    width: `${
                      summary.totalIncome > 0
                        ? Math.min(100, (summary.totalExpense / summary.totalIncome) * 100)
                        : 0
                    }%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-400" />
            <span>ข้อมูลสรุปภาพรวมห้องเรียน</span>
          </h4>
          <div className="grid grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3.5 rounded-xl bg-[#090A0F] border border-white/10">
              <div className="text-slate-400">จำนวนนักเรียน</div>
              <div className="text-base font-bold text-white mt-1">35 คน</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#090A0F] border border-white/10">
              <div className="text-slate-400">เป้าหมายเก็บรายสัปดาห์</div>
              <div className="text-base font-bold text-blue-400 mt-1">฿{settings.weeklyTarget}/คน</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#090A0F] border border-white/10">
              <div className="text-slate-400">รายการธุรกรรมทั้งหมด</div>
              <div className="text-base font-bold text-white mt-1">{transactions.length} รายการ</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#090A0F] border border-white/10">
              <div className="text-slate-400">สถานะกองกลาง</div>
              <div className="text-base font-bold text-emerald-400 mt-1">ปกติ / ปลอดภัย</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsView({ settings, activeRole, onSaveSettings, onResetDemo }) {
  const [formData, setFormData] = useState(settings);
  const isAdmin = activeRole === 'ADVISOR' || activeRole === 'TREASURER';

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(formData);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-1">ตั้งค่าข้อมูลห้องเรียน</h3>
        <p className="text-xs text-slate-400 mb-6">
          แก้ไขชื่อห้องเรียน ภาคเรียน และเป้าหมายการจัดเก็บเงินกองกลาง
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">ชื่อห้องเรียน</label>
            <input
              type="text"
              disabled={!isAdmin}
              value={formData.classroomName}
              onChange={(e) => setFormData({ ...formData, classroomName: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">ภาคเรียน / ปีการศึกษา</label>
            <input
              type="text"
              disabled={!isAdmin}
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">เป้าหมายเงินเก็บต่อสัปดาห์ (บาท/คน)</label>
              <input
                type="number"
                disabled={!isAdmin}
                value={formData.weeklyTarget}
                onChange={(e) => setFormData({ ...formData, weeklyTarget: Number(e.target.value) })}
                className="w-full px-4 py-2.5 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">จำนวนนักเรียนทั้งหมด</label>
              <input
                type="number"
                disabled={true}
                value={CLASSROOM_STUDENTS.length}
                className="w-full px-4 py-2.5 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white opacity-50 cursor-not-allowed"
              />
            </div>
          </div>

          {isAdmin && (
            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onResetDemo}
                className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 text-rose-400 text-xs font-medium border border-rose-500/20 transition-all"
              >
                รีเซ็ตข้อมูลเริ่มต้น
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all"
              >
                บันทึกการตั้งค่า
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function TransactionFormModal({ initialData, activeRole, onClose, onSave }) {
  const [formData, setFormData] = useState(
    initialData || {
      date: new Date().toISOString().slice(0, 10),
      type: 'income',
      category: CATEGORIES.income[0],
      description: '',
      amount: '',
      note: ''
    }
  );

  const categories = formData.type === 'income' ? CATEGORIES.income : CATEGORIES.expense;

  const handleTypeChange = (newType) => {
    setFormData({
      ...formData,
      type: newType,
      category: CATEGORIES[newType][0]
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#11131A] border border-white/15 rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white">
            {initialData ? 'แก้ไขรายการธุรกรรม' : 'เพิ่มรายการใหม่'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#090A0F] rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`py-2 rounded-lg text-xs font-medium transition-all ${
                formData.type === 'income' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              รายรับ (+)
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`py-2 rounded-lg text-xs font-medium transition-all ${
                formData.type === 'expense' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              รายจ่าย (-)
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">วันที่</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">หมวดหมู่</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">รายละเอียดรายการ</label>
            <input
              type="text"
              required
              placeholder="เช่น เก็บเงินห้องสัปดาห์ที่ 3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">จำนวนเงิน (บาท)</label>
            <input
              type="number"
              step="0.01"
              required
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-3 py-2 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">หมายเหตุเพิ่มเติม (ถ้ามี)</label>
            <input
              type="text"
              placeholder="เช่น มีใบเสร็จแนบ"
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              className="w-full px-3 py-2 bg-[#090A0F] border border-white/15 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition-all"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all"
            >
              บันทึกรายการ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteConfirmModal({ transaction, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#11131A] border border-white/15 rounded-3xl w-full max-w-sm p-6 space-y-5 shadow-2xl text-center">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto">
          <Trash2 className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">ยืนยันการลบรายการ</h3>
          <p className="text-xs text-slate-400 mt-1">
            คุณต้องการลบรายการ &quot;{transaction.description}&quot; จำนวน ฿{formatTHB(transaction.amount)} ใช่หรือไม่?
          </p>
        </div>
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition-all"
          >
            ยกเลิก
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-semibold shadow-lg shadow-rose-500/20 transition-all"
          >
            ยืนยันลบ
          </button>
        </div>
      </div>
    </div>
  );
}

function AuditLogModal({ logs, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#11131A] border border-white/15 rounded-3xl w-full max-w-2xl p-6 space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">ประวัติการตรวจสอบและแก้ไขข้อมูล (Audit Log)</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1 divide-y divide-white/5">
          {logs.map((log) => (
            <div key={log.id} className="pt-3 first:pt-0 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-blue-400">{log.action}</span>
                <span className="text-slate-500 font-mono">{log.timestamp}</span>
              </div>
              <div className="text-slate-300">{log.detail}</div>
              <div className="text-[10px] text-slate-500">โดย: {log.actor}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [activeRole, setActiveRole] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ROLE) || 'TREASURER';
  });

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
      return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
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
    const currentMonthPrefix = '2026-12';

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
    showToast('รีเซ็ตข้อมูลตัวอย่างกลับสู่ค่าเริ่มต้นแล้ว');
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
            <button
              onClick={() => setActiveTab('landing')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/25 transition-colors">
                <Wallet className="w-5 h-5" />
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
                บทบาทจำลอง:
              </span>
              {Object.values(ROLES).map((role) => {
                const isSelected = activeRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => {
                      setActiveRole(role.id);
                      showToast(`เปลี่ยนบทบาทเป็น "${role.label}" (${role.userName})`, 'info');
                    }}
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
                  </button>
                );
              })}
            </div>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto pb-2 no-scrollbar">
            {[
              { id: 'landing', label: 'หน้าแรก', icon: Home },
              { id: 'dashboard', label: 'แดชบอร์ด', icon: LayoutDashboard },
              { id: 'members', label: 'ทำเนียบสมาชิก (35)', icon: Users },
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
              - {currentRoleInfo.description}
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
                บันทึกรายรับ–รายจ่าย • คำนวณยอดคงเหลืออัตโนมัติ • พร้อมทำเนียบรายชื่อสมาชิก 35 คน
                สำหรับห้องเรียน {settings.classroomName}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
                >
                  <span>เข้าสู่แดชบอร์ดจัดการเงิน</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab('members')}
                  className="px-6 py-3 rounded-xl bg-[#11131A] hover:bg-white/5 text-slate-200 border border-white/10 font-medium text-sm transition-all flex items-center gap-2"
                >
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>ดูทำเนียบสมาชิก (35 คน)</span>
                </button>
              </div>
            </section>

            <TiltedGridHero onStart={() => setActiveTab('dashboard')} />
          </div>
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

        {activeTab === 'members' && <MembersDirectoryView />}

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
              หมายเหตุ: ข้อมูลรายชื่อ 35 คนผูกกับรูปภาพในโฟลเดอร์ /images เรียบร้อยแล้ว
            </span>
          </div>
          <div>Classroom Fund • ภาษาไทย (THB) • รองรับมือถือ & iPad</div>
        </div>
      </footer>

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
}import React, { useState, useEffect, useMemo } from 'react';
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

// ============================================================================
// 1. CONFIG & INITIAL DATA (ข้อมูลสมาชิกและรายการเริ่มต้น)
// ============================================================================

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

// สร้างรายชื่อสมาชิก 31 คนพร้อมรูปภาพ /1.jpg ถึง /31.jpg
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
  },
  {
    id: 'TX-1002',
    date: '2026-12-03',
    type: 'expense',
    category: 'ค่าทำความสะอาด/ของใช้ห้อง',
    description: 'ซื้อไม้กวาดและถังขยะใหม่',
    amount: 185,
    recordedBy: 'น.ส.ณัฐธิดา รักเรียน',
    verified: true,
    note: 'มีใบเสร็จ'
  }
];

const INITIAL_SETTINGS = {
  classroomName: 'ม.5/2 (แผนการเรียนวิทย์-คณิต)',
  semester: 'ภาคเรียนที่ 2/2569',
  weeklyTarget: 20,
  advisorPin: '9999'
};

// ============================================================================
// 2. UTILITY FUNCTIONS
// ============================================================================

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

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeRole, setActiveRole] = useState<'ADVISOR' | 'TREASURER' | 'STUDENT'>('STUDENT');
  const [isAdvisorUnlocked, setIsAdvisorUnlocked] = useState(false);
  const [isAdvisorModalOpen, setIsAdvisorModalOpen] = useState(false);
  const [advisorPinInput, setAdvisorPinInput] = useState('');
  const [advisorPinError, setAdvisorPinError] = useState('');

  // โหลดข้อมูลจาก localStorage (หากไม่มีให้ใช้ค่าเริ่มต้น)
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

  // บันทึกลง localStorage อัตโนมัติเมื่อข้อมูลเปลี่ยน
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
      {/* Header */}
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

            {/* ตัวเลือกบทบาท */}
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

          {/* Navigation Tabs */}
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

      {/* Sub-header สถานะ */}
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

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* แท็บ: แดชบอร์ด */}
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

        {/* แท็บ: สมาชิกในห้อง (แสดงรูป 1.jpg - 31.jpg) */}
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

        {/* แท็บ: ประวัติรายการ */}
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

        {/* แท็บ: ส่งออกรายงาน */}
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

      {/* Modal รหัสผ่านครูที่ปรึกษา */}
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

      {/* Modal เพิ่ม/แก้ไขรายการ */}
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