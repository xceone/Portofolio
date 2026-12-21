import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { projects } from '@/data/projects'
import { techById } from '@/data/tech'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import Modal from '@/components/ui/Modal'
import Tag, { StatusPill } from '@/components/ui/Tag'
import Tooltip from '@/components/ui/Tooltip'
import Logo, { Monogram } from '@/components/ui/Logo'
import { SectionLabel } from '@/components/ui/SectionHeading'
import { ThemeToggle } from '@/components/layout/Navbar'
import ProjectCard from '@/components/projects/ProjectCard'
import { BentoCard } from '@/components/sections/About'

const colors = [
  { name: 'bg', label: 'Background', dark: '#08090D' },
  { name: 'bg-2', label: 'Background 2', dark: '#101116' },
  { name: 'card', label: 'Card', dark: '#15161D' },
  { name: 'accent', label: 'Primary accent', dark: '#8B5CF6' },
  { name: 'accent-2', label: 'Secondary accent', dark: '#22D3EE' },
  { name: 'fg', label: 'Text primary', dark: '#F8FAFC' },
  { name: 'fg-2', label: 'Text secondary', dark: '#94A3B8' },
  { name: 'line', label: 'Border', dark: 'rgba(255,255,255,.08)' },
  { name: 'success', label: 'Success', dark: '#34D399' },
  { name: 'danger', label: 'Error', dark: '#F87171' },
]

const type = [
  { name: 'Display', cls: 'font-display text-[64px] leading-[0.95] font-semibold tracking-[-0.045em]', spec: 'Space Grotesk 600 · clamp → 96px' },
  { name: 'Heading 2', cls: 'font-display text-[44px] leading-none font-semibold tracking-[-0.035em]', spec: 'Space Grotesk 600 · clamp → 76px' },
  { name: 'Heading 3', cls: 'font-display text-[28px] font-medium tracking-[-0.025em]', spec: 'Space Grotesk 500 · 28px' },
  { name: 'Body large', cls: 'text-lg text-fg-2', spec: 'Inter 400 · 18px / 1.625' },
  { name: 'Body', cls: 'text-[15px] text-fg-2', spec: 'Inter 400 · 15px / 1.625' },
  { name: 'Label', cls: 'label-mono', spec: 'JetBrains Mono 400 · 12px · +8% · uppercase' },
]

function Block({ title, n, children }: { title: string; n: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-14 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <p className="font-mono text-xs text-accent-soft">{n}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{title}</h2>
      </div>
      <div className="lg:col-span-9">{children}</div>
    </section>
  )
}

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <span className="label-mono text-[10px]">{label}</span>
      {children}
    </div>
  )
}

export default function DesignSystem() {
  const [open, setOpen] = useState(false)
  const react = techById.react

  return (
    <div className="container-page pt-36 pb-24">
      <SectionLabel>System</SectionLabel>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <h1 className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em]">Design system.</h1>
        <div className="flex items-center gap-3">
          <span className="label-mono">Theme</span>
          <ThemeToggle />
        </div>
      </div>
      <p className="mt-6 max-w-[560px] text-lg text-fg-2">
        Tokens and components behind the portfolio. Everything is driven by CSS variables in <code className="font-mono text-sm text-fg">src/index.css</code>, so dark and light themes share one component set.
      </p>

      <div className="mt-16">
        <Block n="01" title="Color">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {colors.map((c) => (
              <li key={c.name} className="overflow-hidden rounded-2xl border border-line bg-card">
                <div className="h-20 border-b border-line" style={{ background: `var(--${c.name})` }} />
                <div className="p-3">
                  <p className="text-sm text-fg">{c.label}</p>
                  <p className="font-mono text-[11px] text-fg-3">--{c.name}</p>
                  <p className="font-mono text-[11px] text-fg-3">{c.dark}</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>

        <Block n="02" title="Typography">
          <ul className="divide-y divide-line">
            {type.map((t) => (
              <li key={t.name} className="flex flex-col gap-2 py-5 md:flex-row md:items-baseline md:justify-between">
                <span className={t.cls}>{t.name}</span>
                <span className="font-mono text-[11px] text-fg-3">{t.spec}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block n="03" title="Spacing, radius & depth">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="label-mono mb-4 text-[10px]">8px scale</p>
              <ul className="space-y-2">
                {[8, 16, 24, 32, 48, 64, 96, 128].map((s) => (
                  <li key={s} className="flex items-center gap-3">
                    <span className="w-10 font-mono text-[11px] text-fg-3">{s}</span>
                    <span className="h-2 rounded-full bg-gradient-to-r from-accent to-accent-2" style={{ width: s }} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-mono mb-4 text-[10px]">Radius</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['12', 'rounded-xl'],
                  ['16', 'rounded-2xl'],
                  ['20', 'rounded-card'],
                  ['24', 'rounded-3xl'],
                ].map(([v, cls]) => (
                  <div key={v} className={`grid h-16 place-items-center border border-line-strong bg-card font-mono text-[11px] text-fg-3 ${cls}`}>
                    {v}px
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="label-mono mb-4 text-[10px]">Shadow</p>
              <div className="grid gap-3">
                {['shadow-card', 'shadow-float', 'shadow-glow'].map((s) => (
                  <div key={s} className={`grid h-14 place-items-center rounded-2xl border border-line bg-card font-mono text-[11px] text-fg-3 ${s}`}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Block>

        <Block n="04" title="Buttons">
          <div className="grid gap-8">
            {(['primary', 'accent', 'secondary', 'ghost'] as const).map((v) => (
              <div key={v} className="flex flex-wrap items-end gap-6">
                <span className="w-20 font-mono text-[11px] text-fg-3">{v}</span>
                <State label="Default · hover">
                  <Button variant={v} icon={<ArrowUpRight className="size-4" />}>
                    Let's Talk
                  </Button>
                </State>
                <State label="Small">
                  <Button variant={v} size="sm">
                    View Details
                  </Button>
                </State>
                <State label="Loading">
                  <Button variant={v} loading>
                    Sending…
                  </Button>
                </State>
                <State label="Disabled">
                  <Button variant={v} disabled>
                    Disabled
                  </Button>
                </State>
                <State label="Icon">
                  <Button variant={v} size="icon" aria-label="Add">
                    <Plus className="size-4" />
                  </Button>
                </State>
              </div>
            ))}
            <p className="text-[13px] text-fg-3">Press any button to see the active state. Tab through to see focus rings. Add `magnetic` for the pointer-pull effect.</p>
          </div>
        </Block>

        <Block n="05" title="Inputs">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Default" placeholder="Type something…" />
            <Field label="With hint" placeholder="you@domain.com" hint="Helper text sits below the field." />
            <Field label="Error" defaultValue="clarisa@" error="That email address looks incomplete." />
            <Field label="Disabled" placeholder="Not editable" disabled />
            <Field multiline label="Textarea" placeholder="Longer messages…" className="md:col-span-2" rows={3} />
          </div>
        </Block>

        <Block n="06" title="Badges, tags & navigation">
          <div className="flex flex-wrap items-center gap-4">
            <Tag>TypeScript</Tag>
            <Tag>Blender</Tag>
            <StatusPill status="tbc" />
            <StatusPill status="in-progress" />
            <StatusPill status="completed" />
            <StatusPill status="concept" />
            <Tooltip content={<><span className="block font-medium text-fg">{react.name}</span>{react.description}</>}>
              <span className="grid size-11 place-items-center rounded-xl border border-line bg-bg-2 text-fg-2 hover:text-[#61DAFB]">
                <react.icon className="size-5" />
              </span>
            </Tooltip>
            <Logo />
            <Monogram className="size-10" />
          </div>
        </Block>

        <Block n="07" title="Cards & modal">
          <div className="grid gap-5 md:grid-cols-2">
            <ProjectCard project={projects[2]} index={2} />
            <div className="grid gap-5">
              <BentoCard>
                <p className="label-mono relative">Bento card</p>
                <p className="relative mt-4 font-display text-2xl tracking-[-0.02em]">Hover me — pointer-follow light, border lift.</p>
              </BentoCard>
              <BentoCard spot="var(--accent-2)">
                <p className="label-mono relative">Modal</p>
                <p className="relative mt-4 text-fg-2">Focus-trapped, Escape to close, restores focus on exit.</p>
                <Button className="relative mt-6 self-start" variant="secondary" size="sm" onClick={() => setOpen(true)} icon={<ArrowRight className="size-3.5" />}>
                  Open modal
                </Button>
              </BentoCard>
            </div>
          </div>
        </Block>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Example modal">
        <div className="p-6">
          <p className="text-fg-2">Modals render in a portal above the page with a blurred backdrop. Use them for previews such as certificates and project galleries.</p>
          <div className="mt-6 flex gap-2">
            <Button onClick={() => setOpen(false)}>Got it</Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
