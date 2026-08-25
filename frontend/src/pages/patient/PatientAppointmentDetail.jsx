import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ArrowLeft, Calendar, Clock, User, Stethoscope, FileText, Video } from 'lucide-react'
import { getAppointmentDetail, cancelAppointment, rescheduleAppointment } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Modal from '../../components/common/Modal'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import { useToast } from '../../components/common/Toast'

function statusVariant(status) {
  const s = (status || '').toUpperCase()
  if (s === 'COMPLETED' || s === 'DONE') return 'success'
  if (s === 'CANCELLED') return 'danger'
  if (s === 'PENDING') return 'warning'
  return 'primary'
}

export default function PatientAppointmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { data, loading, error, refetch } = useAsync(() => getAppointmentDetail(id), [id])
  const [cancelOpen, setCancelOpen] = useState(false)
  const [rescheduleOpen, setRescheduleOpen] = useState(false)
  const [newDate, setNewDate] = useState('')
  const [busy, setBusy] = useState(false)

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />
  if (!data) return <div className="text-center py-20 text-slate-500">Appointment not found</div>

  const doCancel = async () => {
    setBusy(true)
    try {
      await cancelAppointment(id)
      toast.success('Appointment cancelled')
      setCancelOpen(false)
      refetch()
    } catch {
      toast.error('Could not cancel')
    } finally {
      setBusy(false)
    }
  }

  const doReschedule = async () => {
    setBusy(true)
    try {
      await rescheduleAppointment(id, { date_time: newDate })
      toast.success('Appointment rescheduled')
      setRescheduleOpen(false)
      refetch()
    } catch {
      toast.error('Could not reschedule')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <button onClick={() => navigate('/patient/appointments')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> Back to appointments
      </button>

      <Card>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{data.appointment_type || 'Appointment'}</h1>
            <Badge variant={statusVariant(data.status)} dot className="mt-2">{data.status}</Badge>
          </div>
          <div className="flex gap-2">
            {data.status !== 'CANCELLED' && data.status !== 'COMPLETED' && (
              <>
                <Button variant="secondary" onClick={() => setRescheduleOpen(true)}>Reschedule</Button>
                <Button variant="ghost" className="text-red-600" onClick={() => setCancelOpen(true)}>Cancel</Button>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <Calendar className="w-5 h-5 text-primary-600" />
            <div>
              <p className="text-xs text-slate-500">Date & time</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {format(new Date(data.date_time || data.scheduled_at), 'EEE, MMM d • h:mm a')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <Stethoscope className="w-5 h-5 text-primary-600" />
            <div>
              <p className="text-xs text-slate-500">Doctor</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{data.doctor_name || '—'}</p>
            </div>
          </div>
          {data.mode && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Video className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-slate-500">Mode</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{data.mode}</p>
              </div>
            </div>
          )}
          {data.reason && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <FileText className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-slate-500">Reason</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{data.reason}</p>
              </div>
            </div>
          )}
        </div>

        {data.notes && (
          <div className="mt-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-500 mb-1">Notes</p>
            <p className="text-sm text-slate-700 dark:text-slate-300">{data.notes}</p>
          </div>
        )}
      </Card>

      <Modal open={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancel appointment" size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setCancelOpen(false)} disabled={busy}>Keep it</Button>
            <Button variant="danger" loading={busy} onClick={doCancel}>Cancel appointment</Button>
          </div>
        }>
        <p className="text-sm text-slate-600 dark:text-slate-300">Are you sure you want to cancel this appointment?</p>
      </Modal>

      <Modal open={rescheduleOpen} onClose={() => setRescheduleOpen(false)} title="Reschedule appointment" size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setRescheduleOpen(false)} disabled={busy}>Cancel</Button>
            <Button loading={busy} onClick={doReschedule}>Save new time</Button>
          </div>
        }>
        <Input label="New date & time" type="datetime-local" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
      </Modal>
    </div>
  )
}
