import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Heart, ArrowRight, Phone } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/common/Toast'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import Button from '../../components/common/Button'

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    role: 'PATIENT',
    password: '',
    password2: '',
  })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.password2) {
      toast.error('Passwords do not match')
      return
    }
    setLoading(true)
    try {
      const user = await register(form)
      toast.success('Account created successfully')
      if (user.role === 'DOCTOR') navigate('/doctor/dashboard')
      else navigate('/patient/dashboard')
    } catch (err) {
      const data = err.response?.data
      const msg = data?.detail || (typeof data === 'object' ? Object.values(data).flat().join(' ') : 'Registration failed')
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-slate-50 to-sky-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="flex items-center justify-center gap-2 mb-8">
          <Heart className="w-8 h-8 text-primary-600" />
          <span className="text-2xl font-bold text-slate-900 dark:text-white">CareBridge</span>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Join CareBridge in a few simple steps</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input label="Username" icon={User} placeholder="johndoe" name="username" value={form.username} onChange={handleChange} required />
            <div className="grid grid-cols-2 gap-3">
              <Input label="First name" icon={User} placeholder="Jane" name="first_name" value={form.first_name} onChange={handleChange} required />
              <Input label="Last name" placeholder="Doe" name="last_name" value={form.last_name} onChange={handleChange} required />
            </div>
            <Input label="Email" type="email" icon={Mail} placeholder="you@example.com" name="email" value={form.email} onChange={handleChange} required />
            <Input label="Phone" type="tel" icon={Phone} placeholder="+1 555 000 0000" name="phone" value={form.phone} onChange={handleChange} />
            <Select
              label="I am a"
              icon={User}
              name="role"
              value={form.role}
              onChange={handleChange}
              options={[
                { value: 'PATIENT', label: 'Patient' },
                { value: 'DOCTOR', label: 'Doctor' },
              ]}
            />
            <Input label="Password" type="password" icon={Lock} placeholder="••••••••" name="password" value={form.password} onChange={handleChange} required />
            <Input label="Confirm password" type="password" icon={Lock} placeholder="••••••••" name="password2" value={form.password2} onChange={handleChange} required />
            <Button type="submit" loading={loading} iconRight={ArrowRight} className="w-full">
              Create account
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
