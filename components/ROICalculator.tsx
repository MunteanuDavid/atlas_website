'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calculator, TrendingUp, Clock, DollarSign } from 'lucide-react'

function Slider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  format: (v: number) => string
  onChange: (v: number) => void
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-xs font-medium text-text-secondary">{label}</label>
        <span className="text-sm font-bold text-accent-blue-light">{format(value)}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((value - min) / (max - min)) * 100}%, #1e293b ${((value - min) / (max - min)) * 100}%, #1e293b 100%)`,
          }}
        />
      </div>
    </div>
  )
}

export default function ROICalculator() {
  const [teamSize, setTeamSize] = useState(5)
  const [hourlyRate, setHourlyRate] = useState(50)
  const [hoursWasted, setHoursWasted] = useState(8)
  const [missedLeads, setMissedLeads] = useState(10)

  const results = useMemo(() => {
    const automationRate = 0.65
    const hoursSavedPerPerson = hoursWasted * 4 * automationRate
    const totalHoursSaved = hoursSavedPerPerson * teamSize
    const moneySaved = totalHoursSaved * hourlyRate
    const leadValue = 1200
    const leadsRecovered = Math.round(missedLeads * 0.7)
    const revenueGained = leadsRecovered * leadValue
    const yearlyROI = (moneySaved + revenueGained) * 12
    return { hoursSavedPerPerson, totalHoursSaved, moneySaved, leadsRecovered, revenueGained, yearlyROI }
  }, [teamSize, hourlyRate, hoursWasted, missedLeads])

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

  return (
    <section className="relative py-32 lg:py-40 bg-surface overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue-light text-xs font-medium mb-5">
            <Calculator className="w-3 h-3" />
            ROI Calculator
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter text-text-primary">
            See your potential savings
            <br />
            <span className="gradient-text">before you commit.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inputs */}
          <div className="p-7 rounded-2xl bg-background border border-white/[0.07] space-y-7">
            <h3 className="text-sm font-semibold text-text-primary mb-1">Your business today</h3>

            <Slider
              label="Team size"
              value={teamSize}
              min={1}
              max={50}
              step={1}
              format={(v) => `${v} people`}
              onChange={setTeamSize}
            />
            <Slider
              label="Average hourly rate"
              value={hourlyRate}
              min={20}
              max={250}
              step={5}
              format={(v) => `$${v}/hr`}
              onChange={setHourlyRate}
            />
            <Slider
              label="Hours lost to manual tasks (per person/week)"
              value={hoursWasted}
              min={1}
              max={30}
              step={1}
              format={(v) => `${v} hrs`}
              onChange={setHoursWasted}
            />
            <Slider
              label="Leads not followed up (per month)"
              value={missedLeads}
              min={0}
              max={100}
              step={1}
              format={(v) => `${v} leads`}
              onChange={setMissedLeads}
            />
          </div>

          {/* Results */}
          <div className="space-y-4">
            {[
              {
                icon: Clock,
                label: 'Hours saved per month',
                value: `${Math.round(results.totalHoursSaved)} hrs`,
                sub: `${Math.round(results.hoursSavedPerPerson)} hrs/person`,
                color: '#3b82f6',
              },
              {
                icon: DollarSign,
                label: 'Labour cost saved monthly',
                value: formatCurrency(results.moneySaved),
                sub: 'Returned to strategic work',
                color: '#10b981',
              },
              {
                icon: TrendingUp,
                label: 'Revenue recovered monthly',
                value: formatCurrency(results.revenueGained),
                sub: `${results.leadsRecovered} leads re-engaged`,
                color: '#2d6a4f',
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                layout
                className="p-5 rounded-2xl bg-background border border-white/[0.06] flex items-center gap-4"
                style={{ borderColor: `${item.color}20` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                >
                  <item.icon className="w-4.5 h-4.5" style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-text-muted text-xs mb-0.5">{item.label}</div>
                  <div className="text-text-secondary text-[10px]">{item.sub}</div>
                </div>
                <div className="text-xl font-black" style={{ color: item.color }}>
                  {item.value}
                </div>
              </motion.div>
            ))}

            {/* Total */}
            <div className="p-5 rounded-2xl bg-accent-blue/10 border border-accent-blue/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/5 to-transparent" />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <div className="text-accent-blue-light text-xs font-medium mb-0.5">
                    Estimated yearly ROI
                  </div>
                  <div className="text-text-muted text-[10px]">Labour savings + recovered revenue</div>
                </div>
                <div className="text-2xl font-black text-accent-blue-light">
                  {formatCurrency(results.yearlyROI)}
                </div>
              </div>
            </div>

            <a
              href="/contact"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-accent-blue hover:bg-blue-500 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-accent-blue/20"
            >
              Get your custom ROI report
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #1e40af;
          box-shadow: 0 0 8px rgba(59, 130, 246, 0.4);
        }
        input[type='range']::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #1e40af;
        }
      `}</style>
    </section>
  )
}
