'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Filter, Plus, TrendingUp } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

interface Report {
  id: string
  name: string
  type: string
  generatedDate: string
  generatedBy: string
}

const mockReports: Report[] = [
  {
    id: 'RPT001',
    name: 'Monthly Portfolio Analysis',
    type: 'Portfolio',
    generatedDate: '2024-05-20',
    generatedBy: 'Admin User',
  },
  {
    id: 'RPT002',
    name: 'Risk Assessment Report',
    type: 'Risk',
    generatedDate: '2024-05-19',
    generatedBy: 'Manager',
  },
  {
    id: 'RPT003',
    name: 'Default Analysis Q2',
    type: 'Default',
    generatedDate: '2024-05-15',
    generatedBy: 'Supervisor',
  },
  {
    id: 'RPT004',
    name: 'Revenue Performance',
    type: 'Revenue',
    generatedDate: '2024-05-10',
    generatedBy: 'Admin User',
  },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1">Generate and manage financial reports</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
      </div>

      {/* Filter Section */}
      <Card className="p-4 bg-card border-border">
        <div className="flex gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Report Type
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>All Types</DropdownMenuItem>
              <DropdownMenuItem>Portfolio</DropdownMenuItem>
              <DropdownMenuItem>Risk</DropdownMenuItem>
              <DropdownMenuItem>Revenue</DropdownMenuItem>
              <DropdownMenuItem>Default</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockReports.map((report) => (
          <Card key={report.id} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View</DropdownMenuItem>
                  <DropdownMenuItem>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem>Share</DropdownMenuItem>
                  <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{report.name}</h3>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Type:</span>
                <span className="font-medium text-foreground">{report.type}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Generated:</span>
                <span className="font-medium text-foreground">{report.generatedDate}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">By:</span>
                <span className="font-medium text-foreground">{report.generatedBy}</span>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </Card>
        ))}
      </div>

      {/* Report Templates */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Available Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Portfolio Summary', description: 'Overview of loan portfolio' },
            { name: 'Risk Analysis', description: 'Risk assessment report' },
            { name: 'Compliance Report', description: 'Regulatory compliance' },
            { name: 'Revenue Report', description: 'Financial performance' },
          ].map((template, idx) => (
            <Card key={idx} className="p-4 bg-card border-border hover:border-primary/50 transition-colors cursor-pointer">
              <h4 className="font-medium text-foreground mb-1">{template.name}</h4>
              <p className="text-xs text-muted-foreground mb-3">{template.description}</p>
              <Button size="sm" variant="outline" className="w-full">
                Use Template
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
