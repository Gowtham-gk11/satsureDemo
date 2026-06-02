'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { BarChart3, Briefcase, Lock, Zap } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    setTimeout(() => {
      router.push('/admin')
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col justify-center gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center shadow-lg">
                <BarChart3 className="w-7 h-7 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold text-primary">FinAdmin</h1>
            </div>
            <h2 className="text-5xl font-bold text-foreground mb-6 leading-tight">
              Financial Management Platform
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Professional administration dashboard for financial services, loans, insurance, and credit management.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            {[
              { icon: Briefcase, label: 'Complete Loan Management' },
              { icon: BarChart3, label: 'Advanced Analytics & Reports' },
              { icon: Lock, label: 'Enterprise Security' },
              { icon: Zap, label: 'Real-time Monitoring' },
            ].map(({ icon: Icon, label }, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-foreground font-medium text-lg">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md p-10 bg-card border-border shadow-2xl">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Admin Login</h2>
              <p className="text-muted-foreground">Sign in to access your dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary text-foreground border-border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-secondary text-foreground border-border"
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-border bg-white cursor-pointer"
                  />
                  <span className="text-sm text-muted-foreground">Remember me</span>
                </label>
                <Link
                  href="#"
                  className="text-sm text-primary hover:text-primary/80 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2 text-base font-semibold rounded-lg shadow-md"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-center text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
                Demo Credentials
              </p>
              <div className="space-y-2 text-xs text-muted-foreground bg-secondary p-4 rounded-lg border border-border">
                <p><span className="font-semibold text-foreground">Email:</span> admin@example.com</p>
                <p><span className="font-semibold text-foreground">Password:</span> demo123</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
