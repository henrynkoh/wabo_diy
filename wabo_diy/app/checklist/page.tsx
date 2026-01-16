'use client'

import { useState } from 'react'

export default function ChecklistPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const toggleCheck = (id: string) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const categories = [
    {
      title: "1. Life Safety & Fire (The 'Must-Haves')",
      items: [
        { id: "smoke-alarms", text: "Smoke alarms in every sleeping room and central hallway point" },
        { id: "co-alarms", text: "Carbon monoxide alarms on every floor, near sleeping areas" },
        { id: "fire-extinguishers", text: "At least one 2A:10B:C rated extinguisher on each floor, mounted visibly" },
        { id: "no-space-heaters", text: "No portable space heaters in the home (automatic fail)" }
      ]
    },
    {
      title: "2. Egress & Windows",
      items: [
        { id: "clear-opening", text: "Every bedroom window opens easily with at least 5.7 sq ft clear opening (5.0 sq ft if ground floor)" },
        { id: "sill-height", text: "Window sill not more than 44 inches from floor" },
        { id: "bedroom-doors", text: "Bedroom doors at least 32 inches wide (36 inches preferred), no double-cylinder deadbolts" }
      ]
    },
    {
      title: "3. Accessibility & Bathrooms",
      items: [
        { id: "grab-bars", text: "Non-slip grab bars installed in tub/shower and next to toilets" },
        { id: "water-temp", text: "Water heater set so tap water is between 105°F and 120°F (inspector will test)" },
        { id: "ramp", text: "Ramp has 1:12 slope with sturdy handrails if rise exceeds 6 inches" }
      ]
    },
    {
      title: "4. Administrative & Exterior",
      items: [
        { id: "house-numbers", text: "Address numbers clearly visible from street (at least 4 inches high)" },
        { id: "medication-storage", text: "Dedicated, lockable cabinet or room labeled for medication" },
        { id: "resident-records", text: "Lockable file cabinet ready for resident paperwork (HIPAA/privacy compliance)" }
      ]
    }
  ]

  const completedCount = Object.values(checked).filter(Boolean).length
  const totalCount = categories.reduce((sum, cat) => sum + cat.items.length, 0)
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">WABO Pre-Inspection Checklist</h1>
        <p className="text-xl text-gray-600 mb-8">
          Complete this checklist before your City of Longview building inspection
        </p>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Progress</h2>
            <span className="text-2xl font-bold text-blue-700">
              {completedCount} / {totalCount}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-blue-600 h-4 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {progress.toFixed(0)}% Complete
          </p>
        </div>

        <div className="space-y-6">
          {categories.map((category, catIdx) => (
            <div key={catIdx} className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">{category.title}</h2>
              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li key={item.id} className="flex items-start">
                    <input
                      type="checkbox"
                      id={item.id}
                      checked={checked[item.id] || false}
                      onChange={() => toggleCheck(item.id)}
                      className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label
                      htmlFor={item.id}
                      className={`ml-3 text-gray-700 ${
                        checked[item.id] ? 'line-through text-gray-400' : ''
                      }`}
                    >
                      {item.text}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">Expert Tip for Your DIY Walkthrough</h3>
          <p className="text-gray-700">
            When the inspector arrives, have your Permit Number and a printed copy of your Floor Plan 
            ready on the kitchen table. Inspectors appreciate it when the homeowner is organized and 
            has the "Section 1-4" of the WABO checklist already filled out and signed.
          </p>
        </div>
      </div>
    </div>
  )
}

