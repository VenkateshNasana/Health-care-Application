import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Users, UserCog, Calendar, FileText, MessageSquare, TrendingUp, Activity, ArrowRight,
} from 'lucide-react'
import { getDashboardStats } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { data, loading, error, refetch } = useAsync(getDashboardStats, [])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const stats = data?.stats || data || {}
  const cards = [
    { label: 'Total users', value: stats.total_users ?? stats.users ?? 0, icon: Users, color: 'text-primary-600' },
    { label: 'Doctors', value: stats.total_doctors ?? stats.doctors ?? 0, icon: UserCog, color: 'text-sky-600' },
    { label: 'Appointments', value: stats.total_appointments ?? stats.appointments ?? 0, icon: Calendar, color: 'text-emerald-600' },
    { label: 'Feedback', value: stats.total_feedback ?? stats.feedback ?? 0, icon: MessageSquare, color: 'text-amber-600' },
  ]

  const recent = stats.recent_activity || stats.recent || []

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400">Platform health at a glance.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Card key={c.label} hover={false} className="flex items-center gap-4 !p-4">
            <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
              <c.icon className={`w-5 h-5 ${c.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{c.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{c.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-600" /> Growth overview
            </h3>
            <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
              <Activity className="w-4 h-4" /> Live
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'New this week', value: stats.new_this_week ?? 0 },
              { label: 'Active now', value: stats.active_now ?? 0 },
              { label: 'Revenue', value: stats.revenue ?? '$0' },
            ].map((m) => (
              <div key={m.label} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
                <p className="text-xl font-bold text-slate-900 dark:text-white">{m.value}</p>
                <p className="text-xs text-slate-500 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Quick actions</h3>
          </div>
          <div className="space-y-2">
            <Button variant="secondary" className="w-full justify-start" iconRight={ArrowRight} onClick={() => navigate('/admin/users')}>Manage users</Button>
            <Button variant="secondary" className="w-full justify-start" iconRight={ArrowRight} onClick={() => navigate('/admin/doctors')}>Manage doctors</Button>
            <Button variant="secondary" className="w-full justify-start" iconRight={ArrowRight} onClick={() => navigate('/admin/analytics')}>View analytics</Button>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Recent activity</h3>
        {recent.length ? (
          <div className="space-y-3">
            {recent.map((r, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-primary-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-700 dark:text-slate-300">{r.message || r.title || r}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 text-center py-6">No recent activity.</p>
        )}
      </Card>
    </div>
  )
}
