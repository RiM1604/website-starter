import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, Blend } from 'lucide-react'
import { motion, MotionConfig } from 'motion/react'
import { nextIndex, palettes } from './palettes'
import './style.css'

function App() {
  const [index, setIndex] = useState(0)
  const { name, colors } = palettes[index]
  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto max-w-6xl px-6 py-10 md:px-14">
        <header className="flex items-center gap-2 border-b border-black/20 pb-6 text-xl font-bold tracking-tight">
          <Blend aria-hidden /> Chromatic
        </header>
        <section className="my-10 flex flex-wrap items-end justify-between gap-6 md:mt-20">
          <div aria-live="polite">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest">Palette 0{index + 1} / 0{palettes.length}</p>
            <h1 className="text-5xl tracking-tighter md:text-8xl">{name}</h1>
          </div>
          <button onClick={() => setIndex(nextIndex)}
            className="flex items-center gap-4 rounded-full bg-neutral-900 px-6 py-4 text-white hover:bg-neutral-700">
            Next palette <ArrowRight size={18} aria-hidden />
          </button>
        </section>
        <ul className="flex flex-col gap-2 md:flex-row">
          {colors.map((color, i) => (
            <li key={i} className="flex-1">
              <motion.div animate={{ backgroundColor: color }} initial={false}
                className="h-16 rounded-xl md:h-[42vh]" />
              <p className="mt-1 font-mono text-sm md:mt-4">{color}</p>
            </li>
          ))}
        </ul>
      </main>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
