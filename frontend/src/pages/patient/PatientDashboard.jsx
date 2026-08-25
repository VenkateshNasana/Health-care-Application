import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import {
  CalendarDays,
  Pill,
  FileText,
  Activity,
  ArrowRight,
  Stethoscope,
  Bell,
  ClipboardList,
} from 'lucide-react'
import {
  getAppointments,
  getReports,
  getPrescriptions,
  getFollowups,
} from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import { useAuth } from '../../context/AuthContext'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'

function statusVariant(status) {
  const s = (status || '').toUpperCase()
  if (s === 'COMPLETED' || s === 'DONE') return 'success'
  if (s === 'CANCELLED') return 'danger'
  if (s === 'PENDING') return 'warning'
  return 'primary'
}

export default function PatientDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const fetchAll = async () => {
    const [appts, reports, rx, followups] = await Promise.all([
      getAppointments(),
      getReports(),
      getPrescriptions(),
      getFollowups(),
    ])
    return { appts, reports, rx, followups }
  }

  const { data, loading, error, refetch } = useAsync(fetchAll, [])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const appts = data?.appts?.results || data?.appts || []
  const reports = data?.reports?.results || data?.reports || []
  const rx = data?.rx?.results || data?.rx || []
  const followups = data?.followups?.results || data?.followups || []

  const now = new Date()
  const upcoming = appts
    .filter((a) => new Date(a.date_time || a.scheduled_at) >= now && a.status !== 'CANCELLED')
    .sort((a, b) => new Date(a.date_time || a.scheduled_at) - new Date(b.date_time || b.scheduled_at))
  const nextStep = upcoming[0]
  const reminders = followups.filter((f) => !f.completed && f.status !== 'DONE')

  const stats = [
    { label: 'Appointments', value: appts.length, icon: CalendarDays, color: 'text-primary-600' },
    { label: 'Prescriptions', value: rx.length, icon: Pill, color: 'text-sky-600' },
    { label: 'Reports', value: reports.length, icon: FileText, color: 'text-emerald-600' },
    { label: 'Follow-ups', value: followups.length, icon: ClipboardList, color: 'text-amber-600' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Hello, {user?.first_name || 'there'} 👋
        </h1>
        <p className="text-slate-500 dark:text-slate-400">Here's a snapshot of your care today.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} hover={false} className="flex items-center gap-4 !p-4">
            <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-600" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Your next step</h3>
            </div>
            {nextStep ? (
              <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-900/10 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-primary-700 dark:text-primary-300 font-medium">
                      {nextStep.appointment_type || 'Appointment'} with {nextStep.doctor_name || 'your doctor'}
                    </p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white mt-1 flex items-center gap-2">
                      <CalendarDays className="w-5 h-5 text-primary-600" />
                      {format(new Date(nextStep.date_time || nextStep.scheduled_at), 'EEE, MMM d • h:mm a')}
                    </p>
                  </div>
                  <Badge variant={statusVariant(nextStep.status)} dot>
                    {nextStep.status}
                  </Badge>
                </div>
                <Button className="mt-4" size="sm" iconRight={ArrowRight} onClick={() => navigate('/patient/appointments')}>
                  View details
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-500 dark:text-slate-400">No upcoming appointments.</p>
                <Button className="mt-3" size="sm" onClick={() => navigate('/patient/book-appointment')}>
                  Book an appointment
                </Button>
              </div>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Recent reports</h3>
              <button onClick={() => navigate('/patient/reports')} className="text-sm text-primary-600 hover:underline">
                See all
              </button>
            </div>
            {reports.length ? (
              <div className="space-y-3">
                {reports.slice(0, 3).map((r) => (
                  <button
                    key={r.id}
                    onClick={() => navigate(`/patient/reports/${r.id}`)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
                  >
                    <FileText className="w-5 h-5 text-emerald-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{r.title || r.name}</p>
                      <p className="text-xs text-slate-500">{format(new Date(r.uploaded_at || r.created_at), 'MMM d, yyyy')}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">No reports yet.</p>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Things to remember</h3>
              <Bell className="w-5 h-5 text-amber-500" />
            </div>
            {reminders.length ? (
              <ul className="space-y-3">
                {reminders.slice(0, 4).map((f) => (
                  <li key={f.id} className="flex gap-3 items-start">
                    <span className="w-2 h-2 mt-1.5 rounded-full bg-amber-500 shrink-0" />
                    <div>
                      <p className="text-sm text-slate-800 dark:text-slate-200">{f.title || f.note}</p>
                      {f.due_date && (
                        <p className="text-xs text-slate-400">Due {format(new Date(f.due_date), 'MMM d')}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">You're all caught up.</p>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Recent prescriptions</h3>
              <button onClick={() => navigate('/patient/prescriptions')} className="text-sm text-primary-600 hover:underline">
                See all
              </button>
            </div>
            {rx.length ? (
              <div className="space-y-3">
                {rx.slice(0, 3).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => navigate(`/patient/prescriptions/${p.id}`)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
                  >
                    <Pill className="w-5 h-5 text-sky-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{p.medication || p.title}</p>
                      <p className="text-xs text-slate-500">{format(new Date(p.prescribed_at || p.created_at), 'MMM d, yyyy')}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">No prescriptions yet.</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
