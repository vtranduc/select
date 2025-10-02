import type { User, MetricData, ChartData } from "../types";

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15",
    joinDate: "2023-06-01",
  },
  {
    id: "2",
    name: "Bob Lee",
    email: "bob@example.com",
    role: "User",
    status: "Inactive",
    lastLogin: "2024-01-10",
    joinDate: "2023-08-15",
  },
  {
    id: "3",
    name: "Carol Smith",
    email: "carol@example.com",
    role: "Manager",
    status: "Active",
    lastLogin: "2024-01-14",
    joinDate: "2023-07-20",
  },
  {
    id: "4",
    name: "David Wilson",
    email: "david@example.com",
    role: "User",
    status: "Pending",
    lastLogin: "2024-01-12",
    joinDate: "2023-09-10",
  },
  {
    id: "5",
    name: "Eva Brown",
    email: "eva@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15",
    joinDate: "2023-05-15",
  },
  {
    id: "6",
    name: "Frank Davis",
    email: "frank@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-13",
    joinDate: "2023-10-01",
  },
  {
    id: "7",
    name: "Grace Miller",
    email: "grace@example.com",
    role: "Manager",
    status: "Inactive",
    lastLogin: "2024-01-08",
    joinDate: "2023-04-20",
  },
  {
    id: "8",
    name: "Henry Taylor",
    email: "henry@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-14",
    joinDate: "2023-11-15",
  },
];

export const mockMetrics: MetricData[] = [
  {
    label: "Active Users",
    value: 1247,
    change: 12.5,
    changeType: "increase",
  },
  {
    label: "Total Transactions",
    value: 8943,
    change: -2.3,
    changeType: "decrease",
  },
  {
    label: "Revenue",
    value: 45678,
    change: 8.7,
    changeType: "increase",
  },
];

export const mockChartData: ChartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  values: [1200, 1350, 1100, 1450, 1300, 1500],
};
