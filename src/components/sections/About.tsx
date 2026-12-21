import { ArrowUpRight, Box, Brain, Cpu, Gamepad2, GraduationCap, Layers, MapPin, Palette, Sparkles } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { SiBlender, SiGithub, SiRobloxstudio } from 'react-icons/si'
import { profile } from '@/data/profile'
import { techById } from '@/data/tech'
import { trackSpotlight, useNow } from '@/lib/hooks'
import { scrollToSection } from '@/lib/scroll'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import Tooltip from '@/components/ui/Tooltip'
import { Monogram } from '@/components/ui/Logo'
import GithubGraph from '@/components/about/GithubGraph'
import IndonesiaMap from '@/components/about/IndonesiaMap'

export function BentoCard({
  children,
  className,
  delay = 0,
  spot,
}: {
  children: ReactNode
  className?: string
  delay?: number
  spot?: string
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div
        onPointerMove={trackSpotlight}
        style={spot ? ({ '--spot': spot } as CSSProperties) : undefined}
        className="spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 shadow-card transition-[border-color] duration-300 hover:border-line-strong md:p-8"
      >
        {/* lit top edge */}
        <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-fg/20 to-transparent" />
        {children}
      </div>
    </Reveal>
  )
}

function CardLabel({ icon, children, aside }: { icon?: ReactNode; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="relative flex items-center justify-between gap-3">
      <span className="label-mono flex items-center gap-2">
        {icon}
        {children}
      </span>
      {aside}
    </div>
  )
}

function LocalTime() {
  const now = useNow(1000)
  const tz = profile.location.timezone
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(now)
  const hh = parts.find((p) => p.type === 'hour')?.value ?? '--'
  const mm = parts.find((p) => p.type === 'minute')?.value ?? '--'
  const there = new Date(now.toLocaleString('en-US', { timeZone: tz }))
  const here = new Date(now.toLocaleString('en-US'))
  const diff = Math.round((there.getTime() - here.getTime()) / 3_600_000)
  const rel = diff === 0 ? 'Same time as you' : `${Math.abs(diff)}h ${diff > 0 ? 'ahead of' : 'behind'} you`
  const hour = Number(hh)
  const mood = hour >= 6 && hour < 18 ? 'Daytime in Indonesia' : hour < 23 ? 'Evening in Indonesia' : 'Late night in Indonesia'

  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-none font-medium tracking-[-0.06em] text-fg tabular-nums" aria-label={`Local time ${hh}:${mm}`}>
          {hh}
          <span style={{ animation: 'blink 1s steps(1) infinite' }}>:</span>
          {mm}
        </p>
        <p className="mt-2 text-sm text-fg-2">{mood}</p>
      </div>
      <div className="text-right">
        <p className="label-mono text-fg-2">{profile.location.timezoneLabel}</p>
        <p className="label-mono mt-1 text-[10px]">{rel}</p>
      </div>
    </div>
  )
}

const exploring = [
  { label: 'Full-Stack Development', icon: Layers, tag: 'web' },
  { label: '3D Modeling', icon: Box, tag: 'blender' },
  { label: 'Game Development', icon: Gamepad2, tag: 'roblox' },
  { label: 'Internet of Things', icon: Cpu, tag: 'esp32' },
  { label: 'Artificial Intelligence', icon: Brain, tag: 'python' },
]

const stackRows = [
  { label: 'Build', ids: ['ts', 'react', 'next', 'tailwind'] },
  { label: 'Serve', ids: ['node', 'laravel', 'postgres', 'firebase'] },
  { label: 'Create', ids: ['figma', 'blender', 'roblox', 'python'] },
]

const interests = [
  { label: 'Blender', icon: <SiBlender className="size-5" />, color: '#E87D0D' },
  { label: 'Roblox Studio', icon: <SiRobloxstudio className="size-5" />, color: '#00A2FF' },
  { label: 'Creative Coding', icon: <Sparkles className="size-5" strokeWidth={1.6} />, color: 'var(--accent-2)' },
  { label: 'UI/UX Design', icon: <Palette className="size-5" strokeWidth={1.6} />, color: 'var(--accent-soft)' },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-44">
      <div className="container-page">
        <SectionHeading
          label="01 / About me"
          title="A little more about me."
          description="Part engineer, part artist. I like understanding how things work — and then making them feel good to use."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 md:mt-24 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
          {/* 1 — Intro */}
          <BentoCard className="md:col-span-6 lg:col-span-7 lg:row-span-2">
            <div className="relative grid h-full gap-8 sm:grid-cols-[minmax(0,220px)_1fr] lg:grid-cols-[minmax(0,240px)_1fr]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-bg-2">
                {profile.portrait ? (
                  <img src={profile.portrait} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover" loading="lazy" />
                ) : (
                  <>
                    <div className="dot-grid absolute inset-0 opacity-70" aria-hidden />
                    <div className="absolute -top-10 -left-10 h-48 w-48 rounded-full bg-accent/40 blur-3xl" aria-hidden />
                    <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/25 blur-3xl" aria-hidden />
                    <div className="absolute inset-0 grid place-items-center">
                      <Monogram className="size-24 text-fg/80" />
                    </div>
                    <span className="label-mono absolute bottom-3 left-3 text-[10px]">Portrait · 4:5 · replace</span>
                  </>
                )}
              </div>

              <div className="flex flex-col">
                <CardLabel>Hello, world</CardLabel>
                <p className="mt-5 font-display text-[clamp(1.75rem,2.5vw,2.375rem)] leading-[1.05] font-medium tracking-[-0.035em] text-fg">
                  I'm {profile.name} — a curious builder based in {profile.location.country}.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-fg-2">{profile.bio}</p>

                <div className="mt-auto grid gap-5 pt-8">
                  <div className="flex gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-bg-2 text-accent-soft">
                      <GraduationCap className="size-[18px]" strokeWidth={1.6} />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-fg">{profile.education.degree}</p>
                      <p className="text-[13px] text-fg-2">
                        {profile.education.school} · <span className="font-mono text-xs">{profile.education.period}</span>
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="label-mono mb-3 text-[10px]">When I'm not coding</p>
                    <ul className="flex flex-wrap gap-2">
                      {profile.interests.map((i) => (
                        <li key={i} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-fg-2">
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* 2 — Location */}
          <BentoCard className="md:col-span-6 lg:col-span-5" delay={0.08} spot="var(--accent-2)">
            <CardLabel icon={<MapPin className="size-3.5" />} aside={<span className="label-mono text-fg-2">{profile.location.country}</span>}>
              Location
            </CardLabel>
            <div className="relative my-6">
              <IndonesiaMap />
            </div>
            <div className="relative mt-auto">
              <LocalTime />
            </div>
          </BentoCard>

          {/* 4 — Currently exploring */}
          <BentoCard className="md:col-span-6 lg:col-span-5" delay={0.12}>
            <CardLabel
              aside={
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
              }
            >
              Currently exploring
            </CardLabel>
            <ul className="relative mt-5 -mb-2">
              {exploring.map(({ label, icon: Icon, tag }, i) => (
                <li key={label} className="group/row flex items-center gap-4 border-b border-line py-3 last:border-0">
                  <span className="font-mono text-[11px] text-fg-3">0{i + 1}</span>
                  <Icon className="size-4 text-fg-2 transition-colors duration-200 group-hover/row:text-accent-soft" strokeWidth={1.6} />
                  <span className="text-[15px] text-fg transition-transform duration-300 group-hover/row:translate-x-1">{label}</span>
                  <span className="ml-auto font-mono text-[11px] text-fg-3 opacity-0 transition-opacity duration-200 group-hover/row:opacity-100">
                    #{tag}
                  </span>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* 3 — Tech stack */}
          <BentoCard className="md:col-span-6 lg:col-span-5" delay={0.05}>
            <CardLabel
              aside={
                <button
                  type="button"
                  onClick={() => scrollToSection('skills')}
                  className="inline-flex items-center gap-1 text-[13px] text-fg-2 transition-colors hover:text-fg"
                >
                  Full toolkit <ArrowUpRight className="size-3.5" />
                </button>
              }
            >
              Tech stack
            </CardLabel>
            <div className="relative mt-6 grid gap-4">
              {stackRows.map((row) => (
                <div key={row.label} className="flex items-center gap-4">
                  <span className="w-14 shrink-0 font-mono text-[11px] text-fg-3 uppercase">{row.label}</span>
                  <ul className="flex flex-wrap gap-2">
                    {row.ids.map((id) => {
                      const t = techById[id]
                      const Icon = t.icon
                      return (
                        <li key={id}>
                          <Tooltip
                            content={
                              <>
                                <span className="block font-medium text-fg">{t.name}</span>
                                {t.description}
                              </>
                            }
                          >
                            <span
                              className="grid size-11 place-items-center rounded-xl border border-line bg-bg-2 text-fg-2 transition-[transform,color,border-color] duration-200 hover:-translate-y-1 hover:border-line-strong hover:text-[var(--brand)]"
                              style={{ '--brand': t.color ?? 'var(--fg)' } as CSSProperties}
                            >
                              <Icon className="size-5" aria-hidden />
                              <span className="sr-only">{t.name}</span>
                            </span>
                          </Tooltip>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* 5 — Interests */}
          <BentoCard className="md:col-span-3 lg:col-span-3" delay={0.1}>
            <CardLabel>Interests</CardLabel>
            <ul className="relative mt-5 grid grid-cols-2 gap-2">
              {interests.map((it) => (
                <li
                  key={it.label}
                  className="group/int flex aspect-square flex-col justify-between rounded-2xl border border-line bg-bg-2 p-3 transition-colors duration-200 hover:border-line-strong"
                  style={{ '--int': it.color } as CSSProperties}
                >
                  <span className="text-fg-2 transition-[color,transform] duration-300 group-hover/int:-rotate-12 group-hover/int:text-[var(--int)]">
                    {it.icon}
                  </span>
                  <span className="text-[12px] leading-tight text-fg">{it.label}</span>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* 6 — GitHub */}
          <BentoCard className="md:col-span-3 lg:col-span-4" delay={0.15}>
            <CardLabel
              icon={<SiGithub className="size-3.5" />}
              aside={
                <span className="rounded-full border border-dashed border-line-strong px-2 py-0.5 font-mono text-[10px] text-fg-3 uppercase">
                  Sample data
                </span>
              }
            >
              Activity
            </CardLabel>
            <div className="relative mt-6">
              <GithubGraph />
            </div>
            <p className="relative mt-4 text-[13px] leading-relaxed text-fg-3">
              Placeholder graph — connect the GitHub API to show real contributions.
            </p>
            <a
              href={`https://github.com/${profile.githubUsername}`}
              target="_blank"
              rel="noreferrer noopener"
              className="relative mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-fg transition-colors hover:text-accent-soft"
            >
              github.com/{profile.githubUsername}
              <ArrowUpRight className="size-4" />
            </a>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
