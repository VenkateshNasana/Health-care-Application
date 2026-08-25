import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import {
  CalendarDays, Users, Pill, ClipboardList, ArrowRight, Stethoscope, Activity,
} from 'lucide-react'
import {
  getAppointments, getPatients, getFollowups, getPrescriptions,
} from '../../services/doctor'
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

export default function DoctorDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const fetchAll = async () => {
    const [appts, patients, followups, rx] = await Promise.all([
      getAppointments(), getPatients(), getFollowups(), getPrescriptions(),
    ])
    return { appts, patients, followups, rx }
  }
  const { data, loading, error, refetch } = useAsync(fetchAll, [])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const appts = data?.appts?.results || data?.appts || []
  const patients = data?.patients?.results || data?.patients || []
  const followups = data?.followups?.results || data?.followups || []
  const rx = data?.rx?.results || data?.rx || []

  const now = new Date()
  const upcoming = appts
    .filter((a) => new Date(a.date_time || a.scheduled_at) >= now && a.status !== 'CANCELLED')
    .sort((a, b) => new Date(a.date_time || a.scheduled_at) - new Date(b.date_time || a.scheduled_at))

  const stats = [
    { label: "Today's appointments", value: appts.length, icon: CalendarDays, color: 'text-primary-600' },
    { label: 'My patients', value: patients.length, icon: Users, color: 'text-sky-600' },
    { label: 'Open follow-ups', value: followups.length, icon: ClipboardList, color: 'text-amber-600' },
    { label: 'Prescriptions', value: rx.length, icon: Pill, color: 'text-emerald-600' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Good day, Dr. {user?.last_name || 'Doctor'} 👋
        </h1>
        <p className="text-slate-500 dark:text-slate-400">Here's your practice at a glance.</p>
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
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-600" /> Upcoming appointments
            </h3>
            <button onClick={() => navigate('/doctor/appointments')} className="text-sm text-primary-600 hover:underline">See all</button>
          </div>
          {upcoming.length ? (
            <div className="space-y-3">
              {upcoming.slice(0, 4).map((a) => (
                <div key={a.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                    <CalendarDays className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{a.patient_name || 'Patient'}</p>
                    <p className="text-xs text-slate-500">{format(new Date(a.date_time || a.scheduled_at), 'EEE, MMM d • h:mm a')}</p>
                  </div>
                  <Badge variant={statusVariant(a.status)} dot>{a.status}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 text-center py-6">No upcoming appointments.</p>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-sky-600" /> Recent patients
            </h3>
            <button onClick={() => navigate('/doctor/patients')} className="text-sm text-primary-600 hover:underline">See all</button>
          </div>
          {patients.length ? (
            <div className="space-y-3">
              {patients.slice(0, 5).map((p) => (
                <button key={p.id} onClick={() => navigate(`/doctor/patients/${p.id}`)}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left">
                  <div className="w-9 h-9 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary-700">{(p.first_name || 'P')[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{p.first_name} {p.last_name}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 text-center py-6">No patients yet.</p>
          )}
        </Card>
      </div>
    </div>
  )
}
