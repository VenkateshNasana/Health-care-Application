import React from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Star, CheckCircle2 } from 'lucide-react'
import { getFeedback } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

function ratingVariant(rating) {
  if (rating >= 4) return 'success'
  if (rating >= 3) return 'warning'
  return 'danger'
}

export default function AdminFeedback() {
  const { data, loading, error, refetch } = useAsync(getFeedback, [])
  const feedback = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const avg = feedback.length ? (feedback.reduce((s, f) => s + (f.rating || 0), 0) / feedback.length).toFixed(1) : '0.0'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Feedback</h1>
        <p className="text-slate-500 dark:text-slate-400">What patients and doctors are saying.</p>
      </div>

      <Card hover={false} className="flex items-center gap-4 !p-4 max-w-xs">
        <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
          <Star className="w-6 h-6 text-amber-500" />
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{avg}</p>
          <p className="text-xs text-slate-500">Average rating</p>
        </div>
      </Card>

      {feedback.length === 0 ? (
        <Card><EmptyState icon={MessageSquare} title="No feedback" description="Feedback submissions will appear here." /></Card>
      ) : (
        <div className="space-y-3">
          {feedback.map((f, i) => (
            <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card hover={false}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-slate-900 dark:text-white">{f.user_name || 'Anonymous'}</p>
                      {f.resolved && <Badge variant="success" dot><CheckCircle2 className="w-3 h-3" /> Resolved</Badge>}
                    </div>
                    {f.message && <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{f.message}</p>}
                  </div>
                  {f.rating != null && <Badge variant={ratingVariant(f.rating)}>★ {f.rating}</Badge>}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
