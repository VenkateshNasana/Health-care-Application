import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format, parse } from 'date-fns'
import { Calendar, Plus, Filter } from 'lucide-react'
import { getAppointments, cancelAppointment } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Select from '../../components/common/Select'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import ConfirmModal from '../../components/common/ConfirmModal'
import { useToast } from '../../components/common/Toast'

function statusVariant(status) {
  const s = (status || '').toUpperCase()
  if (s === 'COMPLETED' || s === 'DONE') return 'success'
  if (s === 'CANCELLED') return 'danger'
  if (s === 'PENDING') return 'warning'
  return 'primary'
}

export default function PatientAppointments() {
  const [statusFilter, setStatusFilter] = useState('')
  const [toCancel, setToCancel] = useState(null)
  const [cancelling, setCancelling] = useState(false)
  const toast = useToast()
  const navigate = useNavigate()
  const { data, loading, error, refetch } = useAsync(() => getAppointments({ status: statusFilter }), [statusFilter])

  const appts = data?.results || data || []

  const formatApptDateTime = useMemo(() => {
    return (a) => {
      try {
        const dateStr = a.appointment_date || ''
        const timeStr = a.appointment_time || ''
        if (!dateStr) return 'TBD'
        const date = parse(dateStr, 'yyyy-MM-dd', new Date())
        if (timeStr) {
          const time = parse(timeStr, 'HH:mm:ss', new Date())
          return format(time, 'EEE, MMM d • h:mm a')
        }
        return format(date, 'EEE, MMM d')
      } catch {
        return 'TBD'
      }
    }
  }, [])

  const confirmCancel = async () => {
    setCancelling(true)
    try {
      await cancelAppointment(toCancel.id)
      toast.success('Appointment cancelled')
      setToCancel(null)
      refetch()
    } catch {
      toast.error('Could not cancel appointment')
    } finally {
      setCancelling(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Appointments</h1>
          <p className="text-slate-500 dark:text-slate-400">View and manage your visits.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-44"
            options={[
              { value: '', label: 'All statuses' },
              { value: 'UPCOMING', label: 'Upcoming' },
              { value: 'CONFIRMED', label: 'Confirmed' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'CANCELLED', label: 'Cancelled' },
            ]}
          />
          <Button icon={Plus} onClick={() => navigate('/patient/book-appointment')}>Book</Button>
        </div>
      </div>

      {appts.length === 0 ? (
        <Card>
          <EmptyState
            icon={Calendar}
            title="No appointments"
            description="You have no appointments to show. Book your first visit."
            action={<Button icon={Plus} onClick={() => navigate('/patient/book-appointment')}>Book appointment</Button>}
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {appts.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card hover={false} className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-slate-900 dark:text-white">{a.appointment_type || 'Appointment'}</p>
                    <Badge variant={statusVariant(a.status)} dot>{a.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                    {a.doctor_name || 'Doctor'} • {formatApptDateTime(a)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => navigate(`/patient/appointments/${a.id}`)}>View</Button>
                  {a.status !== 'CANCELLED' && a.status !== 'COMPLETED' && (
                    <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setToCancel(a)}>Cancel</Button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!toCancel}
        onClose={() => setToCancel(null)}
        onConfirm={confirmCancel}
        loading={cancelling}
        title="Cancel appointment?"
        message="This action cannot be undone. Are you sure you want to cancel this appointment?"
        confirmText="Yes, cancel"
      />
    </div>
  )
}
