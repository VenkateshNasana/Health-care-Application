import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ClipboardList, Plus } from 'lucide-react'
import { getFollowups, createFollowup } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Modal from '../../components/common/Modal'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import { useToast } from '../../components/common/Toast'

export default function DoctorFollowups() {
  const { data, loading, error, refetch } = useAsync(getFollowups, [])
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ patient: '', title: '', description: '', due_date: '', priority: 'NORMAL' })
  const [saving, setSaving] = useState(false)

  const followups = data?.results || data || []

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await createFollowup(form)
      toast.success('Follow-up created')
      setOpen(false)
      setForm({ patient: '', title: '', description: '', due_date: '', priority: 'NORMAL' })
      refetch()
    } catch {
      toast.error('Could not create follow-up')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Follow-ups</h1>
          <p className="text-slate-500 dark:text-slate-400">Tasks and check-ins for your patients.</p>
        </div>
        <Button icon={Plus} onClick={() => setOpen(true)}>New follow-up</Button>
      </div>

      {followups.length === 0 ? (
        <Card><EmptyState icon={ClipboardList} title="No follow-ups" description="Create a follow-up task for a patient." /></Card>
      ) : (
        <div className="space-y-3">
          {followups.map((f, i) => (
            <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card hover={false} className="flex items-center gap-4">
                <ClipboardList className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="flex-1">
                  <p className="font-medium text-slate-900 dark:text-white">{f.title || f.note}</p>
                  {f.due_date && <p className="text-xs text-slate-400 mt-0.5">Due {format(new Date(f.due_date), 'MMM d, yyyy')}</p>}
                </div>
                <Badge variant={f.completed || f.status === 'DONE' ? 'success' : 'warning'} dot>
                  {f.completed || f.status === 'DONE' ? 'Done' : (f.priority || 'Open')}
                </Badge>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New follow-up" size="md"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
            <Button loading={saving} onClick={handleSubmit}>Create</Button>
          </div>
        }>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Patient ID" name="patient" value={form.patient} onChange={handleChange} placeholder="Patient ID" required />
          <Input label="Title" name="title" value={form.title} onChange={handleChange} placeholder="Blood pressure check" required />
          <Input label="Description" name="description" value={form.description} onChange={handleChange} placeholder="Review readings" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Due date" type="date" name="due_date" value={form.due_date} onChange={handleChange} />
            <Input label="Priority" name="priority" value={form.priority} onChange={handleChange} placeholder="NORMAL" />
          </div>
        </form>
      </Modal>
    </div>
  )
}
