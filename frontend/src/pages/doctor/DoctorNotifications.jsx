import React from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Bell, Circle } from 'lucide-react'
import { getNotifications } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function DoctorNotifications() {
  const { data, loading, error, refetch } = useAsync(getNotifications, [])
  const notifications = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notifications</h1>
        <p className="text-slate-500 dark:text-slate-400">Updates from your practice.</p>
      </div>

      {notifications.length === 0 ? (
        <Card><EmptyState icon={Bell} title="No notifications" description="You're all caught up." /></Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((n, i) => (
            <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card hover={false} className={`flex items-start gap-4 ${n.read ? 'opacity-70' : ''}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${n.read ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : 'bg-primary-100 dark:bg-primary-900/30 text-primary-600'}`}>
                  {n.read ? <Circle className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900 dark:text-white">{n.title}</p>
                  {n.message && <p className="text-sm text-slate-500 dark:text-slate-400">{n.message}</p>}
                  <p className="text-xs text-slate-400 mt-1">{format(new Date(n.created_at), 'MMM d, yyyy • h:mm a')}</p>
                </div>
                {!n.read && <span className="w-2 h-2 rounded-full bg-primary-500 mt-2" />}
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
