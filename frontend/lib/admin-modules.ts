import {
    Award,
    BarChart3,
    BellRing,
    BookOpen,
    CalendarDays,
    ClipboardList,
    FileText,
    FolderLock,
    Globe,
    GraduationCap,
    IndianRupee,
    MessageSquareWarning,
    ShieldCheck,
    Sparkles,
    Users,
    type LucideIcon,
} from "lucide-react"

/*
 * Modules of the PPES Admin dashboard demo.
 * Everything here except the gallery link is SAMPLE content for a preview.
 * Names are placeholders ("Student A") and numbers are made up: nothing is real.
 */

export interface SampleTable {
    title: string
    columns: string[]
    rows: string[][]
}

export interface SampleChart {
    title: string
    data: { label: string; value: number }[]
}

export interface AdminModule {
    slug: string
    title: string
    icon: LucideIcon
    /** Tailwind classes for the icon badge */
    accent: string
    summary: string
    /** Planned features, from the PPES admin vision */
    features: string[]
    /** Buttons shown (disabled) on the preview */
    actions: string[]
    /** Summary tiles; values stay "—" in the demo */
    stats?: { label: string; value: string }[]
    chart?: SampleChart
    table?: SampleTable
    note?: string
}

export const adminModules: AdminModule[] = [
    {
        slug: "users",
        title: "Users",
        icon: Users,
        accent: "bg-sky/10 text-sky",
        summary: "Students, educators, staff, Special-15 and schools, with role-based permissions.",
        features: [
            "View, approve, edit and deactivate student accounts",
            "Verify and approve PPES educators",
            "Add administrators, coordinators and employees",
            "Manage Special-15 core team members and assignments",
            "Register and manage associated schools",
            "Review submitted documents for profile verification",
            "Give each staff member only the permissions they need",
        ],
        actions: ["Add user", "Manage roles"],
        stats: [
            { label: "Students", value: "—" },
            { label: "Educators", value: "—" },
            { label: "Staff", value: "—" },
            { label: "Schools", value: "—" },
        ],
        table: {
            title: "Recent registrations",
            columns: ["Name", "Role", "Class", "Status"],
            rows: [
                ["Student A", "Student", "Class 8", "Pending"],
                ["Student B", "Student", "Class 10", "Approved"],
                ["Educator C", "Educator", "—", "Verifying"],
                ["Coordinator D", "Staff", "—", "Active"],
            ],
        },
    },
    {
        slug: "exams",
        title: "Examinations",
        icon: GraduationCap,
        accent: "bg-saffron/10 text-saffron",
        summary: "Create exams, take registrations, run centres, publish results and certificates.",
        features: [
            "Create a new examination and choose eligible classes (5th–10th)",
            "Set registration fees and opening / closing dates",
            "Upload syllabus and guidelines",
            "Create examination centres and assign invigilators",
            "Upload question papers securely",
            "Manage answer sheets and evaluation",
            "Publish results, merit lists and rankings",
            "Issue digital certificates and track participation",
        ],
        actions: ["Create exam", "Publish results"],
        stats: [
            { label: "Active", value: "—" },
            { label: "Upcoming", value: "—" },
            { label: "Registrations", value: "—" },
            { label: "Centres", value: "—" },
        ],
        chart: {
            title: "Registrations by class (sample)",
            data: [
                { label: "5th", value: 18 },
                { label: "6th", value: 24 },
                { label: "7th", value: 30 },
                { label: "8th", value: 27 },
                { label: "9th", value: 21 },
                { label: "10th", value: 15 },
            ],
        },
        table: {
            title: "Examinations",
            columns: ["Exam", "Classes", "Registration", "Status"],
            rows: [
                ["Sample Scholarship Exam", "5th–10th", "Open", "Upcoming"],
                ["Sample Reasoning Test", "8th–10th", "Closed", "Evaluation"],
                ["Sample Olympiad", "5th–7th", "Not open", "Draft"],
            ],
        },
    },
    {
        slug: "educators",
        title: "Certified Educators",
        icon: Award,
        accent: "bg-gold/15 text-gold",
        summary: "Educator applications, verification, study material and partnership certificates.",
        features: [
            "Receive and review educator registration applications",
            "Approve or reject registrations",
            "Maintain educator profiles and students taught",
            "Distribute certified study materials",
            "Assign expert sessions",
            "Send announcements only to PPES educators",
            "Maintain partnership certificates and track engagement",
        ],
        actions: ["Review applications", "Message educators"],
        table: {
            title: "Applications",
            columns: ["Educator", "Subject", "Students taught", "Status"],
            rows: [
                ["Educator A", "Mathematics", "00", "New"],
                ["Educator B", "Science", "00", "Approved"],
                ["Educator C", "English", "00", "Rejected"],
            ],
        },
    },
    {
        slug: "content",
        title: "Academic Content",
        icon: BookOpen,
        accent: "bg-emerald-100 text-emerald-700",
        summary: "Notes, PDFs, question banks, quizzes and practice tests, by class and subject.",
        features: [
            "Upload notes, PDFs and study materials",
            "Publish question banks with subject-wise categories",
            "Upload quizzes and practice tests",
            "Publish academic question series",
            "Organise content by class and subject",
            "Edit or remove outdated content",
            "Control who can access each material",
        ],
        actions: ["Upload material", "New question bank"],
        table: {
            title: "Library",
            columns: ["Title", "Class", "Subject", "Access"],
            rows: [
                ["Sample Logical Reasoning Set (100 Qs)", "All", "Reasoning", "All students"],
                ["Sample Fractions Notes", "Class 6", "Maths", "Class 6"],
                ["Sample Science Quiz", "Class 9", "Science", "Draft"],
            ],
        },
    },
    {
        slug: "notifications",
        title: "Notifications",
        icon: BellRing,
        accent: "bg-violet-100 text-violet-700",
        summary: "Send announcements and circulars to exactly the right audience.",
        features: [
            "Notify all users, selected classes or only educators",
            "Send exam instructions, results alerts and event invitations",
            "Remind about pending registrations or payments",
            "Publish official PPES circulars",
            "Audience selection, e.g. only Class 10 students in one area",
        ],
        actions: ["New announcement"],
        table: {
            title: "Sent",
            columns: ["Message", "Audience", "Date"],
            rows: [
                ["Sample: Exam hall tickets available", "Class 10", "—"],
                ["Sample: Workshop invitation", "Educators", "—"],
                ["Sample: Holiday circular", "Everyone", "—"],
            ],
        },
    },
    {
        slug: "finance",
        title: "Finance",
        icon: IndianRupee,
        accent: "bg-green-100 text-green-700",
        summary: "Collections, fees, pending payments, refunds, receipts and reports.",
        features: [
            "View total collections and programme-wise revenue",
            "Track exam registration fees and pending payments",
            "Generate receipts and track refunds",
            "Monthly and annual summaries",
            "Export reports to Excel or PDF",
            "Separate, restricted access to expenditure and budgets",
        ],
        actions: ["Download report", "Record expense"],
        stats: [
            { label: "Collected", value: "—" },
            { label: "Pending", value: "—" },
            { label: "Refunds", value: "—" },
            { label: "Expenses", value: "—" },
        ],
        chart: {
            title: "Monthly collections (illustration only, not real amounts)",
            data: [
                { label: "Jul", value: 3 },
                { label: "Aug", value: 5 },
                { label: "Sep", value: 4 },
                { label: "Oct", value: 7 },
                { label: "Nov", value: 6 },
                { label: "Dec", value: 8 },
            ],
        },
        note: "Finance will be visible only to people you allow. No real money data is shown in this demo.",
    },
    {
        slug: "events",
        title: "Events & Programmes",
        icon: CalendarDays,
        accent: "bg-pink-100 text-pink-700",
        summary: "FutureX, seminars, workshops, competitions and field visits.",
        features: [
            "Create and publish events",
            "Manage registrations and record participants",
            "Assign event coordinators",
            "Upload photos and reports",
            "Generate participation certificates",
            "Archive completed events",
        ],
        actions: ["Create event"],
        table: {
            title: "Programmes",
            columns: ["Event", "Type", "Registrations", "Status"],
            rows: [
                ["Sample FutureX event", "Festival", "000", "Planning"],
                ["Sample Science Workshop", "Workshop", "00", "Open"],
                ["Sample Field Visit", "Visit", "00", "Completed"],
            ],
        },
    },
    {
        slug: "website",
        title: "Website & Gallery",
        icon: Globe,
        accent: "bg-sky/10 text-sky",
        summary: "Public news, initiatives, achievements, documents and the photo gallery.",
        features: [
            "Manage gallery photographs (live now)",
            "Publish news, announcements and exam notifications",
            "Update the About PPES section and contact details",
            "Publish new initiatives and achievements",
            "Publish official documents",
        ],
        actions: ["New announcement", "Edit About page"],
    },
    {
        slug: "reports",
        title: "Reports & Analytics",
        icon: BarChart3,
        accent: "bg-indigo-100 text-indigo-700",
        summary: "Growth, reach, exams, educators, finance and content usage at a glance.",
        features: [
            "Student growth over time",
            "Geographical reach by village, taluka and district",
            "Exam participation and results",
            "Educator, programme and content reports",
            "Download reports for presentations and annual reports",
        ],
        actions: ["Download report"],
        chart: {
            title: "Student growth (illustration only)",
            data: [
                { label: "Q1", value: 10 },
                { label: "Q2", value: 16 },
                { label: "Q3", value: 23 },
                { label: "Q4", value: 31 },
            ],
        },
        table: {
            title: "Reach by area",
            columns: ["Area", "Students", "Schools"],
            rows: [
                ["Area A", "00", "0"],
                ["Area B", "00", "0"],
                ["Area C", "00", "0"],
            ],
        },
    },
    {
        slug: "security",
        title: "Security & Access",
        icon: ShieldCheck,
        accent: "bg-red-100 text-red-700",
        summary: "Admin accounts, roles, activity logs, approvals and backups.",
        features: [
            "Secure login for multiple administrators",
            "Role-based access permissions",
            "Activity log of who changed what",
            "Approval step for important actions",
            "Secure storage for exam papers",
            "Student-data privacy controls and backups",
            "Suspend or remove accounts",
        ],
        actions: ["Add administrator"],
        table: {
            title: "Activity log",
            columns: ["Who", "Action", "When"],
            rows: [
                ["Admin A", "Published a gallery album", "—"],
                ["Admin B", "Changed a role", "—"],
                ["Admin A", "Signed in", "—"],
            ],
        },
    },
    {
        slug: "tasks",
        title: "Tasks & Team",
        icon: ClipboardList,
        accent: "bg-amber-100 text-amber-700",
        summary: "Assign work to staff, coordinators and Special-15, with deadlines.",
        features: ["Assign tasks with deadlines", "Track submissions", "Review completed work"],
        actions: ["New task"],
        table: {
            title: "Open tasks",
            columns: ["Task", "Assigned to", "Due", "Status"],
            rows: [
                ["Sample: Prepare event report", "Member A", "—", "In progress"],
                ["Sample: Collect consent forms", "Member B", "—", "To do"],
            ],
        },
    },
    {
        slug: "certificates",
        title: "Certificates",
        icon: FileText,
        accent: "bg-teal-100 text-teal-700",
        summary: "Certificates with unique IDs, QR verification and PDF download.",
        features: ["Generate certificates with unique IDs", "QR-based verification", "Downloadable PDFs"],
        actions: ["Issue certificate"],
        table: {
            title: "Issued",
            columns: ["Certificate ID", "Issued to", "For"],
            rows: [
                ["PPES-SAMPLE-0001", "Student A", "Sample exam"],
                ["PPES-SAMPLE-0002", "Educator B", "Partnership"],
            ],
        },
    },
    {
        slug: "documents",
        title: "Documents",
        icon: FolderLock,
        accent: "bg-slate-200 text-slate-700",
        summary: "Agreements, proposals, letters, reports and policies in organised folders.",
        features: ["Organised folders for official records", "Agreements, proposals and letters", "Reports and policies"],
        actions: ["Upload document"],
        table: {
            title: "Folders",
            columns: ["Folder", "Files"],
            rows: [
                ["Agreements", "0"],
                ["Proposals", "0"],
                ["Policies", "0"],
            ],
        },
    },
    {
        slug: "feedback",
        title: "Feedback & Grievances",
        icon: MessageSquareWarning,
        accent: "bg-orange-100 text-orange-700",
        summary: "Feedback from students, parents, educators and schools, tracked to resolution.",
        features: ["Receive feedback from every group", "Track complaints", "Record how each was resolved"],
        actions: ["View all"],
        table: {
            title: "Inbox",
            columns: ["From", "Topic", "Status"],
            rows: [
                ["Parent A", "Sample: timing query", "Open"],
                ["School B", "Sample: partnership", "Resolved"],
            ],
        },
    },
    {
        slug: "ai",
        title: "AI Assistant",
        icon: Sparkles,
        accent: "bg-fuchsia-100 text-fuchsia-700",
        summary: "Drafts reports and announcements, summarises feedback. A human approves everything.",
        features: [
            "Generate exam reports and analyse performance",
            "Draft announcements",
            "Summarise feedback",
            "Spot administrative patterns",
            "Important outputs always need human approval",
        ],
        actions: ["Ask AI"],
    },
]

export function getAdminModule(slug: string): AdminModule | undefined {
    return adminModules.find((m) => m.slug === slug)
}
