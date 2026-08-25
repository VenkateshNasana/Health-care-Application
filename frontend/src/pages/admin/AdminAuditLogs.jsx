import React from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Shield } from 'lucide-react'
import { getAuditLogs } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function AdminAuditLogs() {
  const { data, loading, error, refetch } = useAsync(getAuditLogs, [])
  const logs = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Audit logs</h1>
        <p className="text-slate-500 dark:text-slate-400">A secure record of important actions.</p>
      </div>

      {logs.length === 0 ? (
        <Card><EmptyState icon={Shield} title="No logs" description="Audit entries will appear here." /></Card>
      ) : (
        <Card className="!p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Actor</th>
                  <th className="text-left font-medium px-6 py-3">Action</th>
                  <th className="text-left font-medium px-6 py-3">Target</th>
                  <th className="text-left font-medium px-6 py-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {logs.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-3 font-medium text-slate-900 dark:text-white">{l.actor || l.user || 'System'}</td>
                    <td className="px-6 py-3"><Badge variant="info">{l.action}</Badge></td>
                    <td className="px-6 py-3 text-slate-500">{l.target || l.object || '—'}</td>
                    <td className="px-6 py-3 text-slate-500">{format(new Date(l.timestamp || l.created_at), 'MMM d, yyyy • h:mm a')}</td>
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
