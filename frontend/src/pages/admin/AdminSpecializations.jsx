import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Tag, Trash2 } from 'lucide-react'
import {
  getSpecializations, createSpecialization, updateSpecialization, deleteSpecialization,
} from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import ConfirmModal from '../../components/common/ConfirmModal'
import { useToast } from '../../components/common/Toast'

export default function AdminSpecializations() {
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const { data, loading, error, refetch } = useAsync(getSpecializations, [])

  const specs = data?.results || data || []

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await createSpecialization({ name })
      toast.success('Specialization added')
      setOpen(false)
      setName('')
      refetch()
    } catch {
      toast.error('Could not add')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteSpecialization(toDelete.id)
      toast.success('Removed')
      setToDelete(null)
      refetch()
    } catch {
      toast.error('Could not remove')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Specializations</h1>
          <p className="text-slate-500 dark:text-slate-400">Categories doctors can belong to.</p>
        </div>
        <Button icon={Plus} onClick={() => setOpen(true)}>Add specialization</Button>
      </div>

      {specs.length === 0 ? (
        <Card><EmptyState icon={Tag} title="No specializations" description="Add your first category." /></Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {specs.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card hover={false} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                  <Tag className="w-5 h-5 text-primary-600" />
                </div>
                <p className="flex-1 font-medium text-slate-900 dark:text-white">{s.name}</p>
                <button onClick={() => setToDelete(s)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Add specialization" size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
            <Button loading={saving} onClick={handleSubmit}>Add</Button>
          </div>
        }>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Cardiology" />
      </Modal>

      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={handleDelete} loading={deleting}
        title="Remove specialization?" message="This will delete the category permanently." confirmText="Remove" />
    </div>
  )
}
