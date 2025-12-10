import {
  Eye,
  UsersRoundIcon,
  Activity,
  MoveUp,
  MoveDown,
  RotateCcw,
  ShoppingCart,
} from "lucide-react";

export const analyticsInsights = {
  cards: [
    {
      icon: Eye,
      title: "Page Views",
      value: 43821,
      percentage: 18.3,
      period: "from last week",
      state: {
        title: "up",
        icon: MoveUp,
      },
    },
    {
      icon: UsersRoundIcon,
      title: "Unique Visitors",
      value: 2294,
      percentage: 12.8,
      period: "from last week",
      state: {
        title: "up",
        icon: MoveUp,
      },
    },
    {
      icon: Activity,
      title: "Avg. Session",
      value: "4m 32s",
      percentage: 18.3,
      period: "from last week",
      state: {
        title: "down",
        icon: MoveDown,
      },
    },
    {
      icon: ShoppingCart,
      title: "Conversion Rate",
      value: "2.1%",
      percentage: 5.2,
      period: "from last week",
      state: {
        title: "up",
        icon: MoveUp,
      },
    },
    {
      icon: RotateCcw,
      title: "Bounce Rate",
      value: "35.5%",
      percentage: 2.1,
      period: "from last week",
      state: {
        title: "down",
        icon: MoveDown,
      },
    },
  ],

  weeklyTrafficAnalysis: {
    title: "Weekly Traffic Analysis",
    description: "Showing total visitors for the last week",
    data: [
      { day: "Mon", visitors: 5000, pageViews: 2500, conversions: 100 },
      { day: "Tue", visitors: 5200, pageViews: 2800, conversions: 150 },
      { day: "Wed", visitors: 6200, pageViews: 3200, conversions: 200 },
      { day: "Thu", visitors: 5400, pageViews: 2800, conversions: 500 },
      { day: "Fri", visitors: 7200, pageViews: 4000, conversions: 250 },
      { day: "Sat", visitors: 8000, pageViews: 4200, conversions: 300 },
      { day: "Sun", visitors: 6800, pageViews: 3500, conversions: 200 },
    ],
  },

  performanceRadar: {
    title: "Performance Radar",
    description: "Performaaance Radar",
    data: [
      { metric: "Sales", current: 100, target: 120 },
      { metric: "Marketing", current: 98, target: 130 },
      { metric: "Unknown Axis", current: 80, target: 100 },
      { metric: "Operations", current: 120, target: 100 },
      { metric: "Product", current: 90, target: 130 },
    ],
  },

  customerSegments: {
    title: "Customer Segmenets",
    description: "Show customer sgements data",
    data: [
      { title: "New Users", value: 3420, percentage: 28 },
      { title: "Returning", value: 5680, percentage: 46 },
      { title: "VIP", value: 1890, percentage: 16 },
      { title: "At Risk", value: 1210, percentage: 10 },
    ],
  },

  monthlyTrends: {
    title: "Monthly Trends",
    description: "Shows monthly trends progress",
    data: [
      { month: "Jan", orders: 1000, profit: 12000 },
      { month: "Feb", orders: 1200, profit: 18000 },
      { month: "Mar", orders: 1100, profit: 16000 },
      { month: "Apr", orders: 1400, profit: 22000 },
      { month: "May", orders: 1500, profit: 28000 },
      { month: "Jun", orders: 1600, profit: 28000 },
      { month: "Jul", orders: 1700, profit: 32000 },
      { month: "Aug", orders: 1800, profit: 38000 },
    ],
  },
};
