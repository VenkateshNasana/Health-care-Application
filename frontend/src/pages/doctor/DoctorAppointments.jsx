import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format, parse } from 'date-fns'
import { Calendar, Filter } from 'lucide-react'
import { getAppointments, updateAppointment } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Select from '../../components/common/Select'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import { useToast } from '../../components/common/Toast'

function statusVariant(status) {
  const s = (status || '').toUpperCase()
  if (s === 'COMPLETED' || s === 'DONE') return 'success'
  if (s === 'CANCELLED') return 'danger'
  if (s === 'PENDING') return 'warning'
  return 'primary'
}

const statusOptions = [
  { value: '', label: 'All statuses' },
  { value: 'UPCOMING', label: 'Upcoming' },
  { value: 'CONFIRMED', label: 'Confirmed' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

export default function DoctorAppointments() {
  const [filter, setFilter] = useState('')
  const [editAppt, setEditAppt] = useState(null)
  const [newStatus, setNewStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const navigate = useNavigate()
  const { data, loading, error, refetch } = useAsync(() => getAppointments({ status: filter }), [filter])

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

  const saveStatus = async () => {
    setBusy(true)
    try {
      await updateAppointment(editAppt.id, { status: newStatus })
      toast.success('Appointment updated')
      setEditAppt(null)
      refetch()
    } catch {
      toast.error('Update failed')
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Appointments</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your patient visits.</p>
        </div>
        <Select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-44"
          options={[{ value: '', label: 'All statuses' }, ...statusOptions]} />
      </div>

      {appts.length === 0 ? (
        <Card><EmptyState icon={Calendar} title="No appointments" description="Appointments with patients will appear here." /></Card>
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
                    <p className="font-semibold text-slate-900 dark:text-white">{a.patient_name || 'Patient'}</p>
                    <Badge variant={statusVariant(a.status)} dot>{a.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {a.appointment_type || 'Visit'} • {formatApptDateTime(a)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => navigate(`/doctor/appointments/${a.id}`)}>View</Button>
                  <Button size="sm" onClick={() => { setEditAppt(a); setNewStatus(a.status) }}>Update</Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={!!editAppt} onClose={() => setEditAppt(null)} title="Update appointment" size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setEditAppt(null)} disabled={busy}>Cancel</Button>
            <Button loading={busy} onClick={saveStatus}>Save</Button>
          </div>
        }>
        <Select label="Status" value={newStatus} onChange={(e) => setNewStatus(e.target.value)} options={statusOptions} />
      </Modal>
    </div>
  )
}
