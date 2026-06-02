'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MoreVertical, Filter, Search, Plus, TrendingUp } from 'lucide-react'
import { useState } from 'react'

interface Loan {
  id: string
  borrowerName: string
  amount: number
  balance: number
  rate: number
  status: 'active' | 'paid-off' | 'defaulted' | 'suspended'
  startDate: string
  dueDate: string
}

const mockLoans: Loan[] = [
  {
    id: 'LOAN001',
    borrowerName: 'John Doe',
    amount: 50000,
    balance: 35000,
    rate: 8.5,
    status: 'active',
    startDate: '2023-01-15',
    dueDate: '2025-01-15',
  },
  {
    id: 'LOAN002',
    borrowerName: 'Jane Smith',
    amount: 75000,
    balance: 0,
    rate: 7.2,
    status: 'paid-off',
    startDate: '2022-06-20',
    dueDate: '2024-06-20',
  },
  {
    id: 'LOAN003',
    borrowerName: 'Mike Johnson',
    amount: 30000,
    balance: 28000,
    rate: 9.1,
    status: 'active',
    startDate: '2023-08-10',
    dueDate: '2026-08-10',
  },
  {
    id: 'LOAN004',
    borrowerName: 'Sarah Wilson',
    amount: 100000,
    balance: 95000,
    rate: 6.8,
    status: 'defaulted',
    startDate: '2023-03-01',
    dueDate: '2025-03-01',
  },
  {
    id: 'LOAN005',
    borrowerName: 'Robert Brown',
    amount: 60000,
    balance: 45000,
    rate: 8.0,
    status: 'suspended',
    startDate: '2023-05-12',
    dueDate: '2025-05-12',
  },
]

function StatusBadge({ status }: { status: Loan['status'] }) {
  const styles: Record<Loan['status'], string> = {
    active: 'bg-green-500/20 text-green-400',
    'paid-off': 'bg-blue-500/20 text-blue-400',
    defaulted: 'bg-red-500/20 text-red-400',
    suspended: 'bg-yellow-500/20 text-yellow-400',
  }

  const labels: Record<Loan['status'], string> = {
    active: 'Active',
    'paid-off': 'Paid Off',
    defaulted: 'Defaulted',
    suspended: 'Suspended',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}

export default function LoansPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<Loan['status'] | 'all'>('all')

  const filteredLoans = mockLoans.filter((loan) => {
    const matchesSearch =
      loan.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.borrowerName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || loan.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const totalPortfolio = mockLoans.reduce((sum, loan) => sum + loan.amount, 0)
  const totalOutstanding = mockLoans.reduce((sum, loan) => sum + loan.balance, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Loan Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage all active loans</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Create Loan
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card border-border">
          <p className="text-sm text-muted-foreground mb-2">Total Portfolio</p>
          <h3 className="text-2xl font-bold text-foreground mb-2">
            ${(totalPortfolio / 1000000).toFixed(2)}M
          </h3>
          <p className="text-xs text-muted-foreground">Across all loans</p>
        </Card>
        <Card className="p-6 bg-card border-border">
          <p className="text-sm text-muted-foreground mb-2">Outstanding Balance</p>
          <h3 className="text-2xl font-bold text-accent mb-2">
            ${(totalOutstanding / 1000000).toFixed(2)}M
          </h3>
          <p className="text-xs text-muted-foreground">Total due</p>
        </Card>
        <Card className="p-6 bg-card border-border">
          <p className="text-sm text-muted-foreground mb-2">Active Loans</p>
          <h3 className="text-2xl font-bold text-foreground mb-2">
            {mockLoans.filter(l => l.status === 'active').length}
          </h3>
          <p className="text-xs text-muted-foreground">Currently active</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 bg-card border-border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID or borrower name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-secondary/50"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Status
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setFilterStatus('all')}>
                All Statuses
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('active')}>
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('paid-off')}>
                Paid Off
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('suspended')}>
                Suspended
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('defaulted')}>
                Defaulted
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>

      {/* Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Loan ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Borrower
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Loan Amount
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Balance
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Rate
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Due Date
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map((loan) => (
                <tr key={loan.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-semibold text-accent">{loan.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">{loan.borrowerName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">
                      ${(loan.amount / 1000).toFixed(0)}K
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">
                      ${(loan.balance / 1000).toFixed(0)}K
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">{loan.rate}%</span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={loan.status} />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{loan.dueDate}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Make Payment</DropdownMenuItem>
                        <DropdownMenuItem>Edit Terms</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-500">Mark Default</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredLoans.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No loans found matching your criteria.</p>
          </div>
        )}
      </Card>
    </div>
  )
}
