import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ArrowLeft, FileText, Download, Calendar, User, FileType } from 'lucide-react'
import { getReports } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'

export default function PatientReportDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, loading, error, refetch } = useAsync(() => getReports(), [])

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  const reports = data?.results || data || []
  const report = reports.find((r) => String(r.id) === String(id))

  if (!report) return <div className="text-center py-20 text-slate-500">Report not found</div>

  return (
    <div className="space-y-6 max-w-3xl">
      <button onClick={() => navigate('/patient/reports')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> Back to reports
      </button>

      <Card>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
              <FileText className="w-7 h-7 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{report.title || report.name}</h1>
              <p className="text-sm text-slate-500">{format(new Date(report.uploaded_at || report.created_at), 'MMM d, yyyy • h:mm a')}</p>
            </div>
          </div>
          {report.file && (
            <a href={report.file} target="_blank" rel="noreferrer">
              <Button icon={Download}>Download</Button>
            </a>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {report.category && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <FileType className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-slate-500">Category</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{report.category}</p>
              </div>
            </div>
          )}
          {report.uploaded_by && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <User className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-slate-500">Uploaded by</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{report.uploaded_by}</p>
              </div>
            </div>
          )}
        </div>

        {report.notes && (
          <div className="mt-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-500 mb-1">Notes</p>
            <p className="text-sm text-slate-700 dark:text-slate-300">{report.notes}</p>
          </div>
        )}

        {report.file && (
          <div className="mt-4 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4">
            <p className="text-sm text-slate-500 mb-2">Preview</p>
            {String(report.file).match(/\.(png|jpe?g|gif|webp)$/i) ? (
              <img src={report.file} alt={report.title} className="max-h-80 rounded-lg mx-auto" />
            ) : (
              <iframe src={report.file} title={report.title} className="w-full h-96 rounded-lg bg-white dark:bg-slate-900" />
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
