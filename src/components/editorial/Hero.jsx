import React from 'react'
import { motion } from 'framer-motion'

const AREAS = [
  { n: '01', t: 'Full Stack', d: 'Sistemas web do banco à tela, com React, TypeScript e PostgreSQL, na Uiara Amazon Xperience.' },
  { n: '02', t: 'Dados', d: 'SQL e Metabase para indicadores e decisões de estoque na Stone.' },
  { n: '03', t: 'IA aplicada', d: 'Leitura de comprovantes, chatbots e assistentes com IA em projetos reais.' },
]
const TICKER = ['React', 'TypeScript', 'Node.js', 'Python', 'Flask', 'Express', 'PostgreSQL', 'SQL', 'Metabase', 'Supabase', 'Gemini', 'Groq', 'Docker']

export default function Hero() {
  return (
    <section className="relative px-5 md:px-10 pt-10 md:pt-14 overflow-hidden">
      <motion.p
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="font-mono text-[12px] uppercase tracking-[0.2em] mb-6 flex items-center gap-3"
      >
        <span className="inline-block w-10 h-px bg-ink" aria-hidden="true" /> Desenvolvedor Full Stack Pleno · híbrido ou remoto
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
        className="leading-[0.85] uppercase font-black tracking-[-0.04em] text-[19vw] md:text-[12.5vw]"
      >
        Gabriel<br />Silvano
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-6 font-mono text-[13px] md:text-[14px] leading-relaxed max-w-md text-mute"
      >
        Procuro vaga de Desenvolvedor Full Stack Pleno. Construo sistemas web, dados e indicadores
        com React, TypeScript, SQL e Python, do problema real à entrega em produção.
      </motion.p>

      <div className="grid md:grid-cols-12 gap-8 mt-10 md:mt-16 border-t border-ink items-start">
        <div className="md:col-span-7 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ink">
          {AREAS.map((a, i) => (
            <motion.div
              key={a.n}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
              className="py-8 sm:px-6 sm:first:pl-0"
            >
              <p className="font-mono text-[12px] mb-5">({a.n})</p>
              <h2 className="text-xl lg:text-2xl font-semibold mb-3 tracking-tight">{a.t}</h2>
              <p className="text-[14px] leading-relaxed text-mute">{a.d}</p>
            </motion.div>
          ))}

          <div className="sm:col-span-3 !border-l-0 border-t border-ink py-6 flex flex-wrap items-center gap-4">
            <a href="#projetos" className="px-6 py-3 bg-ink text-paper text-sm font-medium rounded-full hover:bg-[#333] transition-colors">
              Ver projetos ↓
            </a>
            <a href="https://github.com/Gabrielsvdata" target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-ink text-sm font-medium rounded-full hover:bg-ink hover:text-paper transition-colors">
              GitHub ↗
            </a>
            <span className="sm:ml-auto font-mono text-[12px] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ink animate-pulse" aria-hidden="true" /> Dev Full Stack na Uiara Amazon Xperience
            </span>
          </div>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="order-first md:order-none md:col-span-5 relative mt-8 md:-mt-[9vw] aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-[#e8e2d2]"
        >
          {/* Tom sépia só com filter: funciona em todos os navegadores, inclusive Safari no iPhone */}
          <img
            src="/images/gabriel-2026.jpg"
            alt="Foto de Gabriel Silvano"
            className="w-full h-full object-cover object-top"
            style={{ filter: 'grayscale(1) sepia(0.18) contrast(1.12) brightness(0.97)' }}
            width="1200"
            height="1600"
            fetchpriority="high"
          />
          <figcaption className="absolute bottom-3 left-3 font-mono text-[12px] uppercase tracking-widest bg-ink text-paper px-2 py-1">
            fig. 01 — Gabriel Silvano
          </figcaption>
        </motion.figure>
      </div>

      {/* Ticker da stack */}
      <div className="-mx-5 md:-mx-10 mt-12 border-y border-ink overflow-hidden py-3 whitespace-nowrap">
        <motion.div
          className="inline-flex gap-10 font-mono text-[12px] uppercase tracking-[0.2em]"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="opacity-40">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
