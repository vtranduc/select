export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Manager';
  status: 'Active' | 'Inactive' | 'Pending';
  lastLogin: string;
  joinDate: string;
}

export interface MetricData {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

export interface ChartData {
  labels: string[];
  values: number[];
}
