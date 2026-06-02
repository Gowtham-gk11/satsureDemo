'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { ChevronRight, Shield, Bell, Lock, Users } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    alerts: true,
    reports: false,
  })

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage system configuration and preferences</p>
      </div>

      {/* System Settings */}
      <Card className="p-6 bg-card border-border">
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          System Configuration
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Organization Name
            </label>
            <Input defaultValue="Financial Services Inc." className="bg-secondary/50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Support Email
            </label>
            <Input type="email" defaultValue="support@finservices.com" className="bg-secondary/50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Helpline Number
            </label>
            <Input defaultValue="+1 (800) 123-4567" className="bg-secondary/50" />
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Save Changes
          </Button>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-6 bg-card border-border">
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary" />
          Security
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
            <div>
              <p className="font-medium text-foreground">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Require 2FA for all admin accounts</p>
            </div>
            <Switch checked={true} />
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
            <div>
              <p className="font-medium text-foreground">IP Whitelist</p>
              <p className="text-sm text-muted-foreground">Restrict access to whitelisted IPs</p>
            </div>
            <Switch checked={false} />
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
            <div>
              <p className="font-medium text-foreground">Session Timeout</p>
              <p className="text-sm text-muted-foreground">Auto-logout after 30 minutes</p>
            </div>
            <Switch checked={true} />
          </div>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6 bg-card border-border">
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          Notifications
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
            <div>
              <p className="font-medium text-foreground">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive updates via email</p>
            </div>
            <Switch
              checked={notifications.email}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({ ...prev, email: checked }))
              }
            />
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
            <div>
              <p className="font-medium text-foreground">Alert Notifications</p>
              <p className="text-sm text-muted-foreground">Receive system alerts</p>
            </div>
            <Switch
              checked={notifications.alerts}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({ ...prev, alerts: checked }))
              }
            />
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
            <div>
              <p className="font-medium text-foreground">Report Reminders</p>
              <p className="text-sm text-muted-foreground">Get reminders to generate reports</p>
            </div>
            <Switch
              checked={notifications.reports}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({ ...prev, reports: checked }))
              }
            />
          </div>
        </div>
      </Card>

      {/* User Management */}
      <Card className="p-6 bg-card border-border">
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Access Control
        </h2>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 rounded-lg hover:bg-secondary/30 transition-colors">
            <div className="text-left">
              <p className="font-medium text-foreground">Role Permissions</p>
              <p className="text-sm text-muted-foreground">Configure role-based access</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between p-4 rounded-lg hover:bg-secondary/30 transition-colors">
            <div className="text-left">
              <p className="font-medium text-foreground">Audit Logs</p>
              <p className="text-sm text-muted-foreground">View system activity logs</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between p-4 rounded-lg hover:bg-secondary/30 transition-colors">
            <div className="text-left">
              <p className="font-medium text-foreground">API Keys</p>
              <p className="text-sm text-muted-foreground">Manage API access keys</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 bg-red-500/10 border border-red-500/30">
        <h2 className="text-lg font-bold text-red-500 mb-4">Danger Zone</h2>
        <p className="text-sm text-muted-foreground mb-4">
          These actions are irreversible. Please proceed with caution.
        </p>
        <div className="space-y-2">
          <Button variant="outline" className="w-full text-red-500 hover:bg-red-500/10 hover:text-red-500">
            Reset System Data
          </Button>
          <Button variant="outline" className="w-full text-red-500 hover:bg-red-500/10 hover:text-red-500">
            Archive Old Records
          </Button>
        </div>
      </Card>
    </div>
  )
}
