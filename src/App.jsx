import React from 'react'
import { MotionConfig } from 'framer-motion'
import Nav from './components/editorial/Nav'
import Hero from './components/editorial/Hero'
import Trajetoria from './components/editorial/Trajetoria'
import Projetos from './components/editorial/Projetos'
import Stack from './components/editorial/Stack'
import Experiencia from './components/editorial/Experiencia'
import Footer from './components/editorial/Footer'
import ChatAssistente from './components/editorial/ChatAssistente'

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="editorial min-h-screen bg-paper text-ink antialiased">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-full">Pular para o conteúdo</a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Trajetoria />
        <Projetos />
        <Stack />
        <Experiencia />
      </main>
      <Footer />
      <ChatAssistente />
    </div>
    </MotionConfig>
  )
}

export default App
