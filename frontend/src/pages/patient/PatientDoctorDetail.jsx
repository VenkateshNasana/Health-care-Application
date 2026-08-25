import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ArrowLeft, MapPin, Star, CalendarPlus, Clock, Mail, Award } from 'lucide-react'
import { getDoctorDetail } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'

export default function PatientDoctorDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, loading, error, refetch } = useAsync(() => getDoctorDetail(id), [id])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />
  if (!data) return <EmptyState icon={Award} title="Doctor not found" />

  const availability = data.availability || data.slots || []

  return (
    <div className="space-y-6">
      <button onClick={() => navigate('/patient/doctors')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> Back to doctors
      </button>

      <Card>
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <div className="w-20 h-20 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
            <span className="text-3xl font-bold text-primary-700 dark:text-primary-400">
              {(data.first_name || 'D')[0]}
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dr. {data.first_name} {data.last_name}</h1>
              <Badge variant="primary" dot>{data.specialization}</Badge>
            </div>
            <div className="mt-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
              {data.location && <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {data.location}</p>}
              {data.email && <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> {data.email}</p>}
              {data.rating && <p className="flex items-center gap-2"><Star className="w-4 h-4 text-amber-400" /> {data.rating} / 5 ({data.reviews || 0} reviews)</p>}
              {data.experience && <p className="flex items-center gap-2"><Award className="w-4 h-4" /> {data.experience} years experience</p>}
            </div>
            {data.bio && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{data.bio}</p>}
          </div>
          <Button icon={CalendarPlus} onClick={() => navigate('/patient/book-appointment', { state: { doctorId: id } })}>
            Book appointment
          </Button>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-primary-600" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Availability</h3>
        </div>
        {availability.length ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {availability.map((slot, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center"
              >
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {typeof slot === 'string' ? slot : (slot.day || slot.label)}
                </p>
                {slot.time && <p className="text-xs text-slate-500 mt-0.5">{slot.time}</p>}
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState icon={Clock} title="No availability listed" description="This doctor hasn't shared open slots yet." />
        )}
      </Card>
    </div>
  )
}
