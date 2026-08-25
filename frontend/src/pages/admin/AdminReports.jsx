import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, Activity } from 'lucide-react'
import { getReports } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function AdminReports() {
  const { data, loading, error, refetch } = useAsync(getReports, [])
  const reports = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports</h1>
        <p className="text-slate-500 dark:text-slate-400">System and operational reports.</p>
      </div>

      {reports.length === 0 ? (
        <Card><EmptyState icon={FileText} title="No reports" description="Generated reports will appear here." /></Card>
      ) : (
        <div className="space-y-3">
          {reports.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card hover={false} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900 dark:text-white">{r.title || r.name}</p>
                  <p className="text-sm text-slate-500">{r.period || r.description || ''}</p>
                </div>
                <Badge variant="neutral">{r.type || 'Report'}</Badge>
                <Button size="sm" variant="ghost" icon={Download}>Export</Button>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
