import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, Bell, Shield, Building2 } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import { useToast } from '../../components/common/Toast'

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'}`}
    >
      <motion.span
        layout
        className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow"
        animate={{ x: checked ? 20 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  )
}

export default function AdminSettings() {
  const { theme, setTheme } = useTheme()
  const toast = useToast()
  const [prefs, setPrefs] = useState({
    maintenanceMode: false,
    emailDigest: true,
    newSignupAlerts: true,
  })
  const update = (key) => (val) => {
    setPrefs((p) => ({ ...p, [key]: val }))
    toast.success('Setting saved')
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400">Platform configuration.</p>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-600" />
          </div>
          <h3 className="font-semibold text-slate-900 dark:text-white">General</h3>
        </div>
        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Theme</p>
            <p className="text-xs text-slate-500">Light or dark interface</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant={theme === 'light' ? 'primary' : 'secondary'} icon={Sun} onClick={() => setTheme('light')}>Light</Button>
            <Button size="sm" variant={theme === 'dark' ? 'primary' : 'secondary'} icon={Moon} onClick={() => setTheme('dark')}>Dark</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
            <Bell className="w-5 h-5 text-primary-600" />
          </div>
          <h3 className="font-semibold text-slate-900 dark:text-white">Alerts</h3>
        </div>
        <div className="space-y-3">
          {[
            { key: 'newSignupAlerts', label: 'New signup alerts', desc: 'Notify when a new user registers' },
            { key: 'emailDigest', label: 'Daily email digest', desc: 'Summary of platform activity' },
          ].map((row) => (
            <div key={row.key} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{row.label}</p>
                <p className="text-xs text-slate-500">{row.desc}</p>
              </div>
              <Toggle checked={prefs[row.key]} onChange={update(row.key)} />
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-600" />
          </div>
          <h3 className="font-semibold text-slate-900 dark:text-white">System</h3>
        </div>
        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Maintenance mode</p>
            <p className="text-xs text-slate-500">Temporarily disable patient bookings</p>
          </div>
          <Toggle checked={prefs.maintenanceMode} onChange={update('maintenanceMode')} />
        </div>
      </Card>
    </div>
  )
}
