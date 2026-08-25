import React from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ClipboardList, CheckCircle2, Circle, CalendarClock } from 'lucide-react'
import { getFollowups } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function PatientFollowups() {
  const { data, loading, error, refetch } = useAsync(getFollowups, [])
  const followups = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const open = followups.filter((f) => !f.completed && f.status !== 'DONE')
  const done = followups.filter((f) => f.completed || f.status === 'DONE')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Follow-ups</h1>
        <p className="text-slate-500 dark:text-slate-400">Stay on track with your care plan.</p>
      </div>

      {followups.length === 0 ? (
        <Card>
          <EmptyState icon={ClipboardList} title="No follow-ups" description="Your doctor will add follow-up tasks here." />
        </Card>
      ) : (
        <div className="space-y-6">
          {open.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3">To do ({open.length})</h3>
              <div className="space-y-3">
                {open.map((f, i) => (
                  <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                    <Card hover={false} className="flex items-center gap-4">
                      <Circle className="w-5 h-5 text-amber-500 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 dark:text-white">{f.title || f.note}</p>
                        {f.description && <p className="text-sm text-slate-500">{f.description}</p>}
                        {f.due_date && (
                          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                            <CalendarClock className="w-3.5 h-3.5" /> Due {format(new Date(f.due_date), 'MMM d, yyyy')}
                          </p>
                        )}
                      </div>
                      <Badge variant="warning" dot>{f.priority || 'Normal'}</Badge>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {done.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3">Completed ({done.length})</h3>
              <div className="space-y-3">
                {done.map((f, i) => (
                  <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                    <Card hover={false} className="flex items-center gap-4 opacity-70">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 dark:text-white line-through">{f.title || f.note}</p>
                      </div>
                      <Badge variant="success">Done</Badge>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
