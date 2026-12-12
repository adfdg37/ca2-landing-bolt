import { useState, useEffect } from 'react'
import {
  Crosshair, Target, Map, Trophy, Cpu, Download, Play, UserPlus, ChevronDown,
  Quote, Menu, Twitch, Youtube, Twitter, MessageSquare,
} from 'lucide-react'

const IMG = {
  hero: 'https://images.pexels.com/photos/5798159/pexels-photo-5798159.jpeg?auto=compress&cs=tinysrgb&w=1920',
  esports: 'https://images.pexels.com/photos/9072212/pexels-photo-9072212.jpeg?auto=compress&cs=tinysrgb&w=1600',
  tactics: 'https://images.pexels.com/photos/163480/war-desert-guns-gunshow-163480.jpeg?auto=compress&cs=tinysrgb&w=1600',
  arena: 'https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg?auto=compress&cs=tinysrgb&w=1600',
  sniper: 'https://images.pexels.com/photos/1927975/pexels-photo-1927975.jpeg?auto=compress&cs=tinysrgb&w=1600',
  duo: 'https://images.pexels.com/photos/9072302/pexels-photo-9072302.jpeg?auto=compress&cs=tinysrgb&w=1600',
}

const FEATURES = [
  { icon: Target, title: 'Точная стрельба', desc: 'Честная баллистика: отдача и разброс подчиняются навыку, а не рандому.' },
  { icon: Map, title: 'Динамичные карты', desc: 'Объёмный дым, разрушаемое окружение и продуманные маршруты каждой карты.' },
  { icon: Trophy, title: 'Рейтинговый подбор', desc: 'Премьер-режим с глобальным рейтингом и честными матчами по уровню.' },
  { icon: Cpu, title: 'Движок Source 2', desc: 'Новая графика, освещение и физика — крупнейшее обновление в истории серии.' },
]

const SHOTS = [
  { img: IMG.tactics, label: 'Mirage — точка A' },
  { img: IMG.sniper, label: 'Работа снайпера' },
  { img: IMG.arena, label: 'Киберспортивная арена' },
  { img: IMG.duo, label: 'Командная игра' },
]

const STEPS = [
  { icon: Download, title: 'Скачай игру', desc: 'Counter-Strike 2 бесплатна. Установите её через Steam в пару кликов.' },
  { icon: UserPlus, title: 'Создай аккаунт', desc: 'Войдите в Steam, настройте профиль и калибровочный рейтинг.' },
  { icon: Crosshair, title: 'В бой', desc: 'Подберите карту, возьмите команду и займите своё место в рейтинге.' },
]

const STATS = [
  { num: '1.8 млн', label: 'пик онлайна' },
  { num: '30 млн+', label: 'игроков в месяц' },
  { num: '$40 млн', label: 'призовых за сезон' },
  { num: '25 лет', label: 'истории серии' },
]

const REVIEWS = [
  { text: 'Единственный шутер, где каждый хедшот — заслуга моих рук. Возвращаюсь каждый вечер.', name: 'Dmitry "dkt" K.', role: 'Соревновательный игрок' },
  { text: 'Source 2 — это то, чего серия ждала десять лет. Дым и освещение меняют всю тактику.', name: 'Anna "vex" L.', role: 'Стример, 40k подписчиков' },
  { text: 'Прошёл путь от открытых квалификаций до сцены мейджора. В CS2 это реально.', name: 'Mark "hexz" T.', role: 'Полупрофессионал' },
]

const FAQ = [
  { q: 'Counter-Strike 2 бесплатная?', a: 'Да, игра полностью бесплатна в Steam. Дополнительно можно приобрести скины оружия и брелки, но они не влияют на геймплей.' },
  { q: 'Какие системные требования?', a: 'Минимум: Windows 10, процессор с 4 ядрами, 8 ГБ ОЗУ и видеокарта уровня GTX 800-серии. Игра хорошо масштабируется даже на слабых ПК.' },
  { q: 'Нужно ли играть с командой?', a: 'Нет. Система подбора сама соберёт команду по вашему рейтингу, а для друзей есть режим «Напарники» 2 на 2 и полные лобби 5 на 5.' },
  { q: 'Как работает рейтинговый режим?', a: 'Премьер-режим использует глобальный рейтинг с числовым званием. После калибровочных матчей вы попадаете в матчи с игроками вашего уровня.' },
  { q: 'Поддерживается ли киберспорт?', a: 'Да. Ежегодные Major-чемпионаты, региональные лиги и открытые квалификации — путь от новичка до сцены мейджора открыт каждому.' },
]

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('revealed')),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

function GridOverlay() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 opacity-[0.06] pointer-events-none"
      style={{
        backgroundImage:
          'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    />
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [
    ['Особенности', '#features'],
    ['Скриншоты', '#screenshots'],
    ['Как играть', '#how-to-play'],
    ['Статистика', '#stats'],
    ['FAQ', '#faq'],
  ]
  return (
    <header
      className={'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ' +
        (scrolled ? 'bg-[#0c0e10]/95 backdrop-blur-md border-b border-[#F5A623]/20 py-3' : 'bg-transparent py-5')}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <Crosshair className="w-7 h-7 text-[#F5A623]" strokeWidth={2.4} />
          <span className="font-oswald text-lg sm:text-xl tracking-[0.18em] text-white">
            COUNTER-STRIKE <span className="text-[#F5A623]">2</span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-[12px] uppercase tracking-[0.14em] text-neutral-300 hover:text-[#F5A623] transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#how-to-play"
            className="hidden sm:inline-block bg-[#F5A623] hover:bg-[#ffc247] text-black text-[12px] font-bold uppercase tracking-[0.14em] px-5 py-2.5 transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.4)]"
          >
            Играть бесплатно
          </a>
          <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Меню">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden bg-[#0c0e10] border-t border-white/10 px-6 py-4 space-y-3">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block text-sm uppercase tracking-widest text-neutral-300 hover:text-white">
              {label}
            </a>
          ))}
          <a href="#how-to-play" onClick={() => setOpen(false)} className="block bg-[#F5A623] text-black text-center text-sm font-bold uppercase tracking-widest px-5 py-3">
            Играть бесплатно
          </a>
        </div>
      )}
    </header>
  )
}

function SectionHeading({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl mb-12 sm:mb-14 reveal">
      <div className="flex items-center gap-3 mb-4">
        <span className="h-px w-8 bg-[#F5A623]" />
        <span className="text-[#F5A623] text-[11px] font-semibold uppercase tracking-[0.3em]">{kicker}</span>
      </div>
      <h2 className="font-oswald text-3xl sm:text-5xl font-semibold text-white leading-tight">{title}</h2>
      {desc && <p className="mt-4 text-neutral-400 leading-relaxed">{desc}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.hero} alt="" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0e10] via-[#0c0e10]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e10] via-transparent to-[#0c0e10]/60" />
        <GridOverlay />
      </div>
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 w-full pt-28 pb-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-6 reveal">
            <span className="h-px w-10 bg-[#F5A623]" />
            <span className="text-[#F5A623] text-[11px] font-semibold uppercase tracking-[0.3em]">Valve · Source 2 · Бесплатно</span>
          </div>
          <h1 className="font-oswald text-5xl sm:text-7xl lg:text-8xl font-semibold leading-[1.02] text-white reveal">
            COUNTER-STRIKE <span className="text-[#F5A623]">2</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-neutral-300 font-light tracking-wide reveal">
            Новая эра соревновательных шутеров
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4 reveal">
            <a
              href="#how-to-play"
              className="inline-flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#ffc247] text-black font-bold uppercase tracking-[0.12em] px-8 py-4 transition-all hover:shadow-[0_0_32px_rgba(245,166,35,0.45)]"
            >
              <Download className="w-5 h-5" />
              Играть бесплатно
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#F5A623] hover:text-[#F5A623] text-white uppercase tracking-[0.12em] px-8 py-4 hover:bg-white/5 transition-all"
            >
              <Play className="w-5 h-5" />
              Смотреть трейлер
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-28 bg-[#101316]">
      <GridOverlay />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading
          kicker="Особенности"
          title="Почему это работает"
          desc="Двадцать с лишним лет отточенного баланса и новый движок. CS2 — шутер, где побеждает мастерство."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="group relative border border-white/10 bg-[#14181c] p-7 hover:border-[#F5A623]/60 hover:bg-[#181d22] transition-all duration-300 reveal"
              style={{ transitionDelay: (i * 70) + 'ms' }}
            >
              <f.icon className="w-9 h-9 text-[#F5A623] mb-5" strokeWidth={1.6} />
              <h3 className="font-oswald text-xl font-medium text-white">{f.title}</h3>
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">{f.desc}</p>
              <span className="absolute top-0 left-0 h-0.5 w-0 bg-[#F5A623] group-hover:w-full transition-all duration-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Screenshots() {
  return (
    <section id="screenshots" className="py-24 sm:py-28 bg-[#0c0e10] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading kicker="Скриншоты" title="Загляни на карту" desc="Кадры с реальных полей сражений: арены, точки закладки и работа снайперов." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SHOTS.map((s, i) => (
            <figure
              key={s.label}
              className={'group relative overflow-hidden border border-white/10 reveal ' + (i === 0 ? 'sm:col-span-2' : '')}
              style={{ transitionDelay: (i * 70) + 'ms' }}
            >
              <img
                src={s.img}
                alt={s.label}
                className={'w-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700 ' + (i === 0 ? 'h-64 sm:h-96' : 'h-56 sm:h-64')}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className="h-px w-5 bg-[#F5A623]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-200">{s.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowToPlay() {
  return (
    <section id="how-to-play" className="relative py-24 sm:py-28 bg-[#101316]">
      <GridOverlay />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading kicker="Начало" title="Как играть" desc="От установки до первого раунда — три шага." />
        <div className="grid sm:grid-cols-3 gap-5">
          {STEPS.map((s, i) => (
            <article
              key={s.title}
              className="relative border border-white/10 bg-[#14181c] p-8 hover:border-[#F5A623]/60 transition-all duration-300 reveal"
              style={{ transitionDelay: (i * 90) + 'ms' }}
            >
              <span className="absolute top-5 right-6 font-oswald text-5xl font-semibold text-white/[0.07] select-none">
                0{i + 1}
              </span>
              <s.icon className="w-9 h-9 text-[#F5A623] mb-5" strokeWidth={1.6} />
              <h3 className="font-oswald text-xl font-medium text-white">{s.title}</h3>
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">{s.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center reveal">
          <a
            href="https://store.steampowered.com/app/730/"
            className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#ffc247] text-black font-bold uppercase tracking-[0.12em] px-9 py-4 transition-all hover:shadow-[0_0_32px_rgba(245,166,35,0.45)]"
          >
            <Download className="w-5 h-5" /> Скачать в Steam
          </a>
        </div>
      </div>
    </section>
  )
}

function StatsReviews() {
  return (
    <section id="stats" className="relative py-24 sm:py-28 overflow-hidden">
      <img src={IMG.esports} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[#0c0e10]/90" />
      <GridOverlay />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading kicker="Цифры и голоса" title="Игроки о CS2" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {STATS.map((s, i) => (
            <div key={s.label} className="border border-white/10 bg-black/40 backdrop-blur-sm p-6 text-center reveal" style={{ transitionDelay: (i * 60) + 'ms' }}>
              <div className="font-oswald text-3xl sm:text-4xl font-semibold text-[#F5A623]">{s.num}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-neutral-400">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <figure key={r.name} className="border border-white/10 bg-black/40 backdrop-blur-sm p-7 hover:border-[#F5A623]/50 transition-colors reveal" style={{ transitionDelay: (i * 70) + 'ms' }}>
              <Quote className="w-6 h-6 text-[#F5A623] mb-4" strokeWidth={1.6} />
              <blockquote className="text-sm text-neutral-300 leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-white/10">
                <div className="font-oswald text-base text-white">{r.name}</div>
                <div className="text-xs text-neutral-500 mt-0.5">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={'border transition-colors ' + (open ? 'border-[#F5A623]/50 bg-[#14181c]' : 'border-white/10 bg-[#12161a] hover:border-white/25')}>
      <button onClick={onToggle} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded={open}>
        <span className={'font-oswald text-lg font-medium transition-colors ' + (open ? 'text-[#F5A623]' : 'text-white')}>{q}</span>
        <ChevronDown className={'w-5 h-5 shrink-0 text-[#F5A623] transition-transform duration-300 ' + (open ? 'rotate-180' : '')} />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm text-neutral-400 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  )
}

function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  return (
    <section id="faq" className="py-24 sm:py-28 bg-[#0c0e10] border-t border-white/5">
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <SectionHeading kicker="FAQ" title="Частые вопросы" />
        <div className="space-y-3 reveal">
          {FAQ.map((f, i) => (
            <FaqItem key={f.q} q={f.q} a={f.a} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const socials = [
    { icon: Twitch, label: 'Twitch', href: 'https://www.twitch.tv' },
    { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com' },
    { icon: Twitter, label: 'X / Twitter', href: 'https://x.com' },
    { icon: MessageSquare, label: 'Steam Community', href: 'https://steamcommunity.com' },
  ]
  return (
    <footer className="bg-[#080a0c] border-t border-[#F5A623]/20 py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2.5">
              <Crosshair className="w-6 h-6 text-[#F5A623]" />
              <span className="font-oswald tracking-[0.18em] text-white">COUNTER-STRIKE 2</span>
            </div>
            <p className="mt-3 text-xs text-neutral-500 max-w-sm leading-relaxed">
              Новая эра соревновательных шутеров. Скачай бесплатно и займи своё место в глобальном рейтинге.
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-neutral-400">
            <a href="#features" className="hover:text-[#F5A623] transition-colors">Особенности</a>
            <a href="#screenshots" className="hover:text-[#F5A623] transition-colors">Скриншоты</a>
            <a href="#how-to-play" className="hover:text-[#F5A623] transition-colors">Как играть</a>
            <a href="#faq" className="hover:text-[#F5A623] transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-10 h-10 flex items-center justify-center border border-white/15 text-neutral-400 hover:text-[#F5A623] hover:border-[#F5A623] transition-colors"
              >
                <s.icon className="w-[18px] h-[18px]" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-neutral-600">
          <p className="text-center sm:text-left">© 2026 Фанатский концепт-лендинг. Counter-Strike и Valve — товарные знаки Valve Corporation.</p>
          <div className="flex items-center gap-5">
            <a href="#top" className="hover:text-neutral-400 transition-colors">Правовая информация</a>
            <a href="#top" className="hover:text-neutral-400 transition-colors">Конфиденциальность</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <div className="bg-[#0c0e10] text-white min-h-screen antialiased overflow-x-hidden">
      <Nav />
      <Hero />
      <Features />
      <Screenshots />
      <HowToPlay />
      <StatsReviews />
      <Faq />
      <Footer />
    </div>
  )
}
