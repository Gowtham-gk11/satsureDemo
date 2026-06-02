'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MoreVertical, Filter, Search, Plus, Shield } from 'lucide-react'
import { useState } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'supervisor' | 'agent'
  status: 'active' | 'inactive' | 'suspended'
  joinDate: string
  lastActive: string
}

const mockUsers: User[] = [
  {
    id: 'USR001',
    name: 'Admin User',
    email: 'admin@financeapp.com',
    role: 'admin',
    status: 'active',
    joinDate: '2022-01-10',
    lastActive: '2024-05-25 10:30 AM',
  },
  {
    id: 'USR002',
    name: 'Sarah Manager',
    email: 'sarah@financeapp.com',
    role: 'manager',
    status: 'active',
    joinDate: '2022-03-15',
    lastActive: '2024-05-25 09:15 AM',
  },
  {
    id: 'USR003',
    name: 'Mike Supervisor',
    email: 'mike@financeapp.com',
    role: 'supervisor',
    status: 'active',
    joinDate: '2022-06-20',
    lastActive: '2024-05-24 03:45 PM',
  },
  {
    id: 'USR004',
    name: 'Jane Agent',
    email: 'jane@financeapp.com',
    role: 'agent',
    status: 'active',
    joinDate: '2022-08-05',
    lastActive: '2024-05-25 11:20 AM',
  },
  {
    id: 'USR005',
    name: 'Robert Agent',
    email: 'robert@financeapp.com',
    role: 'agent',
    status: 'inactive',
    joinDate: '2023-01-12',
    lastActive: '2024-04-15 02:30 PM',
  },
]

const roleColors: Record<User['role'], string> = {
  admin: 'bg-purple-500/20 text-purple-400',
  manager: 'bg-blue-500/20 text-blue-400',
  supervisor: 'bg-cyan-500/20 text-cyan-400',
  agent: 'bg-green-500/20 text-green-400',
}

const statusColors: Record<User['status'], string> = {
  active: 'bg-green-500/20 text-green-400',
  inactive: 'bg-gray-500/20 text-gray-400',
  suspended: 'bg-red-500/20 text-red-400',
}

function RoleBadge({ role }: { role: User['role'] }) {
  const labels: Record<User['role'], string> = {
    admin: 'Administrator',
    manager: 'Manager',
    supervisor: 'Supervisor',
    agent: 'Agent',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${roleColors[role]}`}>
      {labels[role]}
    </span>
  )
}

function StatusBadge({ status }: { status: User['status'] }) {
  const labels: Record<User['status'], string> = {
    active: 'Active',
    inactive: 'Inactive',
    suspended: 'Suspended',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status]}`}>
      {labels[status]}
    </span>
  )
}

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState<User['role'] | 'all'>('all')
  const [filterStatus, setFilterStatus] = useState<User['status'] | 'all'>('all')

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || user.role === filterRole
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage team members and permissions</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-card border-border">
          <p className="text-xs text-muted-foreground uppercase">Total Users</p>
          <h3 className="text-2xl font-bold text-foreground mt-1">{mockUsers.length}</h3>
        </Card>
        <Card className="p-4 bg-card border-border">
          <p className="text-xs text-muted-foreground uppercase">Active</p>
          <h3 className="text-2xl font-bold text-green-400 mt-1">
            {mockUsers.filter(u => u.status === 'active').length}
          </h3>
        </Card>
        <Card className="p-4 bg-card border-border">
          <p className="text-xs text-muted-foreground uppercase">Administrators</p>
          <h3 className="text-2xl font-bold text-purple-400 mt-1">
            {mockUsers.filter(u => u.role === 'admin').length}
          </h3>
        </Card>
        <Card className="p-4 bg-card border-border">
          <p className="text-xs text-muted-foreground uppercase">Agents</p>
          <h3 className="text-2xl font-bold text-green-400 mt-1">
            {mockUsers.filter(u => u.role === 'agent').length}
          </h3>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 bg-card border-border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-secondary/50"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Role
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setFilterRole('all')}>
                All Roles
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterRole('admin')}>
                Administrator
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterRole('manager')}>
                Manager
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterRole('supervisor')}>
                Supervisor
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterRole('agent')}>
                Agent
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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
              <DropdownMenuItem onClick={() => setFilterStatus('inactive')}>
                Inactive
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus('suspended')}>
                Suspended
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
                  User
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Role
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Joined
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Last Active
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <RoleBadge role={user.role} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={user.status} />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{user.joinDate}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{user.lastActive}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>
                          <Shield className="w-4 h-4 mr-2" />
                          Change Role
                        </DropdownMenuItem>
                        <DropdownMenuItem>Edit Permissions</DropdownMenuItem>
                        <DropdownMenuItem>Reset Password</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-500">Deactivate</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No users found matching your criteria.</p>
          </div>
        )}
      </Card>
    </div>
  )
}
