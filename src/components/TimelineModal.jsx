import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const backdrop = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
}

const modalVariants = {
  hidden: { opacity: 0, scale: 0.96, y: -20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 220, damping: 22 } },
}

const slideVariants = {
  hidden: { x: '10%', opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.32 } },
}

export default function TimelineModal({ open, onClose, timeline = [], onAdd, onEdit }) {
  const [view, setView] = useState('menu') // menu | list | edit
  const [editingIndex, setEditingIndex] = useState(null)
  const [form, setForm] = useState({ date: '', title: '', description: '' })

  function openAdd() {
    setForm({ date: '', title: '', description: '' })
    if (onAdd) onAdd({ date: form.date || 'Data', title: form.title || 'Novo', description: form.description || '' })
  }

  function openEditForm(index) {
    setEditingIndex(index)
    const m = timeline[index]
    setForm({ date: m.date, title: m.title, description: m.description })
    setView('edit')
  }

  function saveEdit() {
    if (editingIndex == null) return
    if (onEdit) onEdit(editingIndex, form)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-6" variants={backdrop} initial="hidden" animate="visible" exit="hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div className="relative max-w-2xl w-full"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            style={{ zIndex: 60 }}>
            <div className="glass p-6 rounded-2xl border border-white/6">
              <AnimatePresence mode="wait">
                {view === 'menu' && (
                  <motion.div key="menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                    <h3 className="text-xl font-semibold">O que deseja fazer?</h3>
                    <p className="text-sm text-[#cfd8ff] mt-2">Escolha uma ação para gerenciar sua linha do tempo.</p>
                    <div className="mt-6 flex gap-3">
                      <button className="btn-primary" onClick={() => { setView('add'); setTimeout(() => { openAdd(); onClose(); }, 80) }}>Adicionar novo momento</button>
                      <button className="btn-secondary flex items-center gap-2" onClick={() => setView('list')}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" stroke="#cfd8ff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        Editar existente
                      </button>
                    </div>
                    <div className="mt-4 text-sm text-[#9fbffb66]">Clique fora para fechar</div>
                  </motion.div>
                )}

                {view === 'list' && (
                  <motion.div key="list" initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="grid gap-3 mt-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Escolha um momento para editar</h4>
                      <button className="text-sm text-[#cfd8ff]" onClick={() => setView('menu')}>Voltar</button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {timeline.map((m, i) => (
                        <div key={i} className="p-3 rounded-xl glass border border-white/6 cursor-pointer" onClick={() => openEditForm(i)}>
                          <div className="text-[#7ec3ff] text-sm">{m.date}</div>
                          <div className="font-semibold">{m.title}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {view === 'edit' && (
                  <motion.div key="edit" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 30, opacity: 0 }} className="mt-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Editar momento</h4>
                      <button className="text-sm text-[#cfd8ff]" onClick={() => setView('list')}>Voltar</button>
                    </div>
                    <div className="mt-3 grid gap-3">
                      <input className="input" placeholder="Data" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} />
                      <input className="input" placeholder="Título" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} />
                      <textarea className="input h-28" placeholder="Descrição" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} />
                      <div className="flex gap-3">
                        <button className="btn-primary" onClick={saveEdit}>Salvar</button>
                        <button className="btn-secondary" onClick={() => { setView('list'); setEditingIndex(null); }}>Cancelar</button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
