import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ArrowLeft, Calendar, User, Stethoscope, FileText, CheckCircle2 } from 'lucide-react'
import { getAppointments, updateAppointment } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Select from '../../components/common/Select'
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

export default function DoctorAppointmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const { data, loading, error, refetch } = useAsync(() => getAppointments(), [])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const appts = data?.results || data || []
  const appt = appts.find((a) => String(a.id) === String(id))
  if (!appt) return <div className="text-center py-20 text-slate-500">Appointment not found</div>

  const saveStatus = async () => {
    setBusy(true)
    try {
      await updateAppointment(id, { status })
      toast.success('Status updated')
      refetch()
    } catch {
      toast.error('Update failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <button onClick={() => navigate('/doctor/appointments')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> Back to appointments
      </button>

      <Card>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{appt.appointment_type || 'Appointment'}</h1>
            <Badge variant={statusVariant(appt.status)} dot className="mt-2">{appt.status}</Badge>
          </div>
          {appt.status !== 'COMPLETED' && appt.status !== 'CANCELLED' && (
            <Button icon={CheckCircle2} onClick={() => navigate(`/doctor/consultation/${appt.id}`)}>Start consultation</Button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <User className="w-5 h-5 text-primary-600" />
            <div>
              <p className="text-xs text-slate-500">Patient</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{appt.patient_name || '—'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <Calendar className="w-5 h-5 text-primary-600" />
            <div>
              <p className="text-xs text-slate-500">Date & time</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {format(new Date(appt.date_time || appt.scheduled_at), 'EEE, MMM d • h:mm a')}
              </p>
            </div>
          </div>
          {appt.reason && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 sm:col-span-2">
              <FileText className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-slate-500">Reason</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{appt.reason}</p>
              </div>
            </div>
          )}
        </div>

        {appt.notes && (
          <div className="mt-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-500 mb-1">Notes</p>
            <p className="text-sm text-slate-700 dark:text-slate-300">{appt.notes}</p>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Update status</h3>
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <Select
              label="Status"
              value={status || appt.status}
              onChange={(e) => setStatus(e.target.value)}
              options={[
                { value: 'SCHEDULED', label: 'Scheduled' },
                { value: 'COMPLETED', label: 'Completed' },
                { value: 'CANCELLED', label: 'Cancelled' },
                { value: 'PENDING', label: 'Pending' },
              ]}
            />
          </div>
          <Button loading={busy} onClick={saveStatus} disabled={status === appt.status}>Save</Button>
        </div>
      </Card>
    </div>
  )
}
