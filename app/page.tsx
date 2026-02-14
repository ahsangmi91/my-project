'use client'

import { FormEvent, useMemo, useState } from 'react'

type Medicine = {
  name: string
  indication: string
  doseMgPerKg: number
  maxDailyDoseMg: number
}

type Formula = {
  name: string
  ageGroup: string
  kcalPer100Ml: number
  note: string
}

const medicines: Medicine[] = [
  { name: 'Paracetamol', indication: 'Fever / mild pain', doseMgPerKg: 15, maxDailyDoseMg: 4000 },
  { name: 'Ibuprofen', indication: 'Fever / inflammation', doseMgPerKg: 10, maxDailyDoseMg: 2400 },
  { name: 'Amoxicillin', indication: 'Bacterial infections', doseMgPerKg: 25, maxDailyDoseMg: 1750 },
]

const formulas: Formula[] = [
  { name: 'Standard Infant Formula', ageGroup: '0-6 months', kcalPer100Ml: 67, note: 'First-line for healthy term infants.' },
  { name: 'Follow-on Formula', ageGroup: '6-12 months', kcalPer100Ml: 68, note: 'Use with complementary feeding.' },
  { name: 'High-Calorie Formula', ageGroup: 'Any (clinical indication)', kcalPer100Ml: 100, note: 'For faltering growth under specialist guidance.' },
]

export default function Home() {
  const [weightKg, setWeightKg] = useState(12)
  const [selectedMedicine, setSelectedMedicine] = useState(medicines[0].name)
  const [formulaQuery, setFormulaQuery] = useState('')

  const medicine = useMemo(
    () => medicines.find((item) => item.name === selectedMedicine) ?? medicines[0],
    [selectedMedicine],
  )

  const singleDoseMg = Math.round(weightKg * medicine.doseMgPerKg)

  const matchingFormulas = formulas.filter((item) => {
    if (!formulaQuery.trim()) {
      return true
    }

    const query = formulaQuery.toLowerCase()
    return item.name.toLowerCase().includes(query) || item.ageGroup.toLowerCase().includes(query)
  })

  const handleWeightSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900 md:p-10">
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">PediaAssist (MERN Starter)</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">Day-to-day pediatric clinical helper</h1>
          <p className="mt-3 text-slate-600">
            MVP dashboard for medicine lookup, quick dose calculations, and infant formula reference. Always verify with
            your local protocol before prescribing.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold">Medicine dose helper</h2>
            <p className="mt-2 text-sm text-slate-600">Weight-based estimate for common pediatric medications.</p>

            <form onSubmit={handleWeightSubmit} className="mt-4 space-y-4">
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Patient weight (kg)</span>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={weightKg}
                  onChange={(event) => setWeightKg(Number(event.target.value))}
                  className="w-full rounded-md border border-slate-300 px-3 py-2"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium">Medicine</span>
                <select
                  value={selectedMedicine}
                  onChange={(event) => setSelectedMedicine(event.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2"
                >
                  {medicines.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            </form>

            <div className="mt-5 rounded-lg bg-blue-50 p-4">
              <p className="text-sm text-blue-900">{medicine.indication}</p>
              <p className="mt-2 text-lg font-semibold">
                Estimated single dose: {Number.isFinite(singleDoseMg) ? singleDoseMg : 0} mg
              </p>
              <p className="text-sm text-slate-600">Max daily dose: {medicine.maxDailyDoseMg} mg</p>
            </div>
          </article>

          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold">Formula finder</h2>
            <p className="mt-2 text-sm text-slate-600">Search infant feeding options by name or age group.</p>

            <input
              type="search"
              placeholder="Try: 0-6 months"
              value={formulaQuery}
              onChange={(event) => setFormulaQuery(event.target.value)}
              className="mt-4 w-full rounded-md border border-slate-300 px-3 py-2"
            />

            <ul className="mt-4 space-y-3">
              {matchingFormulas.map((item) => (
                <li key={item.name} className="rounded-lg border border-slate-200 p-3">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-600">Age: {item.ageGroup}</p>
                  <p className="text-sm text-slate-600">{item.kcalPer100Ml} kcal / 100 ml</p>
                  <p className="mt-1 text-sm text-slate-700">{item.note}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  )
}
