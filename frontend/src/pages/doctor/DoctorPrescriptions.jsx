import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Pill, Plus, ArrowRight } from 'lucide-react'
import { getPrescriptions, createPrescription } from '../../services/doctor'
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

export default function DoctorPrescriptions() {
  const { data, loading, error, refetch } = useAsync(getPrescriptions, [])
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ patient: '', medication: '', dosage: '', frequency: '', duration: '', instructions: '' })
  const [saving, setSaving] = useState(false)

  const rx = data?.results || data || []

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await createPrescription(form)
      toast.success('Prescription created')
      setOpen(false)
      setForm({ patient: '', medication: '', dosage: '', frequency: '', duration: '', instructions: '' })
      refetch()
    } catch {
      toast.error('Could not create prescription')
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Prescriptions</h1>
          <p className="text-slate-500 dark:text-slate-400">Medications you've prescribed.</p>
        </div>
        <Button icon={Plus} onClick={() => setOpen(true)}>New prescription</Button>
      </div>

      {rx.length === 0 ? (
        <Card><EmptyState icon={Pill} title="No prescriptions" description="Create your first prescription for a patient." /></Card>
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
                  <p className="text-sm text-slate-500">{p.patient_name || ''} • {format(new Date(p.prescribed_at || p.created_at), 'MMM d, yyyy')}</p>
                </div>
                <Badge variant="info" dot>{p.status || 'Active'}</Badge>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New prescription" size="md"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
            <Button loading={saving} onClick={handleSubmit}>Create</Button>
          </div>
        }>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Patient ID" name="patient" value={form.patient} onChange={handleChange} placeholder="Patient ID" required />
          <Input label="Medication" name="medication" value={form.medication} onChange={handleChange} placeholder="Amoxicillin" required />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Dosage" name="dosage" value={form.dosage} onChange={handleChange} placeholder="500mg" />
            <Input label="Frequency" name="frequency" value={form.frequency} onChange={handleChange} placeholder="Twice daily" />
          </div>
          <Input label="Duration" name="duration" value={form.duration} onChange={handleChange} placeholder="7 days" />
          <Input label="Instructions" name="instructions" value={form.instructions} onChange={handleChange} placeholder="After meals" />
        </form>
      </Modal>
    </div>
  )
}
