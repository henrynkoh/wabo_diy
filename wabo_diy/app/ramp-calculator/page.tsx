'use client'

import { useState } from 'react'

export default function RampCalculatorPage() {
  const [rise, setRise] = useState<number>(15)
  const [hasLandings, setHasLandings] = useState(true)

  // Calculate ramp length: 1" rise = 12" run
  const rampLength = rise * 12 // in inches
  const rampLengthFeet = rampLength / 12

  // Landing size
  const landingSize = 5 // 5 feet

  // Total footprint
  const totalFootprint = rampLengthFeet + (hasLandings ? landingSize * 2 : 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">ADA Ramp Calculator</h1>
        <p className="text-xl text-gray-600 mb-8">
          Calculate the exact dimensions for your 1:12 slope ADA-compliant ramp
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Input Parameters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Vertical Rise (inches)
                </label>
                <input
                  type="number"
                  value={rise}
                  onChange={(e) => setRise(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                  max="30"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Measure from ground to top of door threshold
                </p>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="landings"
                  checked={hasLandings}
                  onChange={(e) => setHasLandings(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="landings" className="ml-2 text-gray-700">
                  Include 5'×5' landings at top and bottom
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Calculated Dimensions</h2>
            
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded">
                <div className="text-sm text-gray-600 mb-1">Ramp Length</div>
                <div className="text-3xl font-bold text-blue-700">
                  {rampLengthFeet.toFixed(1)} feet
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  ({rampLength.toFixed(0)} inches)
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded">
                <div className="text-sm text-gray-600 mb-1">Total Footprint</div>
                <div className="text-3xl font-bold text-green-700">
                  {totalFootprint.toFixed(1)} feet
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Including landings
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded">
                <div className="text-sm text-gray-600 mb-1">Slope Ratio</div>
                <div className="text-2xl font-bold text-yellow-700">
                  1:12
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  (1" rise = 12" run)
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold mb-4">Construction Standards</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Required Specifications</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Width:</strong> Minimum 36 inches clear width between handrails</li>
                <li><strong>Handrails:</strong> Required on both sides if ramp is longer than 6 feet</li>
                <li><strong>Handrail Height:</strong> 34" to 38" from ramp surface</li>
                <li><strong>Edge Protection:</strong> 4-inch high curb or toe-rail on all open edges</li>
                <li><strong>Landings:</strong> 5'×5' level platform at top and bottom</li>
                <li><strong>Intermediate Landing:</strong> Required if ramp exceeds 30 feet</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Material Recommendations</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Pressure-treated wood for durability</li>
                <li>Concrete footings for stability</li>
                <li>Non-slip surface (grip tape or textured material)</li>
                <li>Grippable handrails (1¼" to 2" diameter)</li>
                <li>Weather-resistant hardware</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">Important Notes</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>The 1:12 slope ratio is <strong>mandatory</strong> with no exceptions for AFHs in Washington State (IRC R330.9)</li>
            <li>If your door swings outward, ensure the top landing provides enough space for a wheelchair to sit while opening the door</li>
            <li>All measurements must be verified by the city inspector during final inspection</li>
            <li>Consider local weather conditions - ensure proper drainage and non-slip surface for wet conditions</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

