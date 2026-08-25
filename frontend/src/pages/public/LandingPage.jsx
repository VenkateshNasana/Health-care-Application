import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Heart,
  Stethoscope,
  Calendar,
  Pill,
  FileText,
  ShieldCheck,
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Users,
  User,
} from 'lucide-react'
import Button from '../../components/common/Button'

const features = [
  { icon: Calendar, title: 'Easy Appointments', desc: 'Book and manage visits with your care team in just a few taps.' },
  { icon: Stethoscope, title: 'Find the Right Doctor', desc: 'Search specialists by name, condition, or availability.' },
  { icon: Pill, title: 'Prescriptions', desc: 'Access your prescriptions and medication guidance anytime.' },
  { icon: FileText, title: 'Health Records', desc: 'All your reports and documents in one secure place.' },
  { icon: Activity, title: 'Care Timeline', desc: 'A clear view of your health journey from start to finish.' },
  { icon: ShieldCheck, title: 'Private & Secure', desc: 'Your data is encrypted and protected at every step.' },
]

const steps = [
  { icon: User, title: 'Create your account', desc: 'Sign up in under a minute as a patient or provider.' },
  { icon: Calendar, title: 'Book a consultation', desc: 'Choose a doctor, pick a time that works for you.' },
  { icon: Heart, title: 'Get cared for', desc: 'Receive treatment, follow-ups, and stay on track.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary-600" />
            <span className="text-xl font-bold text-slate-900 dark:text-white">CareBridge</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link to="/register">
              <Button iconRight={ArrowRight}>Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-slate-50 to-sky-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
              <CheckCircle2 className="w-4 h-4" /> Healthcare that feels simple
            </span>
            <h1 className="mt-5 text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
              Your health, <span className="text-primary-600">beautifully</span> connected.
            </h1>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
              CareBridge brings patients and doctors together with clear scheduling, records, and follow-ups —
              so you can spend less time managing care and more time living well.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register">
                <Button size="lg" iconRight={ArrowRight}>Start your journey</Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="secondary">I already have an account</Button>
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-8 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2"><Users className="w-5 h-5 text-primary-600" /> 10k+ patients</div>
              <div className="flex items-center gap-2"><Stethoscope className="w-5 h-5 text-primary-600" /> 500+ doctors</div>
              <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-primary-600" /> 24/7 access</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Everything you need to care</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Designed around people, not paperwork.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">How it works</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Three steps to better care.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary-600 text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                {i + 1}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-10 lg:p-14 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to feel the difference?</h2>
          <p className="mt-2 text-primary-50 max-w-xl mx-auto">Join thousands who trust CareBridge for clearer, calmer healthcare.</p>
          <Link to="/register" className="inline-block mt-6">
            <Button size="lg" variant="secondary" iconRight={ArrowRight}>Get started free</Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} CareBridge. Healthcare that feels simple.
        </div>
      </footer>
    </div>
  )
}
