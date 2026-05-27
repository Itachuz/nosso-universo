import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import TimelineModal from './components/TimelineModal'

const STORAGE_KEY = 'timelineMoments'
const FUTURE_KEY = 'futureBoxData'

const defaultTimeline = [
  { date: '19 de dezembro de 2022', title: 'Tudo começou', description: 'O nosso universo começou com um café e um olhar que durou a noite inteira.' },
  { date: '25 de junho', title: 'Viagem surpresa', description: 'Dois corações explorando um novo destino sob luzes de neon e céu estrelado.' },
  { date: '14 de fevereiro', title: 'Nosso primeiro aniversário', description: 'Um dia inteiro de carinho, fotos e promessas para o futuro.' },
]

export default function App() {
  const [timeline, setTimeline] = useState(defaultTimeline)
  const [isModalOpen, setModalOpen] = useState(false)
  const [gallery, setGallery] = useState([])
  const [messages, setMessages] = useState([])
  const [playlistUrl, setPlaylistUrl] = useState('')
  const [futureGoal, setFutureGoal] = useState(50000)
  const [monthlyGoal, setMonthlyGoal] = useState(4200)
  const [deposits, setDeposits] = useState([])
  const [depositForm, setDepositForm] = useState({ amount: '', note: '' })
  const [currentMonth, setCurrentMonth] = useState(new Date())

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try { setTimeline(JSON.parse(stored)) } catch (e) { /* ignore */ }
    }
    const g = localStorage.getItem('galleryImages')
    if (g) { try { setGallery(JSON.parse(g)) } catch (e) {} }
    const m = localStorage.getItem('messages')
    if (m) { try { setMessages(JSON.parse(m)) } catch (e) {} }
    const p = localStorage.getItem('playlistUrl')
    if (p) { setPlaylistUrl(p) }

    const future = localStorage.getItem(FUTURE_KEY)
    if (future) {
      try {
        const parsed = JSON.parse(future)
        if (parsed.goal) setFutureGoal(parsed.goal)
        if (parsed.monthlyGoal) setMonthlyGoal(parsed.monthlyGoal)
        if (Array.isArray(parsed.deposits)) setDeposits(parsed.deposits)
      } catch (e) { /* ignore */ }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(timeline))
  }, [timeline])

  useEffect(() => { localStorage.setItem('galleryImages', JSON.stringify(gallery)) }, [gallery])
  useEffect(() => { localStorage.setItem('messages', JSON.stringify(messages)) }, [messages])
  useEffect(() => { localStorage.setItem('playlistUrl', playlistUrl) }, [playlistUrl])
  useEffect(() => {
    const nextData = {
      goal: futureGoal,
      monthlyGoal,
      deposits,
    }
    localStorage.setItem(FUTURE_KEY, JSON.stringify(nextData))
  }, [futureGoal, monthlyGoal, deposits])

  function handleAdd(moment) {
    setTimeline((t) => [...t, moment])
    setModalOpen(false)
    console.log('Adicionar novo momento', moment)
  }

  function handleEdit(index, updated) {
    setTimeline((t) => t.map((it, i) => (i === index ? updated : it)))
    setModalOpen(false)
    console.log('Editar momento', index, updated)
  }

  function handleAddImage(file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      setGallery((g) => [...g, e.target.result])
    }
    reader.readAsDataURL(file)
  }

  function handleRemoveImage(idx) {
    setGallery((g) => g.filter((_, i) => i !== idx))
  }

  function handleAddMessage(text) {
    const item = { text, date: new Date().toLocaleString() }
    setMessages((m) => [...m, item])
  }

  function handleRemoveMessage(idx) {
    setMessages((m) => m.filter((_, i) => i !== idx))
  }

  function handleSetPlaylist(url) { setPlaylistUrl(url) }

  function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  function safeAmount(amount) {
    const parsed = parseFloat(String(amount).replace(',', '.'))
    return Number.isNaN(parsed) ? 0 : parsed
  }

  function addDeposit(event) {
    event.preventDefault()
    const amount = safeAmount(depositForm.amount)
    if (amount <= 0) return
    const newDeposit = {
      amount,
      note: depositForm.note.trim(),
      date: new Date().toISOString(),
    }
    setDeposits((d) => [newDeposit, ...d])
    setDepositForm({ amount: '', note: '' })
  }

  function monthKey(date) {
    const d = new Date(date)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  }

  const savedTotal = deposits.reduce((sum, item) => sum + item.amount, 0)
  const progress = futureGoal > 0 ? Math.min(100, (savedTotal / futureGoal) * 100) : 0
  const nextMilestone = [10, 25, 50, 75, 100].find((value) => progress < value) || 100
  const milestoneMessages = {
    10: 'Primeiro passo dado, amor!',
    25: 'Boas economias estão em andamento.',
    50: 'Metade do caminho conquistado juntos!',
    75: 'Quase lá, mantenham o ritmo.',
    100: 'Meta alcançada! Nosso lar está logo ali.'
  }
  const motivation = milestoneMessages[nextMilestone] || 'Cada depósito é mais perto do nosso futuro.'

  const monthlySums = deposits.reduce((map, deposit) => {
    const key = monthKey(deposit.date)
    map[key] = (map[key] || 0) + deposit.amount
    return map
  }, {})

  const currentMonthKey = monthKey(currentMonth.toISOString())
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()
  const firstWeekDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()
  const depositDays = deposits
    .filter((deposit) => monthKey(deposit.date) === currentMonthKey)
    .map((deposit) => new Date(deposit.date).getDate())

  function changeMonth(delta) {
    const next = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + delta, 1)
    setCurrentMonth(next)
  }

  const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(currentMonth)

  const achievedMilestones = [10, 25, 50, 75, 100].map((value) => ({
    value,
    reached: progress >= value,
  }))

  return (
    <div className="min-h-screen bg-[#05060d] text-[#e4e9ff] p-6">
      <header className="max-w-5xl mx-auto flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7cc7ff]/20 to-[#ff7bc3]/20 flex items-center justify-center">∞</div>
          <div>
            <div className="font-bold">Nosso Universo</div>
            <div className="text-sm text-[#cfd8ff]">Um espaço só nosso</div>
          </div>
        </div>
        <nav className="flex flex-wrap gap-3 text-[#cfd8ff] text-sm">
          <button className="hover:underline" onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>Início</button>
          <span className="text-[#6b7280]">·</span>
          <button className="hover:underline" onClick={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })}>Linha do tempo</button>
          <span className="text-[#6b7280]">·</span>
          <button className="hover:underline" onClick={() => document.getElementById('futuro')?.scrollIntoView({ behavior: 'smooth' })}>Futuro</button>
          <span className="text-[#6b7280]">·</span>
          <button className="hover:underline" onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}>Galeria</button>
          <span className="text-[#6b7280]">·</span>
          <button className="hover:underline" onClick={() => document.getElementById('messages')?.scrollIntoView({ behavior: 'smooth' })}>Mensagens</button>
          <span className="text-[#6b7280]">·</span>
          <button className="hover:underline" onClick={() => document.getElementById('playlist')?.scrollIntoView({ behavior: 'smooth' })}>Playlist</button>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto space-y-8">
        <section id="home" className="grid lg:grid-cols-2 gap-6">
          <div className="glass p-6 rounded-2xl">
            <div className="uppercase text-sm text-[#87b8ff]">Espaço privado do casal</div>
            <h1 className="text-4xl font-extrabold mt-3">Tay &amp; Leo</h1>
            <p className="mt-3 text-[#dfe7ffcc]">Um refúgio romântico, minimalista e futurista para celebrar nossas memórias, sonhos e playlists.</p>
            <div className="mt-6 flex gap-3">
              <button className="btn-primary">Ver nossa jornada</button>
              <button className="btn-secondary" onClick={() => setModalOpen(true)}>Editar / Adicionar momento</button>
            </div>
          </div>
          <div className="glass p-6 rounded-2xl">
            <div className="text-sm text-[#7ec3ff]">Hoje</div>
            <h3 className="mt-2 font-semibold">Amor em expansão</h3>
            <p className="mt-2 text-[#dfe7ffcc]">Poste uma nova memória ou mensagem para iluminar nosso universo.</p>
          </div>
        </section>

        <section id="futuro" className="glass p-8 rounded-3xl border-[#5fb1ff]/20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr_1fr]">
            {/* Seção de Metas */}
            <div>
              <div className="text-sm text-[#7ec3ff] uppercase tracking-[0.24em]">Caixinha do Nosso Futuro</div>
              <h2 className="text-3xl font-bold mt-3">Painel de Evolução</h2>
              <p className="mt-3 text-[#dfe7ffcc] text-sm leading-6">Acompanhem juntos o progresso para conquistar nosso apartamento dos sonhos.</p>
              
              <div className="mt-6 space-y-3">
                <label className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 block">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#7ec3ff]">Meta total</div>
                  <input type="number" min="0" value={futureGoal} onChange={(e) => setFutureGoal(Math.max(0, Number(e.target.value)))} className="mt-2 w-full bg-transparent text-white outline-none font-semibold text-lg" />
                </label>
                <label className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 block">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#7ec3ff]">Meta mensal</div>
                  <input type="number" min="0" value={monthlyGoal} onChange={(e) => setMonthlyGoal(Math.max(0, Number(e.target.value)))} className="mt-2 w-full bg-transparent text-white outline-none font-semibold text-lg" />
                </label>
              </div>
            </div>

            {/* Círculo Neon Animado */}
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                  {/* Círculo de fundo */}
                  <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                  
                  {/* Círculo de progresso animado */}
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="url(#progressGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: `0 ${2 * Math.PI * 90}` }}
                    animate={{ strokeDasharray: `${(progress / 100) * 2 * Math.PI * 90} ${2 * Math.PI * 90}` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    filter="url(#glow)"
                  />
                  
                  {/* Gradiente e filtro de brilho neon */}
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#5fb1ff" />
                      <stop offset="50%" stopColor="#7cc7ff" />
                      <stop offset="100%" stopColor="#c967ff" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                </svg>
                
                {/* Centro do círculo com valores */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    className="text-5xl font-bold bg-gradient-to-r from-[#7cc7ff] to-[#c967ff] bg-clip-text text-transparent"
                    key={Math.round(progress)}
                  >
                    {Math.round(progress)}%
                  </motion.div>
                  <div className="text-xs text-[#9fbfff] mt-2">do objetivo</div>
                </div>
              </div>
            </div>

            {/* Informações ao lado */}
            <div className="flex flex-col justify-center">
              <div className="rounded-2xl border border-[#5fb1ff]/20 bg-[#5fb1ff]/08 p-4">
                <div className="text-xs text-[#7ec3ff] uppercase tracking-[0.2em]">Guardado</div>
                <div className="text-3xl font-bold text-white mt-2">{formatCurrency(savedTotal)}</div>
              </div>
              
              <div className="rounded-2xl border border-[#7ec3ff]/20 bg-[#7ec3ff]/08 p-4 mt-3">
                <div className="text-xs text-[#7ec3ff] uppercase tracking-[0.2em]">Faltam</div>
                <div className="text-2xl font-bold text-[#d3f0ff] mt-2">{formatCurrency(Math.max(0, futureGoal - savedTotal))}</div>
              </div>

              <div className="mt-4">
                <div className="text-xs text-[#9fbfff] uppercase tracking-[0.2em]">Motivação</div>
                <div className="mt-3 text-sm text-[#eef3ff] leading-6">{motivation}</div>
              </div>
            </div>
          </div>

          {/* Milestones em grid simples */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="text-sm text-[#7ec3ff] uppercase tracking-[0.2em] mb-3">Marcos conquistados</div>
            <div className="grid grid-cols-5 gap-2">
              {achievedMilestones.map((item) => (
                <motion.div
                  key={item.value}
                  className={`rounded-2xl border p-3 text-center text-sm font-semibold transition-all ${item.reached ? 'border-[#5fb1ff] bg-[#5fb1ff]/15 text-[#d3f0ff] shadow-[0_0_20px_rgba(95,177,255,0.2)]' : 'border-white/10 text-[#9fbfff]'}`}
                  animate={item.reached ? { scale: 1.05 } : { scale: 1 }}
                >
                  {item.value}%
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Depósitos e Calendário */}
        <section className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass p-6 rounded-3xl border border-[#5fb1ff]/10">
              <div className="text-sm text-[#8abfff] uppercase tracking-[0.2em]">Adicionar depósito</div>
              <p className="text-[#dfe7ffcc] mt-2 text-sm">Registre qualquer valor e acompanhe a evolução juntos.</p>
              <form className="mt-4 space-y-4" onSubmit={addDeposit}>
                <div>
                  <label className="text-sm text-[#cfd8ff]">Valor</label>
                  <input
                    className="input mt-2"
                    placeholder="R$ 2500"
                    value={depositForm.amount}
                    onChange={(e) => setDepositForm((v) => ({ ...v, amount: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm text-[#cfd8ff]">Observação</label>
                  <input
                    className="input mt-2"
                    placeholder="Ex: depósito do dia 05"
                    value={depositForm.note}
                    onChange={(e) => setDepositForm((v) => ({ ...v, note: e.target.value }))}
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="btn-primary">Adicionar depósito</button>
                  <button type="button" className="btn-secondary" onClick={() => setDepositForm({ amount: '', note: '' })}>Limpar</button>
                </div>
              </form>
            </div>

            <div className="glass p-6 rounded-3xl border border-[#5fb1ff]/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[#8abfff] uppercase tracking-[0.2em]">Calendário de depósitos</div>
                  <p className="text-[#dfe7ffcc] mt-1 text-sm">Dias com depósitos aparecem em destaque.</p>
                </div>
                <div className="flex gap-2 text-sm">
                  <button type="button" className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[#9fbfff] hover:border-[#5fb1ff] transition" onClick={() => changeMonth(-1)}>◀</button>
                  <button type="button" className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[#9fbfff] hover:border-[#5fb1ff] transition" onClick={() => changeMonth(1)}>▶</button>
                </div>
              </div>
              <div className="mt-4 text-sm text-[#eef3ff] font-semibold">{monthName}</div>
              <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs text-[#8abfff]">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((label, idx) => (
                  <div key={`day-label-${idx}`}>{label}</div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-2 text-sm text-[#dfe7ffcc]">
                {Array.from({ length: firstWeekDay }).map((_, i) => (
                  <div key={`blank-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1
                  const isActive = depositDays.includes(day)
                  return (
                    <div
                      key={day}
                      className={`rounded-2xl border p-2 text-center transition-all ${isActive ? 'border-[#5fb1ff] bg-[#5fb1ff]/20 text-[#e0f7ff] shadow-[0_0_15px_rgba(95,177,255,0.3)]' : 'border-white/10 bg-white/5 text-[#dfe7ffcc]'}`}
                    >
                      {day}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-3xl border border-[#5fb1ff]/10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-[#8abfff] uppercase tracking-[0.2em]">Histórico de depósitos</div>
                <p className="text-[#dfe7ffcc] mt-1 text-sm">Acompanhe cada valor e observação registrada.</p>
              </div>
              <div className="text-sm text-[#7ec3ff] font-semibold">{deposits.length} {deposits.length === 1 ? 'depósito' : 'depósitos'}</div>
            </div>
            <div className="space-y-3">
              {deposits.length === 0 && <div className="text-center text-[#9fbfff] py-6">Nenhum depósito ainda. Adicione o primeiro para começar a jornada! 💰</div>}
              {deposits.map((deposit, index) => (
                <motion.div key={deposit.date + index} className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[#5fb1ff]/30 transition" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.04 }}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="font-semibold text-white">{formatCurrency(deposit.amount)}</div>
                      <div className="text-xs text-[#9fbfff] mt-1">{new Date(deposit.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
                    </div>
                    <div className="rounded-full bg-[#5fb1ff]/20 px-3 py-1 text-xs text-[#d3f0ff] font-semibold">{formatCurrency(deposit.amount)}</div>
                  </div>
                  {deposit.note && <div className="mt-3 text-sm text-[#dfe7ffcc] border-t border-white/5 pt-3">{deposit.note}</div>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="timeline">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-[#87b8ff]">Linha do tempo</div>
              <h2 className="text-2xl font-bold">Momentos especiais</h2>
            </div>
            <div className="text-[#cfd8ff]">Uma viagem pelos encontros, conquistas e sonhos que construímos juntos.</div>
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            {timeline.map((m, i) => (
              <div key={i} className="neon-card glass p-5 rounded-2xl">
                <div className="text-[#7ec3ff] text-sm">{m.date}</div>
                <h3 className="mt-2 font-semibold">{m.title}</h3>
                <p className="mt-2 text-[#dfe7ffcc]">{m.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className="glass p-6 rounded-2xl">
          <div className="text-sm text-[#87b8ff]">Galeria</div>
          <h2 className="text-2xl font-bold mt-2">Nossas fotos</h2>
          <p className="mt-2 text-[#dfe7ffcc]">Adicione suas fotos favoritas aqui.</p>
          <div className="mt-4 flex items-center gap-3">
            <input id="gallery-upload" type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) handleAddImage(e.target.files[0]) }} />
            <label htmlFor="gallery-upload" className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-3xl text-[#b8e5ff] shadow-[0_0_30px_rgba(95,177,255,0.16)] hover:bg-white/10 cursor-pointer transition">
              +
            </label>
            <div className="text-[#dfe7ffcc]">Adicione uma nova foto</div>
          </div>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {gallery.map((src, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(95,177,255,0.08)]">
                <img src={src} alt={`img-${i}`} className="w-full h-40 object-cover" />
                <button className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded-full" onClick={() => handleRemoveImage(i)}>×</button>
              </div>
            ))}
          </div>
        </section>

        <section id="messages" className="glass p-6 rounded-2xl">
          <div className="text-sm text-[#87b8ff]">Mensagens</div>
          <h2 className="text-2xl font-bold mt-2">Notas e mensagens</h2>
          <p className="mt-2 text-[#dfe7ffcc]">Deixe uma mensagem curta para o outro.</p>
          <div className="mt-4">
            <MessageForm onAdd={handleAddMessage} />
          </div>
          <div className="mt-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className="p-3 bg-[#071124] rounded-lg">
                <div className="text-sm text-[#9fbfff]">{m.date}</div>
                <div className="mt-1">{m.text}</div>
                <div className="mt-2"><button className="btn-secondary" onClick={() => handleRemoveMessage(i)}>Remover</button></div>
              </div>
            ))}
          </div>
        </section>

        <section id="playlist" className="glass p-6 rounded-2xl">
          <div className="text-sm text-[#87b8ff]">Playlist</div>
          <h2 className="text-2xl font-bold mt-2">Músicas que amamos</h2>
          <p className="mt-2 text-[#dfe7ffcc]">Cole o link de embed do Spotify ou o URI aqui.</p>
          <div className="mt-4 flex gap-2">
            <input className="input" placeholder="https://open.spotify.com/embed/playlist/..." value={playlistUrl} onChange={(e) => setPlaylistUrl(e.target.value)} />
            <button className="btn-primary" onClick={() => handleSetPlaylist(playlistUrl)}>Salvar</button>
          </div>
          <div className="mt-4">
            {playlistUrl ? (
              <iframe title="spotify" src={playlistUrl} width="100%" height="80" frameBorder="0" allow="encrypted-media" />
            ) : (
              <div className="text-[#9fbfff]">Nenhuma playlist salva.</div>
            )}
          </div>
        </section>
      </main>

      <TimelineModal
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
        timeline={timeline}
        onAdd={handleAdd}
        onEdit={handleEdit}
      />
    </div>
  )
}

function MessageForm({ onAdd }) {
  const [text, setText] = useState('')
  return (
    <div className="space-y-2">
      <textarea className="input" rows="3" value={text} onChange={(e) => setText(e.target.value)} placeholder="Escreva algo carinhoso..."></textarea>
      <div className="flex gap-2">
        <button className="btn-primary" onClick={() => { if (text.trim()) { onAdd(text.trim()); setText('') } }}>Enviar</button>
        <button className="btn-secondary" onClick={() => setText('')}>Limpar</button>
      </div>
    </div>
  )
}
