import React, { useState } from 'react'
import Logo from './Logo'

const LINKS = [
  { label: 'Trajetória', href: '#trajetoria' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Stack', href: '#stack' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Contato', href: '#contato' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-ink">
      <div className="px-5 md:px-10 h-14 flex items-center justify-between text-[13px] uppercase tracking-[0.18em]">
        <a href="#" className="flex items-center gap-3 font-semibold" aria-label="Início"><Logo className="h-6 w-auto" /><span className="hidden sm:inline">Gabriel Silvano</span></a>

        <nav className="hidden md:flex gap-8" aria-label="Seções">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="py-3 hover:underline underline-offset-4">{l.label}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <a href="https://linkedin.com/in/gabriel-silvano-vieira" target="_blank" rel="noopener noreferrer" className="py-3 hover:underline underline-offset-4">LinkedIn ↗</a>
          <a href="/curriculo_gabriel_silvano.pdf" target="_blank" rel="noopener noreferrer" className="py-3 px-1 hover:underline underline-offset-4">CV ↗</a>
          <span className="font-mono text-[12px] normal-case tracking-normal">São Vicente · SP</span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden font-mono text-[13px] normal-case tracking-normal px-3 py-2 -mr-3 min-h-[44px] min-w-[44px]"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-celular"
        >
          {open ? 'fechar' : 'menu'}
        </button>
      </div>

      {open && (
        <nav id="menu-celular" aria-label="Seções" className="md:hidden border-t border-ink px-5 py-2 flex flex-col text-[14px] uppercase tracking-[0.18em] [&>a]:py-3">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="https://linkedin.com/in/gabriel-silvano-vieira" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>LinkedIn ↗</a>
          <a href="/curriculo_gabriel_silvano.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>CV ↗</a>
        </nav>
      )}
    </header>
  )
}
