import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, Stethoscope, CheckCircle2 } from 'lucide-react'
import { getDoctors, bookAppointment } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import { useToast } from '../../components/common/Toast'

const steps = ['Choose doctor', 'Pick a time', 'Add details']

export default function PatientBookAppointment() {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const { data, loading, error, refetch } = useAsync(() => getDoctors(), [])
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    doctor: location.state?.doctorId || '',
    date: '',
    time: '',
    reason: '',
    mode: 'IN_PERSON',
  })
  const [submitting, setSubmitting] = useState(false)

  const doctors = data?.results || data || []

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const payload = {
        doctor: form.doctor,
        date_time: `${form.date}T${form.time}`,
        reason: form.reason,
        appointment_type: form.mode,
      }
      await bookAppointment(payload)
      toast.success('Appointment booked!')
      navigate('/patient/appointments')
    } catch {
      toast.error('Could not book appointment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Book an appointment</h1>
        <p className="text-slate-500 dark:text-slate-400">A few steps to your next visit.</p>
      </div>

      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`flex items-center gap-2 ${i <= step ? 'text-primary-600' : 'text-slate-400'}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium ${i <= step ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-800'}`}>
                {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span className="text-sm font-medium hidden sm:block">{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-800'}`} />}
          </React.Fragment>
        ))}
      </div>

      <Card>
        {step === 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-white">Select a doctor</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {doctors.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setForm({ ...form, doctor: doc.id })}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-colors text-left ${form.doctor === String(doc.id) ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <Stethoscope className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Dr. {doc.first_name} {doc.last_name}</p>
                    <p className="text-xs text-slate-500">{doc.specialization}</p>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <Button disabled={!form.doctor} onClick={() => setStep(1)}>Continue</Button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Pick a date & time</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Date" type="date" name="date" icon={Calendar} value={form.date} onChange={handleChange} />
              <Input label="Time" type="time" name="time" icon={Clock} value={form.time} onChange={handleChange} />
            </div>
            <Select
              label="Consultation mode"
              name="mode"
              value={form.mode}
              onChange={handleChange}
              options={[
                { value: 'IN_PERSON', label: 'In person' },
                { value: 'VIDEO', label: 'Video call' },
                { value: 'PHONE', label: 'Phone call' },
              ]}
            />
            <div className="flex justify-between">
              <Button variant="secondary" onClick={() => setStep(0)}>Back</Button>
              <Button disabled={!form.date || !form.time} onClick={() => setStep(2)}>Continue</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Add details</h3>
            <Input label="Reason for visit" name="reason" icon={Stethoscope} placeholder="Briefly describe your symptoms..." value={form.reason} onChange={handleChange} required />
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-sm text-slate-600 dark:text-slate-300">
              <p><span className="font-medium">Mode:</span> {form.mode}</p>
              {form.date && form.time && (
                <p className="mt-1"><span className="font-medium">When:</span> {form.date} at {form.time}</p>
              )}
            </div>
            <div className="flex justify-between">
              <Button type="button" variant="secondary" onClick={() => setStep(1)}>Back</Button>
              <Button type="submit" loading={submitting} icon={CheckCircle2}>Confirm booking</Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  )
}
