import React from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts'
import { BarChart3, Users, Calendar, UserCog } from 'lucide-react'
import { getAnalytics } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'

const sampleTrend = [
  { month: 'Jan', appointments: 120, users: 40 },
  { month: 'Feb', appointments: 145, users: 52 },
  { month: 'Mar', appointments: 160, users: 61 },
  { month: 'Apr', appointments: 190, users: 70 },
  { month: 'May', appointments: 210, users: 85 },
  { month: 'Jun', appointments: 240, users: 99 },
]

export default function AdminAnalytics() {
  const { data, loading, error, refetch } = useAsync(getAnalytics, [])
  const trend = data?.trend || data?.appointments_by_month || sampleTrend
  const breakdown = data?.breakdown || data?.by_specialization || [
    { name: 'Cardiology', value: 38 },
    { name: 'Dermatology', value: 27 },
    { name: 'Neurology', value: 19 },
    { name: 'Pediatrics', value: 31 },
    { name: 'General', value: 44 },
  ]
  const kpis = data?.kpis || data || {}

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const stats = [
    { label: 'Total users', value: kpis.total_users ?? kpis.users ?? 0, icon: Users, color: 'text-primary-600' },
    { label: 'Appointments', value: kpis.total_appointments ?? kpis.appointments ?? 0, icon: Calendar, color: 'text-emerald-600' },
    { label: 'Doctors', value: kpis.total_doctors ?? kpis.doctors ?? 0, icon: UserCog, color: 'text-sky-600' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400">Platform usage and trends.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label} hover={false} className="flex items-center gap-4 !p-4">
            <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary-600" /> Appointments over time
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={trend} margin={{ left: -20, right: 10, top: 10 }}>
            <defs>
              <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <Tooltip />
            <Area type="monotone" dataKey="appointments" stroke="#0d9488" fill="url(#appGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Appointments by specialty</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={breakdown} margin={{ left: -20, right: 10, top: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <Tooltip />
            <Bar dataKey="value" fill="#2dd4bf" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
