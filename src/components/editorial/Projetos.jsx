import React from 'react'
import { motion } from 'framer-motion'
import { SectionHeader, reveal } from './Section'

// Cases na ordem de relevância para a vaga. Textos aprovados pelo Gabriel.
const CASES = [
  {
    n: '01',
    title: 'Agendamento online que tirou a agenda do WhatsApp',
    kind: 'HoraTem · produto próprio',
    problema: 'Uma manicure perdia clientes porque demorava a responder no WhatsApp. Quem tem pressa marca com outra profissional. E a agenda dela não podia ter buracos, porque ela não fica o dia inteiro no salão.',
    fiz: [
      'Criei sozinho, do banco de dados à tela, um sistema em que cada profissional tem o seu link e a cliente marca sozinha, a qualquer hora.',
      'Coloquei a regra de negócio no banco: 35 funções SQL no PostgreSQL, e cada profissional só enxerga os próprios dados (Row Level Security).',
      'Separei o motor de horários em TypeScript puro, sem banco e sem tela, para testar cada regra: são 46 testes automatizados.',
    ],
    resultado: '4 profissionais pagam R$ 39,90 por mês e pararam de agendar pelo WhatsApp: hoje as clientes marcam só pelo sistema. MVP feito em cerca de 2 meses.',
    tech: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Vitest', 'Vercel'],
    link: 'https://horatem.com.br',
    privado: 'Código privado, por ser um produto comercial.',
    image: '/images/horatem.jpg',
    alt: 'Divulgação do HoraTem mostrando a agenda de um sábado preenchida, sem horários vagos entre as clientes',
  },
  {
    n: '02',
    title: 'Reembolso corporativo com IA que lê comprovantes',
    kind: 'SisPar · projeto de formação que evoluí',
    problema: 'Em empresas, pedir reembolso costuma ser lento: o colaborador envia o comprovante, alguém confere à mão e a aprovação demora.',
    fiz: [
      'O SisPar começou como o desafio final do curso Vai na Web, com o design pronto em Figma. A lógica do back-end foi minha.',
      'Fui além do curso: IA que extrai valor, data e CNPJ do comprovante, com as validações no código, para a IA ajudar sem decidir sozinha.',
      'Login com JWT e perfis (colaborador pede, gestor aprova), 29 testes automatizados e o sistema no ar em nuvem, com Docker.',
    ],
    resultado: 'Sistema completo com solicitação, aprovação, análise por IA e relatórios, que pode ser testado com o login de visitante. Foi o meu primeiro projeto com código e GitHub: aqui aprendi a base de API, banco de dados e deploy.',
    tech: ['Python', 'Flask', 'PostgreSQL', 'React', 'JWT', 'IA (Groq)', 'Docker', 'Render'],
    link: 'https://sispar.gabrielsilvanovieira7.workers.dev/',
    github: 'https://github.com/Gabrielsvdata/Sispar-Backend',
    github2: 'https://github.com/Gabrielsvdata/sispar-frontend',
    image: '/images/sispar-app.jpg',
    alt: 'Tela do SisPar com a lista de solicitações de reembolso',
  },
  {
    n: '03',
    title: 'Loja online que substituiu um catálogo no Google Drive',
    kind: 'Club Sette · projeto entregue a cliente',
    problema: 'Um vendedor de camisas de futebol mostrava os produtos numa pasta do Google Drive. Para ver, o cliente precisava fazer login, e muitos desistiam no caminho.',
    fiz: [
      'Entendi como ele vendia e propus uma loja simples, com a compra fechada pelo WhatsApp, do jeito que ele já trabalhava.',
      'Separei loja e painel: o vendedor cadastra produtos, tamanhos, estoque e fotos sem depender de mim.',
      'Sem login para o cliente: ele navega, filtra e chama no WhatsApp com a camisa escolhida.',
    ],
    resultado: 'Meu primeiro projeto vendido, entregue em cerca de 1 mês. O cliente usa o site até hoje.',
    tech: ['React', 'TypeScript', 'Vite', 'Supabase', 'Turborepo'],
    link: 'https://club-sette-web.vercel.app/',
    privado: 'Código privado, de cliente.',
    image: '/images/club-sette.jpg',
    alt: 'Página inicial da loja Club Sette com camisas de futebol em destaque',
    pos: '50% 10%',
  },
  {
    n: '04',
    title: 'Assistente de IA que responde recrutadores por mim',
    kind: 'Assistente do portfólio · projeto pessoal',
    problema: 'Recrutador decide rápido e nem sempre tem tempo de ler tudo. Eu queria que ele tirasse dúvidas sobre mim na hora, sem esperar a minha resposta.',
    fiz: [
      'Criei uma API que responde perguntas sobre os meus projetos e a minha experiência, a partir de um texto com os meus dados, para não inventar nada sobre mim.',
      'Se um modelo de IA sai do ar, o sistema troca sozinho para outro.',
      'Integração com o WhatsApp pronta no código, com verificação de segurança das mensagens, 14 testes automatizados e publicação automática pelo GitHub Actions.',
    ],
    resultado: 'O assistente funciona no chat deste site, no canto da tela. Pergunte o que quiser sobre mim.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'IA (Groq)', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/Gabrielsvdata/assistente-whatsapp',
    image: '/images/assistente-chat.png',
    alt: 'Chat do assistente aberto no portfólio, respondendo uma pergunta sobre o Gabriel',
  },
]

const OUTROS = [
  {
    title: 'FinVise',
    text: 'Plataforma de finanças pessoais com IA, finalista do hackathon Oracle (No Country). Trabalhei em equipe e fiz todo o front-end e a identidade visual.',
    tech: 'React · TypeScript · Tailwind · Recharts',
    github: 'https://github.com/No-Country-simulation/G9-BR-Team-17-FinVise',
  },
  {
    title: 'Winchester',
    text: 'Jogo de luta em pixel art que roda no navegador, feito do zero, sem engine nem imagens: personagens, sons e controles por código.',
    tech: 'JavaScript · Canvas · Web Audio',
    link: 'https://gabrielsvdata.itch.io/winchester',
    github: 'https://github.com/Gabrielsvdata/winchester',
  },
]

const linkCls = 'inline-block py-2 underline underline-offset-4 hover:no-underline'

function Links({ c }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-5 text-[15px] font-medium">
      {c.link && <a href={c.link} target="_blank" rel="noopener noreferrer" className={linkCls}>Ver online ↗<span className="sr-only"> ({c.title}, abre em nova aba)</span></a>}
      {c.github && <a href={c.github} target="_blank" rel="noopener noreferrer" className={linkCls}>{c.github2 ? 'Código do back-end ↗' : 'Código ↗'}<span className="sr-only"> ({c.title}, abre em nova aba)</span></a>}
      {c.github2 && <a href={c.github2} target="_blank" rel="noopener noreferrer" className={linkCls}>Código do front-end ↗<span className="sr-only"> ({c.title}, abre em nova aba)</span></a>}
      {c.privado && <span className="text-mute font-normal">{c.privado}</span>}
    </div>
  )
}

export default function Projetos() {
  return (
    <section id="projetos" className="px-5 md:px-10 py-20 md:py-28" aria-labelledby="titulo-projetos">
      <SectionHeader
        n="02"
        title={<span id="titulo-projetos">Projetos<br />selecionados</span>}
        note="O problema, o que eu fiz e o que mudou. Cada case se lê em menos de 1 minuto."
      />

      <ol>
        {CASES.map((c, i) => (
          <motion.li key={c.n} {...reveal(i)} className="border-b border-ink">
            <article className="grid md:grid-cols-12 gap-4 md:gap-8 py-10 md:py-14" aria-labelledby={`case-${c.n}`}>
              <p className="md:col-span-1 font-mono text-[12px] pt-2" aria-hidden="true">({c.n})</p>

              <div className="md:col-span-5">
                <h3 id={`case-${c.n}`} className="text-[26px] md:text-[28px] lg:text-[36px] leading-[1.02] font-black uppercase tracking-[-0.03em] [overflow-wrap:anywhere] [hyphens:auto]" lang="pt-BR">
                  {c.title}
                </h3>
                <p className="mt-3 font-mono text-[13px] text-mute">{c.kind}</p>
                <div className="mt-6 border border-ink aspect-[16/10] overflow-hidden bg-paper">
                  <img src={c.image} alt={c.alt} className="w-full h-full object-cover" style={{ objectPosition: c.pos || 'center' }} loading="lazy" width="800" height="500" />
                </div>
              </div>

              <div className="md:col-span-6 text-[15px] leading-relaxed">
                <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] mb-1">Problema</h4>
                <p className="text-mute">{c.problema}</p>

                <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] mt-5 mb-1">O que eu fiz</h4>
                <ul className="space-y-2 text-mute">
                  {c.fiz.map((f) => (
                    <li key={f} className="flex gap-3"><span className="shrink-0" aria-hidden="true">—</span><span>{f}</span></li>
                  ))}
                </ul>

                <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] mt-5 mb-1">Resultado</h4>
                <p className="font-medium">{c.resultado}</p>

                <h4 className="sr-only">Tecnologias</h4>
                <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12px] uppercase tracking-wider">
                  {c.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <Links c={c} />
              </div>
            </article>
          </motion.li>
        ))}
      </ol>

      <h3 className="mt-16 mb-2 font-mono text-[12px] uppercase tracking-[0.2em]">Outros projetos</h3>
      <ul className="grid md:grid-cols-2 border-t border-ink">
        {OUTROS.map((o) => (
          <li key={o.title} className="py-6 md:pr-8 border-b border-ink md:odd:border-r md:even:pl-8">
            <h4 className="text-[22px] font-black uppercase tracking-[-0.02em]">{o.title}</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-mute">{o.text}</p>
            <p className="mt-2 font-mono text-[12px] uppercase tracking-wider">{o.tech}</p>
            <Links c={o} />
          </li>
        ))}
      </ul>
    </section>
  )
}
