import { ArrowLeft } from 'lucide-react'
import Button from '@/components/ui/Button'
import StaticCrystal from '@/components/hero/StaticCrystal'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center pt-32 pb-24">
      <div className="container-page grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="label-mono">Error 404</p>
          <h1 className="mt-5 text-[clamp(3rem,8vw,6rem)] leading-[0.95] font-semibold tracking-[-0.045em]">Lost in the render queue.</h1>
          <p className="mt-6 max-w-[420px] text-lg text-fg-2">This page doesn't exist — or hasn't been built yet.</p>
          <Button to="/" className="mt-10" iconLeft={<ArrowLeft className="size-4" />}>
            Back home
          </Button>
        </div>
        <div className="mx-auto h-[360px] w-full max-w-[320px]">
          <StaticCrystal />
        </div>
      </div>
    </section>
  )
}
