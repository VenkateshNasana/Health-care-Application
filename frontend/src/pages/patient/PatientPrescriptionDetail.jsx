import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ArrowLeft, Pill, Clock, Stethoscope, ClipboardList } from 'lucide-react'
import { getPrescriptionDetail } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'

export default function PatientPrescriptionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, loading, error, refetch } = useAsync(() => getPrescriptionDetail(id), [id])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />
  if (!data) return <div className="text-center py-20 text-slate-500">Prescription not found</div>

  const items = data.medications || data.items || (data.medication ? [data] : [])

  return (
    <div className="space-y-6 max-w-3xl">
      <button onClick={() => navigate('/patient/prescriptions')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> Back to prescriptions
      </button>

      <Card>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-900/20 flex items-center justify-center">
              <Pill className="w-6 h-6 text-sky-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{data.title || 'Prescription'}</h1>
              <p className="text-sm text-slate-500">{format(new Date(data.prescribed_at || data.created_at), 'MMM d, yyyy')}</p>
            </div>
          </div>
          <Badge variant="info" dot>{data.status || 'Active'}</Badge>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.doctor_name && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Stethoscope className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-slate-500">Prescribed by</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{data.doctor_name}</p>
              </div>
            </div>
          )}
          {data.duration && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Clock className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-slate-500">Duration</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{data.duration}</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Medications</h3>
        <div className="space-y-3">
          {items.map((m, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              <p className="font-medium text-slate-900 dark:text-white">{m.name || m.medication}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{(m.dosage || '')} {m.frequency ? `• ${m.frequency}` : ''}</p>
              {m.instructions && <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{m.instructions}</p>}
            </div>
          ))}
        </div>
        {data.notes && (
          <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><ClipboardList className="w-4 h-4" /> Notes</p>
            <p className="text-sm text-slate-700 dark:text-slate-300">{data.notes}</p>
          </div>
        )}
      </Card>
    </div>
  )
}
