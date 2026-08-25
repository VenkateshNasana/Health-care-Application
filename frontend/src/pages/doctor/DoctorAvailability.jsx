import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Plus, Trash2, Save } from 'lucide-react'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Select from '../../components/common/Select'
import Input from '../../components/common/Input'
import { useToast } from '../../components/common/Toast'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function DoctorAvailability() {
  const toast = useToast()
  const [slots, setSlots] = useState([
    { day: 'Monday', start: '09:00', end: '17:00' },
    { day: 'Tuesday', start: '09:00', end: '17:00' },
    { day: 'Wednesday', start: '09:00', end: '17:00' },
  ])
  const [saving, setSaving] = useState(false)

  const updateSlot = (i, key, value) => {
    setSlots((prev) => prev.map((s, idx) => (idx === i ? { ...s, [key]: value } : s)))
  }

  const addSlot = () => setSlots((prev) => [...prev, { day: 'Monday', start: '09:00', end: '17:00' }])
  const removeSlot = (i) => setSlots((prev) => prev.filter((_, idx) => idx !== i))

  const handleSave = (e) => {
    e.preventDefault()
    setSaving(true)
    setTimeout(() => {
      toast.success('Availability saved')
      setSaving(false)
    }, 600)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Availability</h1>
        <p className="text-slate-500 dark:text-slate-400">Set the hours patients can book you.</p>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-slate-900 dark:text-white">Weekly schedule</h3>
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <div className="hidden sm:grid grid-cols-12 gap-3 px-1 text-xs font-medium text-slate-500">
            <div className="col-span-4">Day</div>
            <div className="col-span-3">From</div>
            <div className="col-span-3">To</div>
            <div className="col-span-2" />
          </div>
          {slots.map((slot, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="col-span-4">
                <Select
                  value={slot.day}
                  onChange={(e) => updateSlot(i, 'day', e.target.value)}
                  options={DAYS.map((d) => ({ value: d, label: d }))}
                />
              </div>
              <div className="col-span-3">
                <Input type="time" value={slot.start} onChange={(e) => updateSlot(i, 'start', e.target.value)} />
              </div>
              <div className="col-span-3">
                <Input type="time" value={slot.end} onChange={(e) => updateSlot(i, 'end', e.target.value)} />
              </div>
              <div className="col-span-2 flex justify-center">
                <button type="button" onClick={() => removeSlot(i)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
          <Button type="button" variant="secondary" icon={Plus} onClick={addSlot}>Add time slot</Button>
          <div className="flex justify-end pt-2">
            <Button type="submit" loading={saving} icon={Save}>Save availability</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
