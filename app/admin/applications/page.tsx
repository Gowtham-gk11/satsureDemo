'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MoreVertical, Filter, Search, Plus, Eye } from 'lucide-react'
import { useState } from 'react'

interface Application {
  id: string
  applicantName: string
  email: string
  loanAmount: number
  status: 'pending' | 'approved' | 'rejected' | 'under-review'
  creditScore: number
  appliedDate: string
}

const mockApplications: Application[] = [
  {
    id: 'APP001',
    applicantName: 'John Doe',
    email: 'john.doe@example.com',
    loanAmount: 50000,
    status: 'pending',
    creditScore: 750,
    appliedDate: '2024-05-20',
  },
  {
    id: 'APP002',
    applicantName: 'Jane Smith',
    email: 'jane.smith@example.com',
    loanAmount: 75000,
    status: 'approved',
    creditScore: 820,
    appliedDate: '2024-05-18',
  },
  {
    id: 'APP003',
    applicantName: 'Mike Johnson',
    email: 'mike.j@example.com',
    loanAmount: 30000,
    status: 'under-review',
    creditScore: 680,
    appliedDate: '2024-05-19',
  },
  {
    id: 'APP004',
    applicantName: 'Sarah Wilson',
    email: 'sarah.w@example.com',
    loanAmount: 100000,
    status: 'rejected',
    creditScore: 580,
    appliedDate: '2024-05-17',
  },
  {
    id: 'APP005',
    applicantName: 'Robert Brown',
    email: 'robert.b@example.com',
    loanAmount: 60000,
    status: 'pending',
    creditScore: 720,
    appliedDate: '2024-05-21',
  },
]

function StatusBadge({ status }: { status: Application['status'] }) {
  const styles: Record<Application['status'], string> = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    approved: 'bg-green-500/20 text-green-400',
    rejected: 'bg-red-500/20 text-red-400',
    'under-review': 'bg-blue-500/20 text-blue-400',
  }

  const labels: Record<Application['status'], string> = {
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    'under-review': 'Under Review',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}

export default function ApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<Application['status'] | 'all'>('all')

  const filteredApplications = mockApplications.filter((app) => {
    const matchesSearch =
      app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Applications</h1>
          <p className="text-muted-foreground mt-1">Manage and review loan applications</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          New Application
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4 bg-card border-border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID, name, or email..."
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
              <DropdownMenuItem onClick={() => setFilterStatus('pending')}>
                Pending
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('under-review')}>
                Under Review
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('approved')}>
                Approved
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('rejected')}>
                Rejected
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
                  Application ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Applicant
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Loan Amount
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Credit Score
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Applied Date
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map((app) => (
                <tr key={app.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-semibold text-accent">{app.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{app.applicantName}</p>
                      <p className="text-xs text-muted-foreground">{app.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">
                      ${(app.loanAmount / 1000).toFixed(0)}K
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${
                      app.creditScore >= 700 ? 'text-green-400' :
                      app.creditScore >= 650 ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {app.creditScore}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{app.appliedDate}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-green-500">Approve</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-500">Reject</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredApplications.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No applications found matching your criteria.</p>
          </div>
        )}
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredApplications.length} of {mockApplications.length} applications
        </p>
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            Previous
          </Button>
          <Button variant="outline">Next</Button>
        </div>
      </div>
    </div>
  )
}
