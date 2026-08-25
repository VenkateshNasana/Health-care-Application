import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Pill, ArrowRight } from 'lucide-react'
import { getPrescriptions } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function PatientPrescriptions() {
  const { data, loading, error, refetch } = useAsync(getPrescriptions, [])
  const navigate = useNavigate()
  const rx = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Prescriptions</h1>
        <p className="text-slate-500 dark:text-slate-400">Your medications and treatment plans.</p>
      </div>

      {rx.length === 0 ? (
        <Card>
          <EmptyState icon={Pill} title="No prescriptions" description="Prescriptions from your doctor will appear here." />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rx.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card hover={false} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-900/20 flex items-center justify-center shrink-0">
                  <Pill className="w-6 h-6 text-sky-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white truncate">{p.medication || p.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {p.dosage} • {format(new Date(p.prescribed_at || p.created_at), 'MMM d, yyyy')}
                  </p>
                </div>
                <Button size="sm" variant="ghost" iconRight={ArrowRight} onClick={() => navigate(`/patient/prescriptions/${p.id}`)}>
                  View
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
