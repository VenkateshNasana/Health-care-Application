import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { format, parse } from 'date-fns'
import { Calendar, Filter } from 'lucide-react'
import { getAppointments } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Select from '../../components/common/Select'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

function statusVariant(status) {
  const s = (status || '').toUpperCase()
  if (s === 'COMPLETED' || s === 'DONE') return 'success'
  if (s === 'CANCELLED') return 'danger'
  if (s === 'PENDING') return 'warning'
  return 'primary'
}

export default function AdminAppointments() {
  const [filter, setFilter] = useState('')
  const { data, loading, error, refetch } = useAsync(() => getAppointments({ status: filter }), [filter])
  const appts = data?.results || data || []

  const formatDate = (a) => {
    try {
      const dateStr = a.appointment_date || ''
      if (!dateStr) return '—'
      const date = parse(dateStr, 'yyyy-MM-dd', new Date())
      return format(date, 'MMM d, yyyy')
    } catch {
      return '—'
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Appointments</h1>
          <p className="text-slate-500 dark:text-slate-400">Every visit across the platform.</p>
        </div>
        <Select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-44"
          options={[
            { value: '', label: 'All statuses' },
            { value: 'UPCOMING', label: 'Upcoming' },
            { value: 'CONFIRMED', label: 'Confirmed' },
            { value: 'COMPLETED', label: 'Completed' },
            { value: 'CANCELLED', label: 'Cancelled' },
          ]} />
      </div>

      {appts.length === 0 ? (
        <Card><EmptyState icon={Calendar} title="No appointments" description="No appointments to show." /></Card>
      ) : (
        <Card className="!p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Patient</th>
                  <th className="text-left font-medium px-6 py-3">Doctor</th>
                  <th className="text-left font-medium px-6 py-3">Date</th>
                  <th className="text-left font-medium px-6 py-3">Type</th>
                  <th className="text-right font-medium px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {appts.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-3 font-medium text-slate-900 dark:text-white">{a.patient_name || '—'}</td>
                    <td className="px-6 py-3 text-slate-500">{a.doctor_name || '—'}</td>
                    <td className="px-6 py-3 text-slate-500">{formatDate(a)}</td>
                    <td className="px-6 py-3 text-slate-500">{a.appointment_type || a.mode || '—'}</td>
                    <td className="px-6 py-3 text-right"><Badge variant={statusVariant(a.status)} dot>{a.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
