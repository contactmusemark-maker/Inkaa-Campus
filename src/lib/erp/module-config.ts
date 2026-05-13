import type { ElementType } from 'react';
import {
  BadgeIndianRupee,
  BarChart3,
  BedDouble,
  Bot,
  BookOpen,
  BriefcaseBusiness,
  Bus,
  CalendarCheck,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  Megaphone,
  MessageSquareText,
  Library,
  Package,
  QrCode,
  Route,
  School,
  ShieldAlert,
  Smartphone,
  Trophy,
  Upload,
  UserCheck,
  UsersRound,
  WalletCards,
} from 'lucide-react';

export type ErpModuleKey =
  | 'students'
  | 'staff'
  | 'attendance'
  | 'finance'
  | 'exams'
  | 'timetable'
  | 'library'
  | 'hostel'
  | 'transport'
  | 'ai'
  | 'admissions_ai'
  | 'parent_portal'
  | 'student_portal'
  | 'communications'
  | 'advanced_ops'
  | 'compliance'
  | 'integrations'
  | 'super_admin';

export interface ModuleMetric {
  label: string;
  value: string;
  delta: string;
}

export interface ModuleAction {
  label: string;
  icon: ElementType;
}

export interface ModuleTable {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface ModuleConfig {
  key: ErpModuleKey;
  title: string;
  eyebrow: string;
  description: string;
  currentPath: string;
  icon: ElementType;
  primaryAction: string;
  metrics: ModuleMetric[];
  actions: ModuleAction[];
  table: ModuleTable;
  analytics: string[];
  emptyState: string;
}

export const erpModules: Record<ErpModuleKey, ModuleConfig> = {
  students: {
    key: 'students',
    title: 'Student Management',
    eyebrow: 'Admissions, profiles, records',
    description: 'Run admissions, parent linking, class allocation, roll numbers, documents, medical records, transport details, academic history, and promotions.',
    currentPath: '/student-management',
    icon: GraduationCap,
    primaryAction: 'Admit student',
    metrics: [
      { label: 'Active students', value: '2,847', delta: '+128 this term' },
      { label: 'Pending documents', value: '74', delta: '12 urgent' },
      { label: 'Promotion ready', value: '91%', delta: 'Grade rules synced' },
    ],
    actions: [
      { label: 'Bulk import', icon: Upload },
      { label: 'Generate roll numbers', icon: School },
      { label: 'Export CSV/PDF', icon: ClipboardList },
      { label: 'Promotion run', icon: Trophy },
    ],
    table: {
      title: 'Recent student operations',
      columns: ['Student', 'Class', 'Parent', 'Status', 'Next step'],
      rows: [
        ['Aarav Sharma', '10-A', 'Rajesh Sharma', 'Documents verified', 'Generate ID card'],
        ['Priya Nair', '10-A', 'Suresh Nair', 'Transport pending', 'Assign pickup point'],
        ['Rohan Kapoor', '10-A', 'Vikram Kapoor', 'Fee hold', 'Finance approval'],
      ],
    },
    analytics: ['Admission conversion by source', 'Class strength distribution', 'Missing document risk', 'AI duplicate profile detection'],
    emptyState: 'No students match the selected filters.',
  },
  staff: {
    key: 'staff',
    title: 'Staff Management',
    eyebrow: 'Teachers, payroll, leave',
    description: 'Manage teacher profiles, payroll overview, leave approvals, attendance, salary slips, performance tracking, and timetable assignment.',
    currentPath: '/staff-management',
    icon: UserCheck,
    primaryAction: 'Add staff member',
    metrics: [
      { label: 'Active staff', value: '186', delta: '+9 onboarded' },
      { label: 'Leave requests', value: '14', delta: '5 awaiting approval' },
      { label: 'Payroll status', value: '82%', delta: 'May payroll locked' },
    ],
    actions: [
      { label: 'Assign timetable', icon: CalendarCheck },
      { label: 'Create salary slip', icon: WalletCards },
      { label: 'Review performance', icon: Trophy },
      { label: 'Export payroll', icon: ClipboardList },
    ],
    table: {
      title: 'Staff operations',
      columns: ['Teacher', 'Department', 'Attendance', 'Payroll', 'Next step'],
      rows: [
        ['Neha Rao', 'Mathematics', '96%', 'Processed', 'Publish slip'],
        ['Arun Menon', 'Science', '88%', 'Pending', 'Approve leave'],
        ['Fatima Khan', 'English', '94%', 'Processed', 'Assign Grade 9-B'],
      ],
    },
    analytics: ['Leave trends', 'Attendance by department', 'Payroll variance', 'Performance observations'],
    emptyState: 'No staff records found.',
  },
  attendance: {
    key: 'attendance',
    title: 'Attendance System',
    eyebrow: 'Daily grids, QR, biometric sync',
    description: 'Track student and teacher attendance with daily grids, reports, late arrivals, QR attendance UI, offline capture, biometric sync, trends, and AI anomaly alerts.',
    currentPath: '/attendance',
    icon: CalendarCheck,
    primaryAction: 'Mark attendance',
    metrics: [
      { label: 'Today present', value: '92.4%', delta: '-1.8% vs avg' },
      { label: 'Late arrivals', value: '37', delta: 'Grade 10 spike' },
      { label: 'Offline sync', value: '4', delta: 'devices pending' },
    ],
    actions: [
      { label: 'Open daily grid', icon: CalendarCheck },
      { label: 'Launch QR mode', icon: QrCode },
      { label: 'Sync biometric', icon: ShieldAlert },
      { label: 'Export report', icon: ClipboardList },
    ],
    table: {
      title: 'Attendance exceptions',
      columns: ['Group', 'Present', 'Late', 'Signal', 'Action'],
      rows: [
        ['Grade 10-A', '84%', '11', 'AI anomaly', 'Notify class teacher'],
        ['Teachers', '97%', '2', 'Normal', 'Close day'],
        ['Grade 7-B', '89%', '7', 'Transport delay', 'Notify parents'],
      ],
    },
    analytics: ['Weekly heatmap', 'Monthly trendline', 'Late-arrival cohorts', 'AI absence anomaly alerts'],
    emptyState: 'No attendance records for the selected day.',
  },
  finance: {
    key: 'finance',
    title: 'Fees & Finance',
    eyebrow: 'Fees, Razorpay, invoices',
    description: 'Manage fee structures, installments, Razorpay payments, GST invoices, receipt downloads, defaulters, scholarships, expenses, subscriptions, and webhook verification.',
    currentPath: '/fees-finance',
    icon: BadgeIndianRupee,
    primaryAction: 'Create fee plan',
    metrics: [
      { label: 'Collected', value: '₹42.8L', delta: '+12% MoM' },
      { label: 'Defaulters', value: '126', delta: '₹9.4L overdue' },
      { label: 'Scholarships', value: '₹3.2L', delta: '48 students' },
    ],
    actions: [
      { label: 'Collect payment', icon: BadgeIndianRupee },
      { label: 'Generate invoice', icon: ClipboardList },
      { label: 'Razorpay order', icon: WalletCards },
      { label: 'Export receipts', icon: Upload },
    ],
    table: {
      title: 'Finance queue',
      columns: ['Account', 'Amount', 'Status', 'Mode', 'Action'],
      rows: [
        ['Rohan Kapoor', '₹42,000', 'Overdue', 'Installment', 'Send reminder'],
        ['Priya Nair', '₹18,500', 'Partial', 'Razorpay', 'Reconcile'],
        ['Aditya Kumar', '₹0', 'Paid', 'UPI', 'Download receipt'],
      ],
    },
    analytics: ['Collection trend', 'Defaulter aging', 'Scholarship impact', 'Expense category burn'],
    emptyState: 'No financial records match this filter.',
  },
  exams: {
    key: 'exams',
    title: 'Exams & Results',
    eyebrow: 'Scheduling, marks, report cards',
    description: 'Plan exams, enter marks, calculate GPA, rank students, generate report cards, configure auto grading, and inspect subject analytics.',
    currentPath: '/exams-results',
    icon: ClipboardList,
    primaryAction: 'Schedule exam',
    metrics: [
      { label: 'Upcoming exams', value: '18', delta: '6 this week' },
      { label: 'Marks pending', value: '341', delta: 'Science high priority' },
      { label: 'Avg GPA', value: '8.1', delta: '+0.3 term trend' },
    ],
    actions: [
      { label: 'Marks entry', icon: ClipboardList },
      { label: 'Generate report cards', icon: Trophy },
      { label: 'Auto grade', icon: ShieldAlert },
      { label: 'Subject analytics', icon: BarChart3 },
    ],
    table: {
      title: 'Exam operations',
      columns: ['Exam', 'Class', 'Marks', 'Grading', 'Action'],
      rows: [
        ['Mid Term Mathematics', '10-A', '78% entered', 'GPA ready', 'Validate ranks'],
        ['Science Practical', '9-B', '41% entered', 'Rubric pending', 'Notify teachers'],
        ['English Unit Test', '8-C', 'Complete', 'Published', 'Download cards'],
      ],
    },
    analytics: ['Subject performance', 'Rank distribution', 'Question difficulty', 'At-risk students'],
    emptyState: 'No exams scheduled.',
  },
  timetable: {
    key: 'timetable',
    title: 'Timetable Management',
    eyebrow: 'Drag, allocate, detect conflicts',
    description: 'Build drag-and-drop timetables with conflict detection, room allocation, teacher allocation, and workload balancing.',
    currentPath: '/timetable-management',
    icon: CalendarCheck,
    primaryAction: 'Create timetable',
    metrics: [
      { label: 'Sections planned', value: '42', delta: '8 drafts' },
      { label: 'Conflicts', value: '7', delta: '3 teacher overlaps' },
      { label: 'Room usage', value: '76%', delta: 'Lab slots tight' },
    ],
    actions: [
      { label: 'Drag planner', icon: CalendarCheck },
      { label: 'Detect conflicts', icon: ShieldAlert },
      { label: 'Allocate rooms', icon: School },
      { label: 'Publish timetable', icon: Upload },
    ],
    table: {
      title: 'Timetable conflicts',
      columns: ['Slot', 'Teacher', 'Room', 'Issue', 'Fix'],
      rows: [
        ['Mon P3', 'Neha Rao', 'Room 204', 'Teacher overlap', 'Move Grade 8-B'],
        ['Tue P5', 'Science Lab', 'Lab 1', 'Room double-booked', 'Use Lab 2'],
        ['Fri P2', 'Arun Menon', 'Room 109', 'Load limit', 'Assign substitute'],
      ],
    },
    analytics: ['Teacher load', 'Room utilization', 'Conflict density', 'Free-period coverage'],
    emptyState: 'No timetable blocks created.',
  },
  library: {
    key: 'library',
    title: 'Library Management',
    eyebrow: 'Inventory, barcode, fines',
    description: 'Manage book inventory, barcode-ready copies, issue and return workflows, reservations, and fine tracking.',
    currentPath: '/library-management',
    icon: Library,
    primaryAction: 'Add book',
    metrics: [
      { label: 'Books', value: '18,420', delta: '+240 added' },
      { label: 'Issued', value: '1,126', delta: '74 overdue' },
      { label: 'Fines', value: '₹18,900', delta: 'May cycle' },
    ],
    actions: [
      { label: 'Scan barcode', icon: QrCode },
      { label: 'Issue book', icon: BookOpen },
      { label: 'Return book', icon: ClipboardList },
      { label: 'Export inventory', icon: Upload },
    ],
    table: {
      title: 'Library queue',
      columns: ['Book', 'Borrower', 'Due', 'Fine', 'Action'],
      rows: [
        ['Physics Lab Manual', 'Aryan Singh', 'Today', '₹0', 'Collect'],
        ['The Guide', 'Meera Nair', 'Overdue', '₹120', 'Notify'],
        ['History Atlas', 'Grade 8-B', 'Tomorrow', '₹0', 'Reserve'],
      ],
    },
    analytics: ['Issue trends', 'Overdue heatmap', 'Popular categories', 'Fine aging'],
    emptyState: 'No library records found.',
  },
  hostel: {
    key: 'hostel',
    title: 'Hostel Management',
    eyebrow: 'Rooms, visitors, complaints',
    description: 'Manage room allocation, bed occupancy, visitor logs, complaints, hostel attendance, and safety follow-ups.',
    currentPath: '/hostel-management',
    icon: BedDouble,
    primaryAction: 'Allocate room',
    metrics: [
      { label: 'Occupancy', value: '82%', delta: '34 beds free' },
      { label: 'Visitors today', value: '19', delta: 'All verified' },
      { label: 'Complaints', value: '8', delta: '2 urgent' },
    ],
    actions: [
      { label: 'Assign bed', icon: BedDouble },
      { label: 'Visitor entry', icon: UserCheck },
      { label: 'Hostel attendance', icon: CalendarCheck },
      { label: 'Resolve complaint', icon: ShieldAlert },
    ],
    table: {
      title: 'Hostel operations',
      columns: ['Student', 'Room', 'Attendance', 'Issue', 'Action'],
      rows: [
        ['Sneha Patel', 'B-204', 'Present', 'None', 'Close'],
        ['Vikram Joshi', 'A-118', 'Present', 'Maintenance', 'Assign staff'],
        ['Siddharth Rao', 'C-022', 'Out pass', 'Return 7 PM', 'Notify warden'],
      ],
    },
    analytics: ['Occupancy by block', 'Complaint aging', 'Visitor patterns', 'Night attendance exceptions'],
    emptyState: 'No hostel records found.',
  },
  transport: {
    key: 'transport',
    title: 'Transport Management',
    eyebrow: 'Routes, drivers, tracking',
    description: 'Manage bus routes, pickup points, driver profiles, parent notifications, vehicle assignment, and live tracking structure.',
    currentPath: '/transport-management',
    icon: Bus,
    primaryAction: 'Create route',
    metrics: [
      { label: 'Routes', value: '24', delta: '3 optimized' },
      { label: 'Students onboard', value: '1,046', delta: '+31 this month' },
      { label: 'Live vehicles', value: '21', delta: '2 offline devices' },
    ],
    actions: [
      { label: 'Route planner', icon: Route },
      { label: 'Add pickup point', icon: School },
      { label: 'Notify parents', icon: Upload },
      { label: 'Sync GPS', icon: ShieldAlert },
    ],
    table: {
      title: 'Transport operations',
      columns: ['Route', 'Driver', 'Students', 'Signal', 'Action'],
      rows: [
        ['Route 1 - Koramangala', 'Ramesh K', '64', 'On time', 'View map'],
        ['Route 3 - Whitefield', 'Mahesh P', '72', 'Delay 12m', 'Notify parents'],
        ['Route 5 - Jayanagar', 'Iqbal S', '51', 'GPS offline', 'Sync device'],
      ],
    },
    analytics: ['Delay trends', 'Pickup load', 'Vehicle utilization', 'Parent notification delivery'],
    emptyState: 'No transport routes found.',
  },
  ai: {
    key: 'ai',
    title: 'AI Command Center',
    eyebrow: 'Copilots, predictions, moderation',
    description: 'Operate AI report cards, homework generation, exam paper building, chatbot assistance, attendance anomalies, defaulter prediction, early warning, career guidance, interview coaching, lesson plans, and content moderation.',
    currentPath: '/ai-dashboard',
    icon: Bot,
    primaryAction: 'Run AI workflow',
    metrics: [
      { label: 'AI insights', value: '1,284', delta: '+22% this week' },
      { label: 'Risk alerts', value: '76', delta: '18 high priority' },
      { label: 'Tokens used', value: '8.2M', delta: '₹18.4k estimated' },
    ],
    actions: [
      { label: 'Report card generator', icon: FileCheck2 },
      { label: 'Homework builder', icon: BookOpen },
      { label: 'Exam paper builder', icon: ClipboardList },
      { label: 'Chatbot assistant', icon: MessageSquareText },
    ],
    table: {
      title: 'AI recommendations',
      columns: ['Signal', 'Student / Cohort', 'Confidence', 'Risk', 'Recommendation'],
      rows: [
        ['Attendance anomaly', 'Grade 10-A', '94%', 'High', 'Notify principal and class teacher'],
        ['Fee defaulter prediction', '126 accounts', '87%', 'Medium', 'Trigger payment nudges'],
        ['Career guidance', 'Grade 12 Science', '91%', 'Low', 'Schedule counselling sessions'],
      ],
    },
    analytics: ['Student risk prediction', 'AI token cost by module', 'Moderation queue', 'Early warning trend'],
    emptyState: 'No AI recommendations yet.',
  },
  admissions_ai: {
    key: 'admissions_ai',
    title: 'AI Admission Assistant',
    eyebrow: 'Smart forms, class fit, documents',
    description: 'Guide applicants through smart admission forms, class recommendations, risk scoring, duplicate checks, and document verification flows.',
    currentPath: '/ai-admissions',
    icon: GraduationCap,
    primaryAction: 'Start smart admission',
    metrics: [
      { label: 'Applications', value: '342', delta: '+38 this week' },
      { label: 'Auto-verified', value: '71%', delta: 'Documents clean' },
      { label: 'Risk reviews', value: '19', delta: 'Needs admin check' },
    ],
    actions: [
      { label: 'Recommend class', icon: Bot },
      { label: 'Verify documents', icon: FileCheck2 },
      { label: 'Risk score', icon: ShieldAlert },
      { label: 'Convert to student', icon: UserCheck },
    ],
    table: {
      title: 'Admission intelligence queue',
      columns: ['Applicant', 'Suggested class', 'Score', 'Document status', 'Action'],
      rows: [
        ['Ira Kapoor', 'Grade 6', '92', 'Verified', 'Approve'],
        ['Vivaan Shah', 'Grade 8', '76', 'Aadhaar pending', 'Request document'],
        ['Naina Das', 'Grade 3', '88', 'Duplicate check', 'Review'],
      ],
    },
    analytics: ['Conversion funnel', 'Document verification SLA', 'Class fit distribution', 'Risk bands'],
    emptyState: 'No admission applications found.',
  },
  parent_portal: {
    key: 'parent_portal',
    title: 'Parent Portal',
    eyebrow: 'Progress, payments, chat, panic',
    description: 'Give parents child progress, fee payments, attendance, teacher chat, AI summaries, homework, timetable, notifications, and panic-button escalation.',
    currentPath: '/parent-portal',
    icon: UsersRound,
    primaryAction: 'Notify parents',
    metrics: [
      { label: 'Parent logins', value: '1,934', delta: '+14% weekly' },
      { label: 'Unread chats', value: '83', delta: '12 urgent' },
      { label: 'Panic alerts', value: '0', delta: 'All clear' },
    ],
    actions: [
      { label: 'Teacher chat', icon: MessageSquareText },
      { label: 'AI progress summary', icon: Bot },
      { label: 'Pay fee', icon: BadgeIndianRupee },
      { label: 'Panic workflow', icon: ShieldAlert },
    ],
    table: {
      title: 'Parent engagement',
      columns: ['Child', 'Parent', 'Last update', 'Status', 'Next step'],
      rows: [
        ['Aarav Sharma', 'Rajesh Sharma', 'Homework viewed', 'Healthy', 'Weekly summary'],
        ['Priya Nair', 'Suresh Nair', 'Fee reminder', 'Action needed', 'Send payment link'],
        ['Rohan Kapoor', 'Vikram Kapoor', 'Attendance alert', 'Risk', 'Teacher call'],
      ],
    },
    analytics: ['Engagement trend', 'Payment conversion', 'Chat response SLA', 'AI progress sentiment'],
    emptyState: 'No parent portal activity yet.',
  },
  student_portal: {
    key: 'student_portal',
    title: 'Student Portal',
    eyebrow: 'LMS, quizzes, results, video',
    description: 'Give students assignments, LMS content, quizzes, results, attendance, timetable, video classes, and progress tracking.',
    currentPath: '/student-portal',
    icon: BookOpen,
    primaryAction: 'Publish learning item',
    metrics: [
      { label: 'Assignments due', value: '426', delta: '89 due today' },
      { label: 'Quiz average', value: '78%', delta: '+4% this term' },
      { label: 'Video attendance', value: '91%', delta: 'Live classes stable' },
    ],
    actions: [
      { label: 'Create quiz', icon: ClipboardList },
      { label: 'Upload lesson', icon: Upload },
      { label: 'Start video class', icon: Smartphone },
      { label: 'Track progress', icon: BarChart3 },
    ],
    table: {
      title: 'Student learning queue',
      columns: ['Item', 'Class', 'Completion', 'Signal', 'Action'],
      rows: [
        ['Algebra worksheet', '8-B', '82%', 'Normal', 'Review submissions'],
        ['Biology quiz', '10-A', '66%', 'Needs support', 'Assign remedial'],
        ['History video class', '9-C', '91%', 'Healthy', 'Publish recording'],
      ],
    },
    analytics: ['Assignment completion', 'Quiz mastery', 'Video participation', 'Progress trajectory'],
    emptyState: 'No learning records found.',
  },
  communications: {
    key: 'communications',
    title: 'Communication Hub',
    eyebrow: 'Messaging, announcements, notifications',
    description: 'Run internal messaging, announcement boards, PTM scheduling, WhatsApp-ready workflows, push notifications, email notifications, and SMS architecture.',
    currentPath: '/communications',
    icon: Megaphone,
    primaryAction: 'Create announcement',
    metrics: [
      { label: 'Messages', value: '12,840', delta: '+9% weekly' },
      { label: 'Announcements', value: '48', delta: '6 scheduled' },
      { label: 'Delivery rate', value: '98.7%', delta: 'WhatsApp ready' },
    ],
    actions: [
      { label: 'Internal message', icon: MessageSquareText },
      { label: 'Schedule PTM', icon: CalendarCheck },
      { label: 'Push notification', icon: Smartphone },
      { label: 'WhatsApp template', icon: Megaphone },
    ],
    table: {
      title: 'Communication queue',
      columns: ['Campaign', 'Audience', 'Channel', 'Delivery', 'Action'],
      rows: [
        ['Fee reminder', 'Parents Grade 10', 'WhatsApp', '97%', 'Re-send failed'],
        ['Sports day', 'All campus', 'Push + Email', '99%', 'View analytics'],
        ['PTM scheduler', 'Grade 8', 'SMS-ready', 'Draft', 'Publish'],
      ],
    },
    analytics: ['Channel delivery', 'PTM attendance', 'Response times', 'Announcement reach'],
    emptyState: 'No communication records found.',
  },
  advanced_ops: {
    key: 'advanced_ops',
    title: 'Advanced Operations',
    eyebrow: 'Curriculum, assets, visitors, cafeteria',
    description: 'Track syllabus, curriculum mapping, co-curricular activity, conduct logs, placements, alumni, classroom bookings, assets, visitors, cafeteria, and lost-and-found.',
    currentPath: '/advanced-operations',
    icon: Package,
    primaryAction: 'Create operation',
    metrics: [
      { label: 'Syllabus progress', value: '74%', delta: 'On track' },
      { label: 'Assets tracked', value: '4,821', delta: '126 need audit' },
      { label: 'Visitor check-ins', value: '58', delta: 'Today' },
    ],
    actions: [
      { label: 'Map curriculum', icon: BookOpen },
      { label: 'Book classroom', icon: School },
      { label: 'Log conduct', icon: ShieldAlert },
      { label: 'Track asset', icon: Package },
    ],
    table: {
      title: 'Operations board',
      columns: ['Module', 'Owner', 'Progress', 'Risk', 'Action'],
      rows: [
        ['Syllabus tracker', 'Academic coordinator', '74%', 'Low', 'Review gaps'],
        ['Inventory audit', 'Operations', '48%', 'Medium', 'Assign staff'],
        ['Visitor management', 'Security', 'Live', 'Low', 'Export log'],
      ],
    },
    analytics: ['Syllabus burnup', 'Asset lifecycle', 'Conduct patterns', 'Cafeteria usage'],
    emptyState: 'No advanced operations records found.',
  },
  compliance: {
    key: 'compliance',
    title: 'Compliance & Reporting',
    eyebrow: 'Government, accreditation, RTI',
    description: 'Generate government reports, manage accreditation evidence, audit trail dashboards, RTI workflows, and grant or funding trackers.',
    currentPath: '/compliance-reporting',
    icon: FileCheck2,
    primaryAction: 'Create report',
    metrics: [
      { label: 'Reports due', value: '11', delta: '3 this month' },
      { label: 'Audit events', value: '92k', delta: 'Retained' },
      { label: 'Grants tracked', value: '₹2.4Cr', delta: '5 active' },
    ],
    actions: [
      { label: 'Government report', icon: FileCheck2 },
      { label: 'Accreditation evidence', icon: Trophy },
      { label: 'RTI request', icon: ShieldAlert },
      { label: 'Grant tracker', icon: BadgeIndianRupee },
    ],
    table: {
      title: 'Compliance queue',
      columns: ['Record', 'Owner', 'Due', 'Status', 'Action'],
      rows: [
        ['UDISE annual report', 'Principal', 'May 30', 'Draft', 'Complete'],
        ['NAAC evidence', 'Admin office', 'June 12', 'Collecting', 'Upload files'],
        ['RTI-2026-014', 'Legal', 'May 18', 'Open', 'Prepare response'],
      ],
    },
    analytics: ['Audit log volume', 'Report SLA', 'Funding pipeline', 'Evidence readiness'],
    emptyState: 'No compliance records found.',
  },
  integrations: {
    key: 'integrations',
    title: 'Integrations',
    eyebrow: 'Classroom, Zoom, Meet, KYC, banking',
    description: 'Prepare connectors for Google Classroom, Zoom, Google Meet, DigiLocker, Aadhaar KYC, Razorpay, WhatsApp, and bank reconciliation.',
    currentPath: '/integrations',
    icon: Smartphone,
    primaryAction: 'Connect app',
    metrics: [
      { label: 'Connectors', value: '8', delta: '3 ready for OAuth' },
      { label: 'Sync jobs', value: '42', delta: '2 failed' },
      { label: 'Webhook health', value: '99.4%', delta: 'Stable' },
    ],
    actions: [
      { label: 'Google Classroom', icon: BookOpen },
      { label: 'Zoom / Meet', icon: Smartphone },
      { label: 'DigiLocker KYC', icon: ShieldAlert },
      { label: 'Bank reconciliation', icon: BadgeIndianRupee },
    ],
    table: {
      title: 'Integration readiness',
      columns: ['Integration', 'Mode', 'Status', 'Last sync', 'Action'],
      rows: [
        ['Razorpay', 'Webhook', 'Configured', 'Today', 'View payments'],
        ['WhatsApp', 'Template API', 'Ready', 'Pending', 'Connect provider'],
        ['Google Classroom', 'OAuth', 'Draft', 'Never', 'Add credentials'],
      ],
    },
    analytics: ['Sync success rate', 'Webhook latency', 'Provider errors', 'Data freshness'],
    emptyState: 'No integrations configured.',
  },
  super_admin: {
    key: 'super_admin',
    title: 'Super Admin Panel',
    eyebrow: 'Platform, revenue, health',
    description: 'Manage schools, revenue analytics, AI token usage, audit logs, subscriptions, platform health, and product usage analytics.',
    currentPath: '/super-admin',
    icon: BriefcaseBusiness,
    primaryAction: 'Add school',
    metrics: [
      { label: 'Schools', value: '128', delta: '+7 this month' },
      { label: 'MRR', value: '₹38.4L', delta: '+11.2%' },
      { label: 'Platform health', value: '99.95%', delta: 'All regions green' },
    ],
    actions: [
      { label: 'Manage schools', icon: School },
      { label: 'Revenue analytics', icon: BarChart3 },
      { label: 'AI token usage', icon: Bot },
      { label: 'Audit logs', icon: ShieldAlert },
    ],
    table: {
      title: 'Tenant operations',
      columns: ['School', 'Plan', 'Usage', 'Health', 'Action'],
      rows: [
        ['Springdale International', 'Growth', '78%', 'Healthy', 'Open tenant'],
        ['Northstar College', 'Enterprise', '92%', 'AI high use', 'Review tokens'],
        ['Lotus Public School', 'Starter', '41%', 'Payment due', 'Subscription'],
      ],
    },
    analytics: ['MRR growth', 'AI token usage', 'Tenant health score', 'Feature adoption'],
    emptyState: 'No tenant records found.',
  },
};

export const erpModuleList = Object.values(erpModules);
