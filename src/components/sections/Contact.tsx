import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import { reveal } from '@/lib/motion'
import { profile } from '@/data/profile'
import { sendContactMessage, deliveryEnabled, type ContactPayload } from '@/lib/contact'
import { Monogram } from '@/components/ui/Logo'
import './contact.css'

const emailReady = !profile.email.endsWith('@example.com')
const social = profile.socials.filter((link) => link.kind !== 'email' && !link.href.includes('your-username'))
const keys = ['name', 'email', 'subject', 'message'] as const
const labels = { name: 'Your name', email: 'Email address', subject: 'Subject', message: 'Message' }
const mode = deliveryEnabled ? 'Send message' : emailReady ? 'Open email app' : 'Copy draft'

function Postmark() {
  return (
    <svg
      viewBox="0 0 244 154"
      width="204"
      className="postmark"
      ref={reveal}
      aria-hidden
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <path d="M28 78a55 55 0 1 1 110 0a55 55 0 1 1 -110 0" id="postal-circle" />
      </defs>
      <circle cx="83" cy="78" r="71" strokeWidth="2" />
      <circle cx="83" cy="78" r="66" />
      <circle cx="83" cy="78" r="46" />
      <text fontSize="13" fill="currentColor" letterSpacing="2.6" stroke="none" fontWeight="600">
        <textPath href="#postal-circle" startOffset="25%" textAnchor="middle">
          INDONESIA
        </textPath>
        <textPath href="#postal-circle" startOffset="75%" textAnchor="middle">
          CLARISA
        </textPath>
      </text>
      <g transform="translate(51 46)">
        <svg width="64" height="64">
          <Monogram />
        </svg>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d="M123 68Q141 46 178 68T242 65" transform={`translate(0 ${i * 10})`} strokeWidth="2" />
      ))}
    </svg>
  )
}

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'copied' | 'error'>('idle')
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as ContactPayload
    const body = data.message.trim() + '\n\n' + data.name.trim() + '\n' + data.email.trim()
    if (!deliveryEnabled) {
      if (emailReady) {
        window.location.href =
          'mailto:' +
          profile.email +
          '?subject=' +
          encodeURIComponent(data.subject) +
          '&body=' +
          encodeURIComponent(body)
      } else {
        const text = data.subject + '\n\n' + body
        try {
          await navigator.clipboard.writeText(text)
          setStatus('copied')
        } catch {
          setDraft(text)
          setStatus('error')
        }
      }
      return
    }
    setStatus('sending')
    try {
      await sendContactMessage(data)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  return (
    <section id="contact">
      <div className="wrap letter">
        <div>
          <Postmark />
          <h2>
            Send a <em>note.</em>
          </h2>
          <p>
            {profile.available
              ? 'I’m open to project work and collaborations.'
              : 'I’m currently booked, but you can still say hello.'}
          </p>
          {emailReady && (
            <div className="address">
              <a href={'mailto:' + profile.email}>{profile.email}</a>
              <button
                title={copied ? 'Copied' : 'Copy email address'}
                aria-label={copied ? 'Copied' : 'Copy email address'}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(profile.email)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2500)
                  } catch {
                    window.location.href = 'mailto:' + profile.email
                  }
                }}
              >
                {copied ? <Check size={20} /> : <Copy size={18} />}
              </button>
            </div>
          )}
          {social.length > 0 && (
            <div className="elsewhere">
              {social.map((s) => (
                <a className="text-link" href={s.href} key={s.kind}>
                  {s.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          )}
        </div>
        <form ref={reveal} aria-label="Contact form" onSubmit={submit} onInput={() => setStatus('idle')}>
          {keys.map((k) => (
            <label key={k}>
              {labels[k]}
              {k === 'message' ? (
                <textarea name={k} rows={3} required minLength={20} placeholder="What are you working on?" />
              ) : (
                <input
                  type={k === 'email' ? 'email' : 'text'}
                  name={k}
                  required
                  minLength={k === 'subject' ? 3 : 2}
                  autoComplete={k === 'subject' ? 'off' : k}
                  pattern={k === 'email' ? undefined : '.*\\S.*'}
                />
              )}
            </label>
          ))}
          <button className="action" disabled={status === 'sending'} type="submit">
            {status === 'sending' ? 'Sending…' : mode}
            {status === 'copied' || status === 'sent' ? (
              <Check size={18} />
            ) : deliveryEnabled || emailReady ? (
              <ArrowUpRight size={19} />
            ) : (
              <Copy size={17} />
            )}
          </button>
          <p role="status">
            {status === 'error'
              ? deliveryEnabled
                ? 'Unable to send. Your message is still here.'
                : 'Select and copy your draft below.'
              : status === 'copied'
                ? 'Draft copied. No message has been sent.'
                : status === 'sent'
                  ? 'Thanks for your message.'
                  : !deliveryEnabled && !emailReady
                    ? 'Delivery isn’t connected yet. You can copy your message here.'
                    : 'All fields required.'}
          </p>
          {status === 'error' && !deliveryEnabled && (
            <textarea aria-label="Your draft" onFocus={(e) => e.currentTarget.select()} value={draft} readOnly />
          )}
        </form>
      </div>
    </section>
  )
}
