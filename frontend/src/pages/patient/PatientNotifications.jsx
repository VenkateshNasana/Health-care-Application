import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Bell, Check, CheckCheck, Circle } from 'lucide-react'
import { getNotifications, markNotificationRead } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import { useToast } from '../../components/common/Toast'

export default function PatientNotifications() {
  const { data, loading, error, refetch } = useAsync(getNotifications, [])
  const toast = useToast()
  const [readIds, setReadIds] = useState([])
  const notifications = data?.results || data || []

  const markRead = async (n) => {
    if (n.read || readIds.includes(n.id)) return
    try {
      await markNotificationRead(n.id)
      setReadIds((prev) => [...prev, n.id])
    } catch {
      toast.error('Could not mark as read')
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notifications</h1>
          <p className="text-slate-500 dark:text-slate-400">Stay updated on your care.</p>
        </div>
        {notifications.some((n) => !n.read && !readIds.includes(n.id)) && (
          <Button variant="secondary" icon={CheckCheck} onClick={() => notifications.forEach(markRead)}>Mark all read</Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <Card>
          <EmptyState icon={Bell} title="No notifications" description="You're all caught up." />
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((n, i) => {
            const isRead = n.read || readIds.includes(n.id)
            return (
              <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                <Card hover={false} className={`flex items-start gap-4 cursor-pointer ${isRead ? 'opacity-70' : ''}`} onClick={() => markRead(n)}>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${isRead ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : 'bg-primary-100 dark:bg-primary-900/30 text-primary-600'}`}>
                    {isRead ? <Circle className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 dark:text-white">{n.title}</p>
                    {n.message && <p className="text-sm text-slate-500 dark:text-slate-400">{n.message}</p>}
                    <p className="text-xs text-slate-400 mt-1">{format(new Date(n.created_at), 'MMM d, yyyy • h:mm a')}</p>
                  </div>
                  {!isRead && (
                    <button className="text-primary-600 hover:text-primary-700" onClick={(e) => { e.stopPropagation(); markRead(n) }}>
                      <Check className="w-5 h-5" />
                    </button>
                  )}
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
