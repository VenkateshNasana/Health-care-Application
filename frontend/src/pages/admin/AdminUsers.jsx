import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Search, Shield } from 'lucide-react'
import { getUsers, updateUser } from '../../services/admin'
import useAsync from '../../hooks/useAsync'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Select from '../../components/common/Select'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorState from '../../components/common/ErrorState'
import EmptyState from '../../components/common/EmptyState'
import { useToast } from '../../components/common/Toast'

export default function AdminUsers() {
  const [query, setQuery] = useState('')
  const [editUser, setEditUser] = useState(null)
  const [role, setRole] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const { data, loading, error, refetch } = useAsync(() => getUsers({ search: query }), [query])
  const users = data?.results || data || []

  const saveRole = async () => {
    setBusy(true)
    try {
      await updateUser(editUser.id, { role })
      toast.success('User updated')
      setEditUser(null)
      refetch()
    } catch {
      toast.error('Update failed')
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" className="py-20" />
  if (error) return <ErrorState onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Users</h1>
        <p className="text-slate-500 dark:text-slate-400">All registered accounts.</p>
      </div>

      <Input placeholder="Search users..." icon={Search} value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-md" />

      {users.length === 0 ? (
        <Card><EmptyState icon={Users} title="No users" description="No accounts match your search." /></Card>
      ) : (
        <Card className="!p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Name</th>
                  <th className="text-left font-medium px-6 py-3">Email</th>
                  <th className="text-left font-medium px-6 py-3">Role</th>
                  <th className="text-left font-medium px-6 py-3">Status</th>
                  <th className="text-right font-medium px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-3 font-medium text-slate-900 dark:text-white">{u.first_name} {u.last_name}</td>
                    <td className="px-6 py-3 text-slate-500">{u.email}</td>
                    <td className="px-6 py-3"><Badge variant={u.role === 'ADMIN' ? 'danger' : u.role === 'DOCTOR' ? 'info' : 'primary'}>{u.role}</Badge></td>
                    <td className="px-6 py-3">
                      {u.is_active ? <Badge variant="success" dot>Active</Badge> : <Badge variant="neutral" dot>Inactive</Badge>}
                    </td>
                    <td className="px-6 py-3 text-right">
                      <Button size="sm" variant="ghost" onClick={() => { setEditUser(u); setRole(u.role) }}>Edit</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal open={!!editUser} onClose={() => setEditUser(null)} title="Edit user" size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setEditUser(null)} disabled={busy}>Cancel</Button>
            <Button loading={busy} onClick={saveRole}>Save</Button>
          </div>
        }>
        <Select label="Role" value={role} onChange={(e) => setRole(e.target.value)}
          options={[
            { value: 'PATIENT', label: 'Patient' },
            { value: 'DOCTOR', label: 'Doctor' },
            { value: 'ADMIN', label: 'Admin' },
          ]} />
      </Modal>
    </div>
  )
}
