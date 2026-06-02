'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, Briefcase, DollarSign, AlertCircle, ArrowUp, ArrowDown } from 'lucide-react'

const dashboardData = [
  { month: 'Jan', applications: 400, approvals: 240, rejections: 160 },
  { month: 'Feb', applications: 520, approvals: 320, rejections: 200 },
  { month: 'Mar', applications: 680, approvals: 450, rejections: 230 },
  { month: 'Apr', applications: 720, approvals: 520, rejections: 200 },
  { month: 'May', applications: 890, approvals: 650, rejections: 240 },
  { month: 'Jun', applications: 950, approvals: 720, rejections: 230 },
]

const statusData = [
  { name: 'Approved', value: 45, color: '#0052a3' },
  { name: 'Pending', value: 30, color: '#ffcc00' },
  { name: 'Rejected', value: 15, color: '#e74c3c' },
  { name: 'On Hold', value: 10, color: '#00a8e8' },
]

const KPICard = ({
  title,
  value,
  change,
  icon: Icon,
  trend,
}: {
  title: string
  value: string
  change: string
  icon: React.ReactNode
  trend: 'up' | 'down'
}) => (
  <Card className="p-6 bg-card border-border">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-muted-foreground mb-2">{title}</p>
        <h3 className="text-3xl font-bold text-foreground mb-2">{value}</h3>
        <div className="flex items-center gap-2">
          {trend === 'up' ? (
            <ArrowUp className="w-4 h-4 text-green-500" />
          ) : (
            <ArrowDown className="w-4 h-4 text-red-500" />
          )}
          <span
            className={`text-sm ${
              trend === 'up' ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {change}
          </span>
        </div>
      </div>
      <div className="p-3 rounded-lg bg-primary/10 text-primary">
        {Icon}
      </div>
    </div>
  </Card>
)

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here&apos;s your financial overview.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          Generate Report
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Applications"
          value="4,250"
          change="+12.5%"
          icon={<FileText className="w-6 h-6" />}
          trend="up"
        />
        <KPICard
          title="Active Loans"
          value="1,840"
          change="+8.2%"
          icon={<Briefcase className="w-6 h-6" />}
          trend="up"
        />
        <KPICard
          title="Total Users"
          value="3,240"
          change="+5.1%"
          icon={<Users className="w-6 h-6" />}
          trend="up"
        />
        <KPICard
          title="Loan Portfolio"
          value="$450M"
          change="-2.3%"
          icon={<DollarSign className="w-6 h-6" />}
          trend="down"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applications Trend */}
        <Card className="col-span-1 lg:col-span-2 p-6 bg-card border-border">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-foreground">Applications Trend</h2>
            <p className="text-sm text-muted-foreground">Monthly application statistics</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboardData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: `1px solid var(--color-border)`,
                  borderRadius: '0.625rem',
                }}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
              <Legend />
              <Bar dataKey="applications" fill="var(--color-chart-1)" />
              <Bar dataKey="approvals" fill="var(--color-chart-2)" />
              <Bar dataKey="rejections" fill="var(--color-chart-3)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Status Distribution */}
        <Card className="p-6 bg-card border-border">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-foreground">Application Status</h2>
            <p className="text-sm text-muted-foreground">Current distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: `1px solid var(--color-border)`,
                  borderRadius: '0.625rem',
                }}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {statusData.map((status) => (
              <div key={status.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: status.color }}
                  ></div>
                  <span className="text-muted-foreground">{status.name}</span>
                </div>
                <span className="font-medium text-foreground">{status.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Alerts */}
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Risk Alerts</h2>
            <AlertCircle className="w-5 h-5 text-red-500" />
          </div>
          <div className="space-y-3">
            {[
              { id: 'APP001', level: 'High', message: 'High credit exposure detected' },
              { id: 'APP002', level: 'Medium', message: 'Unusual transaction pattern' },
              { id: 'APP003', level: 'Low', message: 'Compliance review pending' },
            ].map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                <div
                  className={`w-2 h-2 rounded-full mt-1 ${
                    alert.level === 'High'
                      ? 'bg-red-500'
                      : alert.level === 'Medium'
                        ? 'bg-yellow-500'
                        : 'bg-blue-500'
                  }`}
                ></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{alert.id}</p>
                  <p className="text-sm text-muted-foreground">{alert.message}</p>
                </div>
                <span className={`text-xs font-semibold ${
                  alert.level === 'High'
                    ? 'text-red-500'
                    : alert.level === 'Medium'
                      ? 'text-yellow-500'
                      : 'text-blue-500'
                }`}>
                  {alert.level}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6 bg-card border-border">
          <h2 className="text-lg font-bold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2 text-sm">
              <Briefcase className="w-5 h-5" />
              New Loan
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2 text-sm">
              <Users className="w-5 h-5" />
              Add User
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2 text-sm">
              <TrendingUp className="w-5 h-5" />
              View Reports
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2 text-sm">
              <AlertCircle className="w-5 h-5" />
              Risk Review
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function FileText({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="13" x2="12" y2="17" />
      <line x1="10" y1="15" x2="14" y2="15" />
    </svg>
  )
}
