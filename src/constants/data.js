import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  CreditCard,
  DollarSign,
  Activity,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";

// =================================================================================
// 1. GLOBAL NAVIGATION
// =================================================================================
export const navLinks = [
  { id: "nav-1", name: "Dashboard", href: "dashboard", icon: LayoutDashboard },
  { id: "nav-2", name: "Analytics", href: "analytics", icon: BarChart3 },
  { id: "nav-3", name: "Customers", href: "#customers", icon: Users },
  { id: "nav-4", name: "Settings", href: "#settings", icon: Settings },
];

// =================================================================================
// 2. DASHBOARD PAGE DATA
// =================================================================================

export const kpiData = [
  {
    id: "kpi-1",
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    icon: DollarSign,
  },
  {
    id: "kpi-2",
    title: "Subscriptions",
    value: "+2350",
    change: "+180.1% from last month",
    icon: Users,
  },
  {
    id: "kpi-3",
    title: "Sales",
    value: "+12,234",
    change: "+19% from last month",
    icon: CreditCard,
  },
  {
    id: "kpi-4",
    title: "Active Now",
    value: "+573",
    change: "+201 since last hour",
    icon: Activity,
  },
];

export const revenueChartData = [
  { id: "rev-1", name: "Jan", total: 1500 },
  { id: "rev-2", name: "Feb", total: 2300 },
  { id: "rev-3", name: "Mar", total: 3200 },
  { id: "rev-4", name: "Apr", total: 2900 },
  { id: "rev-5", name: "May", total: 4500 },
  { id: "rev-6", name: "Jun", total: 5200 },
  { id: "rev-7", name: "Jul", total: 4800 },
  { id: "rev-8", name: "Aug", total: 5100 },
  { id: "rev-9", name: "Sep", total: 5800 },
  { id: "rev-10", name: "Oct", total: 6200 },
  { id: "rev-11", name: "Nov", total: 7500 },
  { id: "rev-12", name: "Dec", total: 8100 },
];

export const recentSales = [
  {
    id: "sale-1",
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "+$1,999.00",
    avatar: "https://ui.shadcn.com/avatars/01.png",
  },
  {
    id: "sale-2",
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: "+$39.00",
    avatar: "https://ui.shadcn.com/avatars/02.png",
  },
  {
    id: "sale-3",
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "+$299.00",
    avatar: "https://ui.shadcn.com/avatars/03.png",
  },
  {
    id: "sale-4",
    name: "William Kim",
    email: "will@email.com",
    amount: "+$99.00",
    avatar: "https://ui.shadcn.com/avatars/04.png",
  },
  {
    id: "sale-5",
    name: "Sofia Davis",
    email: "sofia.davis@email.com",
    amount: "+$39.00",
    avatar: "https://ui.shadcn.com/avatars/05.png",
  },
];

// =================================================================================
// 3. ANALYTICS PAGE DATA
// =================================================================================

export const trafficSourceData = [
  { id: "traffic-1", name: "Google Search", value: 4500, fill: "#4f46e5" }, // Indigo 600
  { id: "traffic-2", name: "Direct", value: 3200, fill: "#0ea5e9" }, // Sky 500
  { id: "traffic-3", name: "Social Media", value: 2100, fill: "#8b5cf6" }, // Violet 500
  { id: "traffic-4", name: "Referral", value: 900, fill: "#10b981" }, // Emerald 500
];

export const deviceUsageData = [
  {
    id: "device-1",
    name: "Desktop",
    value: 58,
    icon: Monitor,
    color: "text-indigo-600",
  },
  {
    id: "device-2",
    name: "Mobile",
    value: 32,
    icon: Smartphone,
    color: "text-sky-500",
  },
  {
    id: "device-3",
    name: "Tablet",
    value: 10,
    icon: Tablet,
    color: "text-violet-500",
  },
];

export const topPages = [
  {
    id: "page-1",
    path: "/dashboard",
    visitors: "12,342",
    time: "2m 14s",
    bounce: "42%",
  },
  {
    id: "page-2",
    path: "/pricing",
    visitors: "8,921",
    time: "1m 30s",
    bounce: "35%",
  },
  {
    id: "page-3",
    path: "/features",
    visitors: "6,211",
    time: "3m 45s",
    bounce: "20%",
  },
  {
    id: "page-4",
    path: "/blog/new-update",
    visitors: "4,501",
    time: "5m 12s",
    bounce: "10%",
  },
];

// =================================================================================
// 4. CUSTOMERS PAGE DATA (The Big Table)
// =================================================================================

// Note: The 'customers' array already has a unique 'id' field, so no changes were made here.
export const customers = [
  {
    id: "CUST-001",
    name: "Alice Johnson",
    email: "alice@example.com",
    status: "Active",
    lastLogin: "2023-11-20",
    amountSpent: "$1,200.50",
    paymentMethod: "Credit Card",
  },
  {
    id: "CUST-002",
    name: "Bob Smith",
    email: "bob@smith.com",
    status: "Inactive",
    lastLogin: "2023-10-15",
    amountSpent: "$450.00",
    paymentMethod: "PayPal",
  },
  {
    id: "CUST-003",
    name: "Charlie Brown",
    email: "charlie@brown.com",
    status: "Active",
    lastLogin: "2023-11-22",
    amountSpent: "$3,400.00",
    paymentMethod: "Stripe",
  },
  {
    id: "CUST-004",
    name: "Diana Ross",
    email: "diana@music.com",
    status: "Pending",
    lastLogin: "2023-11-10",
    amountSpent: "$0.00",
    paymentMethod: "Credit Card",
  },
  {
    id: "CUST-005",
    name: "Edward Norton",
    email: "edward@fightclub.com",
    status: "Active",
    lastLogin: "2023-11-21",
    amountSpent: "$890.00",
    paymentMethod: "PayPal",
  },
  {
    id: "CUST-006",
    name: "Frank Sinatra",
    email: "frank@fly.com",
    status: "Active",
    lastLogin: "2023-11-05",
    amountSpent: "$2,100.00",
    paymentMethod: "Stripe",
  },
  {
    id: "CUST-007",
    name: "Grace Hopper",
    email: "grace@code.com",
    status: "Active",
    lastLogin: "2023-11-23",
    amountSpent: "$5,600.00",
    paymentMethod: "Credit Card",
  },
  {
    id: "CUST-008",
    name: "Harry Potter",
    email: "harry@hogwarts.edu",
    status: "Inactive",
    lastLogin: "2023-09-01",
    amountSpent: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    id: "CUST-009",
    name: "Ian McKellen",
    email: "ian@wizard.com",
    status: "Active",
    lastLogin: "2023-11-19",
    amountSpent: "$900.00",
    paymentMethod: "Stripe",
  },
  {
    id: "CUST-010",
    name: "Jack Sparrow",
    email: "jack@pirate.com",
    status: "Pending",
    lastLogin: "2023-11-15",
    amountSpent: "$0.00",
    paymentMethod: "Credit Card",
  },
];

// =================================================================================
// 5. SETTINGS PAGE DATA
// =================================================================================

export const teamMembers = [
  {
    id: "team-1",
    name: "Sarah Connors",
    email: "sarah@skynet.com",
    role: "Admin",
    avatar: "https://ui.shadcn.com/avatars/04.png",
  },
  {
    id: "team-2",
    name: "John Wick",
    email: "john@continental.com",
    role: "Editor",
    avatar: "https://ui.shadcn.com/avatars/03.png",
  },
  {
    id: "team-3",
    name: "Ellen Ripley",
    email: "ellen@nostromo.com",
    role: "Viewer",
    avatar: "https://ui.shadcn.com/avatars/02.png",
  },
];

export const notificationSettings = [
  {
    id: "email-news",
    title: "Email Newsletter",
    description: "Receive updates about new features and product changes.",
    defaultChecked: true,
  },
  {
    id: "marketing-emails",
    title: "Marketing Emails",
    description: "Receive emails about new products, features, and more.",
    defaultChecked: false,
  },
  {
    id: "security-alerts",
    title: "Security Alerts",
    description: "Get notified about suspicious login attempts.",
    defaultChecked: true,
  },
];
