import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { FileText, Upload, ArrowRight, Trash2, Paperclip } from 'lucide-react'
import { getReports, uploadReport, deleteReport } from '../../services/patient'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Input from '../../components/common/Input'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import ConfirmModal from '../../components/common/ConfirmModal'
import { useToast } from '../../components/common/Toast'

export default function PatientReports() {
  const { data, loading, error, refetch } = useAsync(getReports, [])
  const toast = useToast()
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const reports = data?.results || data || []

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) {
      toast.error('Please choose a file')
      return
    }
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('title', title || file.name)
      await uploadReport(fd)
      toast.success('Report uploaded')
      setUploadOpen(false)
      setTitle('')
      setFile(null)
      refetch()
    } catch {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteReport(toDelete.id)
      toast.success('Report deleted')
      setToDelete(null)
      refetch()
    } catch {
      toast.error('Could not delete')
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Health reports</h1>
          <p className="text-slate-500 dark:text-slate-400">Upload and review your medical documents.</p>
        </div>
        <Button icon={Upload} onClick={() => setUploadOpen(true)}>Upload report</Button>
      </div>

      {reports.length === 0 ? (
        <Card>
          <EmptyState
            icon={FileText}
            title="No reports yet"
            description="Upload your lab results, scans, or documents to keep them safe."
            action={<Button icon={Upload} onClick={() => setUploadOpen(true)}>Upload your first report</Button>}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reports.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card hover={false} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white truncate">{r.title || r.name}</p>
                  <p className="text-sm text-slate-500">{format(new Date(r.uploaded_at || r.created_at), 'MMM d, yyyy')}</p>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" iconRight={ArrowRight} onClick={() => navigate(`/patient/reports/${r.id}`)}>Open</Button>
                  <button onClick={() => setToDelete(r)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={uploadOpen} onClose={() => setUploadOpen(false)} title="Upload report" size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setUploadOpen(false)} disabled={uploading}>Cancel</Button>
            <Button loading={uploading} onClick={handleUpload}>Upload</Button>
          </div>
        }>
        <form onSubmit={handleUpload} className="space-y-4">
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Blood test - March" />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">File</label>
            <button type="button" onClick={() => fileRef.current?.click()} className="w-full flex items-center justify-center gap-2 px-4 py-6 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-500 hover:border-primary-400 hover:text-primary-600 transition-colors">
              <Paperclip className="w-5 h-5" />
              {file ? file.name : 'Click to choose a file'}
            </button>
            <input ref={fileRef} type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
          </div>
        </form>
      </Modal>

      <ConfirmModal
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete report?"
        message="This report will be permanently removed."
        confirmText="Delete"
      />
    </div>
  )
}
