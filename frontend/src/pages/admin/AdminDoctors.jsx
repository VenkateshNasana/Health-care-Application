import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { UserCog, Plus, Stethoscope, Mail, MapPin } from 'lucide-react'
import { getDoctors, createDoctor, updateDoctor } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import { useToast } from '../../components/common/Toast'

export default function AdminDoctors() {
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', specialization: '', location: '', phone: '' })
  const [saving, setSaving] = useState(false)
  const { data, loading, error, refetch } = useAsync(getDoctors, [])

  const doctors = data?.results || data || []

  const openCreate = () => {
    setEditing(null)
    setForm({ first_name: '', last_name: '', email: '', specialization: '', location: '', phone: '' })
    setOpen(true)
  }
  const openEdit = (d) => {
    setEditing(d)
    setForm({ first_name: d.first_name, last_name: d.last_name, email: d.email, specialization: d.specialization, location: d.location, phone: d.phone })
    setOpen(true)
  }
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) await updateDoctor(editing.id, form)
      else await createDoctor(form)
      toast.success(editing ? 'Doctor updated' : 'Doctor created')
      setOpen(false)
      refetch()
    } catch {
      toast.error('Could not save doctor')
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Doctors</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage providers on the platform.</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>Add doctor</Button>
      </div>

      {doctors.length === 0 ? (
        <Card><EmptyState icon={UserCog} title="No doctors" description="Add your first provider to get started." /></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((d, i) => (
            <motion.div key={d.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card className="h-full flex flex-col">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Dr. {d.first_name} {d.last_name}</p>
                    <p className="text-xs text-primary-600">{d.specialization}</p>
                  </div>
                </div>
                <div className="mt-3 space-y-1 text-sm text-slate-500">
                  {d.email && <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> {d.email}</p>}
                  {d.location && <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {d.location}</p>}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Button size="sm" variant="secondary" className="w-full" onClick={() => openEdit(d)}>Edit</Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit doctor' : 'Add doctor'} size="md"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
            <Button loading={saving} onClick={handleSubmit}>{editing ? 'Save' : 'Create'}</Button>
          </div>
        }>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="First name" name="first_name" value={form.first_name} onChange={handleChange} required />
            <Input label="Last name" name="last_name" value={form.last_name} onChange={handleChange} required />
          </div>
          <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
          <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Specialization" name="specialization" value={form.specialization} onChange={handleChange} />
            <Input label="Location" name="location" value={form.location} onChange={handleChange} />
          </div>
        </form>
      </Modal>
    </div>
  )
}
