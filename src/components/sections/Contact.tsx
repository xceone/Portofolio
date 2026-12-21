import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, CircleAlert, CircleCheck, Copy, Send } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { profile } from '@/data/profile'
import { ContactNotConfiguredError, sendContactMessage, type ContactPayload } from '@/lib/contact'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import Reveal, { easeOut } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionHeading'
import SocialLinks from '@/components/ui/SocialIcon'
import GlowRule from '@/components/ui/GlowRule'

type Key = keyof ContactPayload
type Errors = Partial<Record<Key, string>>
const empty: ContactPayload = { name: '', email: '', subject: '', message: '' }
const order: Key[] = ['name', 'email', 'subject', 'message']

function validateField(key: Key, value: string): string | undefined {
  const v = value.trim()
  switch (key) {
    case 'name':
      return v.length < 2 ? 'Please enter your name.' : undefined
    case 'email':
      if (!v) return 'Please enter your email address.'
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? undefined : 'That email address looks incomplete.'
    case 'subject':
      return v.length < 3 ? 'Add a short subject.' : undefined
    case 'message':
      return v.length < 20 ? `A few more words, please (${Math.max(0, 20 - v.length)} to go).` : undefined
  }
}

function FloatingPrism() {
  const faces = [
    'rotateY(0deg) translateZ(36px)',
    'rotateY(90deg) translateZ(36px)',
    'rotateY(180deg) translateZ(36px)',
    'rotateY(-90deg) translateZ(36px)',
    'rotateX(90deg) translateZ(36px)',
    'rotateX(-90deg) translateZ(36px)',
  ]
  return (
    <span aria-hidden className="block [perspective:600px]" style={{ animation: 'float-y 7s ease-in-out infinite' }}>
      <span className="relative block size-[72px] [transform-style:preserve-3d]" style={{ animation: 'spin-3d 20s linear infinite' }}>
        {faces.map((t) => (
          <span
            key={t}
            className="absolute inset-0 rounded-[14px] border border-accent-soft/60 bg-gradient-to-br from-accent/30 to-accent-2/10"
            style={{ transform: t }}
          />
        ))}
        <span className="absolute inset-[26px] rounded-full bg-accent-2 blur-[6px]" />
      </span>
    </span>
  )
}

export default function Contact() {
  const [values, setValues] = useState<ContactPayload>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [notConfigured, setNotConfigured] = useState(false)
  const [copied, setCopied] = useState(false)
  const [sentName, setSentName] = useState('')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const key = e.target.name as Key
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (touched[key]) setErrors((er) => ({ ...er, [key]: validateField(key, e.target.value) }))
    if (status === 'error') setStatus('idle')
  }

  const onBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const key = e.target.name as Key
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors((er) => ({ ...er, [key]: validateField(key, e.target.value) }))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next: Errors = {}
    for (const k of order) next[k] = validateField(k, values[k])
    setErrors(next)
    setTouched({ name: true, email: true, subject: true, message: true })
    const firstInvalid = order.find((k) => next[k])
    if (firstInvalid) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    setStatus('loading')
    try {
      await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      })
      setSentName(values.name.trim().split(' ')[0])
      setValues(empty)
      setTouched({})
      setStatus('success')
    } catch (err) {
      setNotConfigured(err instanceof ContactNotConfiguredError)
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = profile.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden py-28 md:py-44">
      <GlowRule align="right" />
      {/* Animated gradient field */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-[20%] left-[5%] h-[620px] w-[620px] rounded-full bg-accent/20 blur-[150px]"
          style={{ animation: 'blob-a 18s ease-in-out infinite' }}
        />
        <div
          className="absolute right-[0%] -bottom-[25%] h-[560px] w-[560px] rounded-full bg-accent-2/12 blur-[150px]"
          style={{ animation: 'blob-b 22s ease-in-out infinite' }}
        />
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_30%_40%,black,transparent)]" />
      </div>

      <div className="container-page">
        <Reveal y={12}>
          <SectionLabel>04 / Contact</SectionLabel>
        </Reveal>

        {/* Oversized headline across the full measure; second line steps in */}
        <h2 className="relative mt-8 text-[clamp(2.75rem,7.4vw,7.75rem)] leading-[0.9] tracking-[-0.06em] md:mt-10">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: easeOut }}
          >
            Let's build something
          </motion.span>
          <motion.span
            className="block lg:pl-[16.66%]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: easeOut }}
          >
            <span className="relative inline-block">
              amazing
              <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-[0.06em] left-0 h-[0.14em] w-full">
                <motion.path
                  d="M3 14 C 60 4, 140 4, 200 10 S 280 16, 297 6"
                  fill="none"
                  stroke="url(#underline-grad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.5, ease: easeOut }}
                />
                <defs>
                  <linearGradient id="underline-grad" x1="0" x2="1">
                    <stop stopColor="var(--accent)" />
                    <stop offset="1" stopColor="var(--accent-2)" />
                  </linearGradient>
                </defs>
              </svg>
            </span>{' '}
            <span className="text-fg-3">together.</span>
          </motion.span>
          <span className="absolute top-[0.1em] right-0 hidden md:block lg:right-[4%]">
            <FloatingPrism />
          </span>
        </h2>
      </div>

      <div className="container-page mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-4">
          <Reveal delay={0.1}>
            <div className="flex gap-5">
              <span className="mt-[0.8em] h-px w-10 shrink-0 bg-line-strong" aria-hidden />
              <p className="max-w-[380px] text-base leading-relaxed text-fg-2 md:text-lg">
                Have an idea, a project, or just want to say hello? I'd love to hear from you.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 rounded-3xl border border-line bg-card/60 p-5 backdrop-blur-md">
              <p className="label-mono text-[10px]">Email</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a href={`mailto:${profile.email}`} className="truncate font-display text-lg tracking-[-0.02em] text-fg transition-colors hover:text-accent-soft">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-[13px] text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
                  aria-live="polite"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'y' : 'n'}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-2"
                    >
                      {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <dt className="label-mono text-[10px]">Based in</dt>
                <dd className="mt-1.5 text-sm text-fg">{profile.location.country}</dd>
              </div>
              <div>
                <dt className="label-mono text-[10px]">Time zone</dt>
                <dd className="mt-1.5 text-sm text-fg">{profile.location.timezoneLabel}</dd>
              </div>
            </dl>
            <SocialLinks className="mt-8" />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <div className="relative rounded-3xl border border-line bg-card/70 p-6 shadow-float backdrop-blur-xl md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: easeOut }}
                  className="flex min-h-[460px] flex-col items-start justify-center"
                  role="status"
                >
                  <span className="grid size-14 place-items-center rounded-2xl border border-success/30 bg-success/10 text-success">
                    <CircleCheck className="size-6" />
                  </span>
                  <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em]">Message delivered.</h3>
                  <p className="mt-3 max-w-[380px] text-fg-2">
                    Thanks{sentName ? `, ${sentName}` : ''} — your message arrived. I'll reply to the email address you provided.
                  </p>
                  <Button variant="secondary" className="mt-8" onClick={() => setStatus('idle')}>
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5"
                  aria-label="Contact form"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-display text-xl font-medium tracking-[-0.02em]">Send a message</p>
                    <span className="label-mono text-[10px]">All fields required</span>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={onChange} onBlur={onBlur} error={errors.name} disabled={status === 'loading'} />
                    <Field label="Email Address" name="email" type="email" autoComplete="email" placeholder="you@domain.com" value={values.email} onChange={onChange} onBlur={onBlur} error={errors.email} disabled={status === 'loading'} />
                  </div>
                  <Field label="Subject" name="subject" placeholder="What's this about?" value={values.subject} onChange={onChange} onBlur={onBlur} error={errors.subject} disabled={status === 'loading'} />
                  <Field
                    multiline
                    label="Message"
                    name="message"
                    rows={5}
                    placeholder="Tell me a little about your idea, project or question…"
                    value={values.message}
                    onChange={onChange}
                    onBlur={onBlur}
                    error={errors.message}
                    hint={`${values.message.trim().length} characters · minimum 20`}
                    disabled={status === 'loading'}
                  />

                  <AnimatePresence initial={false}>
                    {status === 'error' && (
                      <motion.div
                        key="error"
                        role="alert"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex gap-3 rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm">
                          <CircleAlert className="mt-0.5 size-4 shrink-0 text-danger" />
                          <div>
                            <p className="font-medium text-fg">Message not sent</p>
                            <p className="mt-1 text-fg-2">{errorMsg}</p>
                            {notConfigured && (
                              <a
                                href={`mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.message)}`}
                                className="mt-2 inline-flex items-center gap-1 text-fg underline-offset-4 hover:underline"
                              >
                                Open in your email app instead <ArrowUpRight className="size-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    type="submit"
                    size="lg"
                    variant="accent"
                    loading={status === 'loading'}
                    icon={<Send className="size-4" />}
                    className="mt-1 w-full"
                  >
                    {status === 'loading' ? 'Sending…' : 'Send Message'}
                  </Button>
                  <p className="text-center text-[12px] text-fg-3">Your details are only used to reply to you.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
