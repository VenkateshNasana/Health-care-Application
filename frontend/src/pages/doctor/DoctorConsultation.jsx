import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Stethoscope, Plus, Save, Pill } from 'lucide-react'
import { getAppointments, createConsultation, createPrescription } from '../../services/doctor'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import { useToast } from '../../components/common/Toast'

export default function DoctorConsultation() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { data, loading, error } = useAsync(() => getAppointments(), [])

  const appts = data?.results || data || []
  const appointment = appts.find((a) => String(a.id) === String(id))

  const [form, setForm] = useState({
    diagnosis: '',
    notes: '',
    prescription_title: '',
    medication: '',
    dosage: '',
    frequency: '',
    instructions: '',
  })
  const [medList, setMedList] = useState([])
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const addMed = () => {
    if (!form.medication) {
      toast.error('Enter a medication name')
      return
    }
    setMedList((prev) => [...prev, {
      name: form.medication,
      dosage: form.dosage,
      frequency: form.frequency,
      instructions: form.instructions,
    }])
    setForm({ ...form, medication: '', dosage: '', frequency: '', instructions: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await createConsultation({
        appointment: id,
        diagnosis: form.diagnosis,
        notes: form.notes,
      })
      if (medList.length) {
        await Promise.all(medList.map((m) =>
          createPrescription({ appointment: id, ...m, title: form.prescription_title })
        ))
      }
      toast.success('Consultation saved')
      navigate('/doctor/appointments')
    } catch {
      toast.error('Could not save consultation')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={() => window.location.reload()} />

  return (
    <div className="space-y-6 max-w-3xl">
      <button onClick={() => navigate('/doctor/appointments')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> Back to appointments
      </button>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Consultation</h1>
            <p className="text-sm text-slate-500">{appointment?.patient_name || 'Patient'} • {appointment?.appointment_type || 'Visit'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Diagnosis" name="diagnosis" value={form.diagnosis} onChange={handleChange} placeholder="Primary diagnosis" />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Consultation notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={4}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
          </div>

          <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2"><Pill className="w-4 h-4 text-sky-600" /> Prescription</h3>
            <Input label="Prescription title" name="prescription_title" value={form.prescription_title} onChange={handleChange} placeholder="e.g. Treatment plan" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              <Input label="Medication" name="medication" value={form.medication} onChange={handleChange} placeholder="Amoxicillin" />
              <Input label="Dosage" name="dosage" value={form.dosage} onChange={handleChange} placeholder="500mg" />
              <Input label="Frequency" name="frequency" value={form.frequency} onChange={handleChange} placeholder="Twice daily" />
            </div>
            <Input label="Instructions" name="instructions" value={form.instructions} onChange={handleChange} className="mt-3" placeholder="After meals" />
            <Button type="button" variant="secondary" size="sm" icon={Plus} className="mt-3" onClick={addMed}>Add medication</Button>

            {medList.length > 0 && (
              <div className="mt-3 space-y-2">
                {medList.map((m, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-sm text-slate-700 dark:text-slate-300">{m.name} • {m.dosage} {m.frequency && `• ${m.frequency}`}</p>
                    <button type="button" onClick={() => setMedList((prev) => prev.filter((_, idx) => idx !== i))} className="text-red-500 text-sm">Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <Button type="submit" loading={saving} icon={Save}>Save consultation</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
