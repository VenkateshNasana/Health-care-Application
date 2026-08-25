import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ArrowLeft, User, Phone, Droplet, Calendar, Pill, FileText, Stethoscope } from 'lucide-react'
import { getPatientDetail } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function DoctorPatientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, loading, error, refetch } = useAsync(() => getPatientDetail(id), [id])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />
  if (!data) return <EmptyState icon={User} title="Patient not found" />

  const appts = data.appointments || []
  const rx = data.prescriptions || []
  const reports = data.reports || []

  return (
    <div className="space-y-6">
      <button onClick={() => navigate('/doctor/patients')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> Back to patients
      </button>

      <Card>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-700">{(data.first_name || 'P')[0]}</span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{data.first_name} {data.last_name}</h1>
            <p className="text-sm text-slate-500">{data.email}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          {data.phone && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Phone className="w-4 h-4 text-primary-600" />
              <span className="text-sm text-slate-700 dark:text-slate-300">{data.phone}</span>
            </div>
          )}
          {data.blood_group && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Droplet className="w-4 h-4 text-red-500" />
              <span className="text-sm text-slate-700 dark:text-slate-300">{data.blood_group}</span>
            </div>
          )}
          {data.date_of_birth && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Calendar className="w-4 h-4 text-primary-600" />
              <span className="text-sm text-slate-700 dark:text-slate-300">{format(new Date(data.date_of_birth), 'MMM d, yyyy')}</span>
            </div>
          )}
          {data.allergies && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Stethoscope className="w-4 h-4 text-amber-500" />
              <span className="text-sm text-slate-700 dark:text-slate-300">{data.allergies}</span>
            </div>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-primary-600" /> Appointments</h3>
          {appts.length ? (
            <div className="space-y-2">
              {appts.map((a) => (
                <div key={a.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <span className="text-sm text-slate-700 dark:text-slate-300">{format(new Date(a.date_time || a.scheduled_at), 'MMM d')}</span>
                  <Badge variant="primary">{a.status}</Badge>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-slate-500">None yet.</p>}
        </Card>
        <Card>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2"><Pill className="w-4 h-4 text-sky-600" /> Prescriptions</h3>
          {rx.length ? (
            <div className="space-y-2">
              {rx.map((p) => (
                <div key={p.id} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{p.medication || p.title}</p>
                  <p className="text-xs text-slate-400">{format(new Date(p.prescribed_at || p.created_at), 'MMM d, yyyy')}</p>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-slate-500">None yet.</p>}
        </Card>
        <Card>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2"><FileText className="w-4 h-4 text-emerald-600" /> Reports</h3>
          {reports.length ? (
            <div className="space-y-2">
              {reports.map((r) => (
                <div key={r.id} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{r.title || r.name}</p>
                  <p className="text-xs text-slate-400">{format(new Date(r.uploaded_at || r.created_at), 'MMM d, yyyy')}</p>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-slate-500">None yet.</p>}
        </Card>
      </div>
    </div>
  )
}
