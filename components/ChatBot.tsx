'use client'

import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'

interface Message {
  id: number
  role: 'bot' | 'user'
  text: string
  options?: string[]
}

type Stage = 'greeting' | 'ask_business' | 'ask_team' | 'ask_problem' | 'qualify' | 'cta' | 'open'

const flow: Record<Stage, Omit<Message, 'id'>> = {
  greeting: {
    role: 'bot',
    text: "Hi. I'm Atlas AI. What brings you here?",
    options: ['Learn about the service', "See if we're a fit", 'Just looking'],
  },
  ask_business: {
    role: 'bot',
    text: 'What kind of business?',
    options: ['Agency / Marketing', 'Consulting', 'SaaS', 'Other'],
  },
  ask_team: {
    role: 'bot',
    text: 'Team size?',
    options: ['1–5', '6–20', '21–50', '50+'],
  },
  ask_problem: {
    role: 'bot',
    text: 'Biggest pain right now?',
    options: ['Too much manual work', 'Leads going cold', 'Slow reporting', 'All of it'],
  },
  qualify: {
    role: 'bot',
    text: "That's exactly where we work. A 15-min call usually identifies 3+ things we can automate for you.",
    options: ['Book the call', 'Tell me more'],
  },
  cta: {
    role: 'bot',
    text: 'Free, 15 minutes. We come prepared with ideas specific to your business.',
    options: ['Book a call →'],
  },
  open: {
    role: 'bot',
    text: 'What else do you want to know?',
  },
}

function isRomanian(text: string): boolean {
  return /[ăâîșțĂÂÎȘȚ]/.test(text) ||
    /\b(buna|salut|cat|cati|care|cum|cand|pret|servicii|echipa|ajutor|vreau|aveti|faceti|puteti|suntem|sunt|este|asta|acum|daca|unde|pentru|si|sau|cu|de|la|ce|nu|da|ok)\b/.test(text)
}

const RESPONSES: Array<{ patterns: string[]; reply: string; replyRo: string }> = [
  {
    patterns: ['portfolio', 'client', 'case stud', 'example', 'proof', 'past work', 'reference', 'lucrat', 'client', 'portofoliu', 'exemple'],
    reply: "We've worked with B2B companies to automate their operations and scale without hiring. Check out our Case Studies page for real results — or book a call and we'll walk you through relevant examples for your industry.",
    replyRo: "Am lucrat cu companii B2B pentru a le automatiza operațiunile și a scala fără angajări. Vezi pagina noastră de Case Studies pentru rezultate concrete — sau rezervă un apel și îți prezentăm exemple relevante pentru industria ta.",
  },
  {
    patterns: ['price', 'pric', 'cost', 'how much', 'rate', 'fee', 'charge', 'budget', 'pret', 'cost', 'cat costa', 'tarif', 'buget'],
    reply: "Pricing depends on the scope of automation needed. Most clients see ROI within the first 60 days. Book a free 15-min call and we'll give you a straight answer based on your situation.",
    replyRo: "Prețul depinde de complexitatea automatizărilor necesare. Majoritatea clienților văd ROI în primele 60 de zile. Rezervă un apel gratuit de 15 min și îți dăm un răspuns clar bazat pe situația ta.",
  },
  {
    patterns: ['what do you', 'service', 'offer', 'automat', 'what can', 'help with', 'build', 'servicii', 'ce faceti', 'ce ofera', 'ajuta'],
    reply: "We build custom AI systems that replace repetitive work — lead follow-up, data processing, reporting, client onboarding, and more. All done without adding headcount.",
    replyRo: "Construim sisteme AI personalizate care înlocuiesc munca repetitivă — follow-up leaduri, procesare date, raportare, onboarding clienți și altele. Totul fără să angajezi oameni noi.",
  },
  {
    patterns: ['how long', 'timeline', 'how soon', 'delivery', 'when ready', 'week', 'days', 'timp', 'cat timp', 'cand', 'termen', 'saptamani'],
    reply: "Most systems are live within 2–4 weeks depending on complexity. We move fast.",
    replyRo: "Majoritatea sistemelor sunt live în 2–4 săptămâni, în funcție de complexitate. Lucrăm rapid.",
  },
  {
    patterns: ['who are', 'about you', 'about atlas', 'company', 'team', 'who is', 'founded', 'cine esti', 'despre', 'echipa', 'companie'],
    reply: "Atlas Scales is a B2B AI agency. We help businesses scale smarter by replacing busywork with intelligent automation. Based on results, not retainers.",
    replyRo: "Atlas Scales este o agenție AI B2B. Ajutăm companiile să scaleze mai inteligent prin înlocuirea muncii repetitive cu automatizare AI. Lucrăm pe bază de rezultate, nu retainere.",
  },
  {
    patterns: ['instagram', 'social', '@atlas', 'follow', 'social media', 'linkedin', 'urmari', 'retele'],
    reply: "Find us @atlascales on Instagram. We post about AI automation, business systems, and behind the scenes.",
    replyRo: "Ne găsești @atlascales pe Instagram. Postăm despre automatizare AI, sisteme de business și culise.",
  },
  {
    patterns: ['result', 'roi', 'return', 'save', 'impact', 'outcome', 'benefit', 'rezultat', 'economisit', 'beneficiu', 'impact'],
    reply: "Clients typically save 40+ hours per month and see measurable results within 30 days of going live.",
    replyRo: "Clienții economisesc de obicei 40+ ore pe lună și văd rezultate măsurabile în primele 30 de zile de la lansare.",
  },
  {
    patterns: ['how', 'process', 'step', 'method', 'cum', 'proces', 'pasi', 'functioneaza'],
    reply: "We audit your business, identify what can be automated, build the systems, and monitor them. From first call to live system in 4–6 weeks.",
    replyRo: "Facem un audit al afacerii tale, identificăm ce poate fi automatizat, construim sistemele și le monitorizăm. De la primul apel la sistem live în 4–6 săptămâni.",
  },
]

function getBotReply(input: string): string {
  const l = input.toLowerCase()
  const ro = isRomanian(l)
  for (const { patterns, reply, replyRo } of RESPONSES) {
    if (patterns.some((p) => l.includes(p))) return ro ? replyRo : reply
  }
  return ro
    ? "Bună întrebare — echipa noastră poate răspunde direct. Rezervă un apel gratuit de 15 min: atlasscales.com/contact"
    : "Great question — our team can answer that properly. Book a free 15-min call: atlasscales.com/contact"
}

function TypingIndicator() {
  return (
    <div
      className="flex gap-1 px-3.5 py-3 w-fit"
      style={{
        background: '#0f0f0f',
        borderLeft: '2px solid rgba(201,168,76,0.3)',
      }}
    >
      {['—', '—', '—'].map((dash, i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
          style={{ color: '#C9A84C', fontSize: '12px', lineHeight: 1 }}
        >
          {dash}
        </motion.span>
      ))}
    </div>
  )
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [stage, setStage] = useState<Stage>('greeting')
  const [messages, setMessages] = useState<Message[]>([{ ...flow.greeting, id: 0 }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [showLabel, setShowLabel] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    const showTimer = setTimeout(() => setShowLabel(true), 3000)
    const hideTimer = setTimeout(() => setShowLabel(false), 8000)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  const addBot = (msg: Omit<Message, 'id'>, delay = 500) => {
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((p) => [...p, { ...msg, id: Date.now() }])
    }, delay)
  }

  const nextStage: Record<Stage, Stage> = {
    greeting: 'ask_business',
    ask_business: 'ask_team',
    ask_team: 'ask_problem',
    ask_problem: 'qualify',
    qualify: 'cta',
    cta: 'open',
    open: 'open',
  }

  const handleOption = (opt: string) => {
    if (opt === 'Book a call →' || opt === 'Book the call') {
      window.open('/contact', '_blank')
      return
    }
    setMessages((p) => [...p, { id: Date.now(), role: 'user', text: opt }])
    const next = nextStage[stage]
    setStage(next)
    addBot(flow[next])
  }

  const handleSend = () => {
    if (!input.trim()) return
    const val = input.trim()
    setInput('')
    setMessages((p) => [...p, { id: Date.now(), role: 'user', text: val }])
    addBot({ role: 'bot', text: getBotReply(val) })
  }

  return (
    <>
      {/* "Chat with us" label */}
      <AnimatePresence>
        {showLabel && !open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: '108px',
              right: '16px',
              zIndex: 50,
              padding: '6px 14px',
              background: 'rgba(0,0,0,0.92)',
              border: '1px solid rgba(201,168,76,0.3)',
              borderRadius: '20px',
              fontSize: '11px',
              fontFamily: 'var(--font-body)',
              color: '#C9A84C',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              letterSpacing: '0.04em',
            }}
          >
            Chat with us
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button wrapper */}
      <div
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '16px',
          zIndex: 50,
          width: '64px',
          height: '64px',
        }}
      >
        {/* Sonar ping ring */}
        {!open && (
          <motion.span
            animate={{ scale: [1, 1.8], opacity: [0.8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: '2px solid rgba(201,168,76,0.7)',
              pointerEvents: 'none',
            }}
          />
        )}

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Chat"
          style={{
            position: 'relative',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#C9A84C',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 20px rgba(201,168,76,0.6), 0 4px 24px rgba(0,0,0,0.4)',
          }}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X style={{ width: 22, height: 22, color: '#000000' }} />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 2H4C2.9 2 2 2.9 2 4V16C2 17.1 2.9 18 4 18H8L12 22L16 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z"
                    fill="white"
                    fillOpacity="0.92"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 100%)' }}
            animate={{ clipPath: 'inset(0 0 0 0)' }}
            exit={{ clipPath: 'inset(100% 0 0 100%)' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            style={{
              position: 'fixed',
              bottom: '104px',
              right: '16px',
              zIndex: 50,
              width: 'min(320px, calc(100vw - 32px))',
              height: '460px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              background: 'rgba(0,0,0,0.9)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: '2px',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                borderBottom: '1px solid rgba(201,168,76,0.1)',
              }}
            >
              <img src="/logo.svg" alt="" width={28} height={28} style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontFamily: 'var(--font-display)',
                    color: '#F5F5F0',
                    fontWeight: 400,
                  }}
                >
                  Atlas AI
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#C9A84C',
                      display: 'inline-block',
                      animation: 'chat-pulse 2s ease-in-out infinite',
                    }}
                  />
                  <span
                    style={{
                      fontSize: '10px',
                      fontFamily: 'var(--font-body)',
                      color: '#444440',
                    }}
                  >
                    Online
                  </span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              className="no-scrollbar"
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div style={{ maxWidth: '88%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div
                      style={
                        msg.role === 'user'
                          ? {
                              padding: '10px 14px',
                              borderRadius: '14px 14px 4px 14px',
                              fontSize: '12px',
                              lineHeight: 1.5,
                              background: 'rgba(201,168,76,0.15)',
                              border: '1px solid rgba(201,168,76,0.2)',
                              color: '#F5F5F0',
                              fontFamily: 'var(--font-body)',
                            }
                          : {
                              padding: '10px 14px',
                              borderRadius: '0',
                              fontSize: '12px',
                              lineHeight: 1.5,
                              background: '#0f0f0f',
                              borderLeft: '2px solid rgba(201,168,76,0.3)',
                              color: '#999990',
                              fontFamily: 'var(--font-body)',
                            }
                      }
                    >
                      {msg.text}
                    </div>
                    {msg.options && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {msg.options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => handleOption(opt)}
                            style={{
                              padding: '6px 12px',
                              fontSize: '11px',
                              fontWeight: 500,
                              fontFamily: 'var(--font-body)',
                              background: 'rgba(201,168,76,0.06)',
                              border: '1px solid rgba(201,168,76,0.15)',
                              color: '#C9A84C',
                              borderRadius: '2px',
                              cursor: 'pointer',
                              transition: 'background 0.15s ease',
                            }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
              style={{
                padding: '12px',
                borderTop: '1px solid rgba(201,168,76,0.1)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  borderBottom: '1px solid rgba(201,168,76,0.3)',
                  padding: '8px 0',
                }}
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask anything..."
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    fontSize: '12px',
                    fontFamily: 'var(--font-body)',
                    color: '#F5F5F0',
                  }}
                />
                <button
                  onClick={handleSend}
                  style={{
                    flexShrink: 0,
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#C9A84C',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <ArrowRight style={{ width: 14, height: 14 }} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
