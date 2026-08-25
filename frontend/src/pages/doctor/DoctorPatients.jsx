import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, Search, ArrowRight, UserPlus } from 'lucide-react'
import { getPatients } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function DoctorPatients() {
  const [query, setQuery] = useState('')
  const { data, loading, error, refetch } = useAsync(() => getPatients({ search: query }), [query])
  const navigate = useNavigate()
  const patients = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My patients</h1>
        <p className="text-slate-500 dark:text-slate-400">People under your care.</p>
      </div>

      <Input placeholder="Search patients by name..." icon={Search} value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-md" />

      {patients.length === 0 ? (
        <Card><EmptyState icon={Users} title="No patients" description="Patients who book with you will appear here." /></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patients.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card className="h-full flex flex-col">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-700">{(p.first_name || 'P')[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{p.first_name} {p.last_name}</p>
                    <p className="text-xs text-slate-500">{p.email}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.blood_group && <Badge variant="neutral">{p.blood_group}</Badge>}
                  {p.age && <Badge variant="neutral">{p.age} yrs</Badge>}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Button size="sm" variant="secondary" className="w-full" iconRight={ArrowRight} onClick={() => navigate(`/doctor/patients/${p.id}`)}>
                    View profile
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
