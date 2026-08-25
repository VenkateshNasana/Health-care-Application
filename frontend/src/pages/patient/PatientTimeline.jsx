import React from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Calendar, Pill, FileText, Stethoscope, ClipboardList, Activity } from 'lucide-react'
import { getTimeline } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

const typeMeta = {
  appointment: { icon: Calendar, color: 'bg-primary-100 dark:bg-primary-900/30 text-primary-600' },
  prescription: { icon: Pill, color: 'bg-sky-100 dark:bg-sky-900/30 text-sky-600' },
  report: { icon: FileText, color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' },
  consultation: { icon: Stethoscope, color: 'bg-violet-100 dark:bg-violet-900/30 text-violet-600' },
  followup: { icon: ClipboardList, color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600' },
}

export default function PatientTimeline() {
  const { data, loading, error, refetch } = useAsync(getTimeline, [])
  const events = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Care timeline</h1>
        <p className="text-slate-500 dark:text-slate-400">A chronological view of your health journey.</p>
      </div>

      {events.length === 0 ? (
        <Card>
          <EmptyState icon={Activity} title="No activity yet" description="Your care milestones will appear here." />
        </Card>
      ) : (
        <div className="relative pl-4">
          <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-5">
            {events.map((ev, i) => {
              const meta = typeMeta[ev.type] || typeMeta.appointment
              return (
                <motion.div
                  key={ev.id || i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="relative flex gap-4"
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 z-10 ${meta.color}`}>
                    <meta.icon className="w-5 h-5" />
                  </div>
                  <Card className="flex-1 !p-4">
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{ev.title}</p>
                        {ev.description && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{ev.description}</p>}
                      </div>
                      <div className="text-right">
                        <Badge variant="neutral">{ev.type}</Badge>
                        <p className="text-xs text-slate-400 mt-1">
                          {format(new Date(ev.date_time || ev.created_at), 'MMM d, yyyy')}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
