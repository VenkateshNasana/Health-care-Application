import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Stethoscope, MapPin, Star, ArrowRight, CalendarPlus } from 'lucide-react'
import { getDoctors } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function PatientDoctors() {
  const [query, setQuery] = useState('')
  const [specialization, setSpecialization] = useState('')
  const { data, loading, error, refetch } = useAsync(() => getDoctors({ search: query, specialization }), [query, specialization])
  const navigate = useNavigate()

  const doctors = data?.results || data || []

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Find a doctor</h1>
        <p className="text-slate-500 dark:text-slate-400">Search specialists and book a visit.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="md:col-span-2">
          <Input
            placeholder="Search by name or condition..."
            icon={Search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select
          placeholder="Specialization"
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          options={[
            { value: '', label: 'All specializations' },
            { value: 'cardiology', label: 'Cardiology' },
            { value: 'dermatology', label: 'Dermatology' },
            { value: 'neurology', label: 'Neurology' },
            { value: 'pediatrics', label: 'Pediatrics' },
            { value: 'general', label: 'General Medicine' },
          ]}
        />
      </div>

      {doctors.length === 0 ? (
        <Card>
          <EmptyState icon={Stethoscope} title="No doctors found" description="Try adjusting your search or filters." />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-700 dark:text-primary-400">
                      {(doc.first_name || 'D')[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Dr. {doc.first_name} {doc.last_name}</p>
                    <p className="text-xs text-primary-600 dark:text-primary-400">{doc.specialization || 'Specialist'}</p>
                  </div>
                </div>
                <div className="mt-3 space-y-1 text-sm text-slate-500 dark:text-slate-400">
                  {doc.location && (
                    <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {doc.location}</p>
                  )}
                  {doc.rating && (
                    <p className="flex items-center gap-2"><Star className="w-4 h-4 text-amber-400" /> {doc.rating} / 5</p>
                  )}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                  <Button size="sm" variant="secondary" className="flex-1" onClick={() => navigate(`/patient/doctors/${doc.id}`)}>
                    View
                  </Button>
                  <Button size="sm" className="flex-1" icon={CalendarPlus} onClick={() => navigate('/patient/book-appointment', { state: { doctorId: doc.id } })}>
                    Book
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
