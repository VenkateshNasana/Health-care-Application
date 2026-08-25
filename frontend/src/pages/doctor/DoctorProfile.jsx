import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Pencil, Stethoscope } from 'lucide-react'
import { getProfile, updateProfile } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import { useToast } from '../../components/common/Toast'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'

export default function DoctorProfile() {
  const { data, loading, error, refetch } = useAsync(getProfile, [])
  const toast = useToast()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)

  const startEdit = () => {
    setForm({
      first_name: data.first_name || '',
      last_name: data.last_name || '',
      phone: data.phone || '',
      specialization: data.specialization || '',
      location: data.location || '',
      experience: data.experience || '',
      bio: data.bio || '',
    })
    setEditing(true)
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile(form)
      toast.success('Profile updated')
      setEditing(false)
      refetch()
    } catch {
      toast.error('Could not update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Profile</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your public practice information.</p>
        </div>
        {!editing && <Button icon={Pencil} onClick={startEdit}>Edit</Button>}
      </div>

      <Card>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
            <Stethoscope className="w-8 h-8 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Dr. {data.first_name} {data.last_name}</h2>
            <p className="text-sm text-primary-600 dark:text-primary-400">{data.specialization}</p>
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="First name" name="first_name" value={form.first_name} onChange={handleChange} />
              <Input label="Last name" name="last_name" value={form.last_name} onChange={handleChange} />
              <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
              <Input label="Specialization" name="specialization" value={form.specialization} onChange={handleChange} />
              <Input label="Location" name="location" value={form.location} onChange={handleChange} />
              <Input label="Experience (years)" name="experience" value={form.experience} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Bio</label>
              <textarea name="bio" value={form.bio} onChange={handleChange} rows={3}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
            </div>
            <div className="flex gap-3">
              <Button type="submit" loading={saving} icon={Save}>Save</Button>
              <Button type="button" variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Phone', value: data.phone },
              { label: 'Location', value: data.location },
              { label: 'Experience', value: data.experience ? `${data.experience} years` : '' },
              { label: 'Email', value: data.email },
              { label: 'Bio', value: data.bio },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">{item.value || '—'}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
