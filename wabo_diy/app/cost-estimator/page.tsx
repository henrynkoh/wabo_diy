export default function CostEstimatorPage() {
  const costBreakdown = [
    {
      category: "City Permits & Fees",
      description: "Plan review and permit issuance fees",
      cost: "$500 - $700",
      timeline: "2-4 Weeks",
      details: [
        "Building Permit Application fee",
        "Plan Review fee (based on ~$10k valuation)",
        "Change of Use processing fee"
      ]
    },
    {
      category: "Bedroom 6 Partition & Door",
      description: "Create 6th bedroom from primary suite",
      cost: "$1,200 - $1,500",
      timeline: "1 Week",
      details: [
        "2×4 wood studs at 16\" O.C.",
        "5/8\" Type-X fire-rated drywall",
        "R-13 insulation (sound/fire)",
        "36\" solid core door with lever handle",
        "Electrical outlet installation",
        "Mud, tape, and paint"
      ]
    },
    {
      category: "ADA Ramp (Pressure Treated)",
      description: "1:12 slope ramp with landings and handrails",
      cost: "$2,500 - $3,500",
      timeline: "1-2 Weeks",
      details: [
        "Pressure-treated lumber",
        "Concrete footings",
        "5'×5' level landings (top & bottom)",
        "Continuous handrails (both sides)",
        "4\" toe-rail/curb",
        "Non-slip surface material"
      ]
    },
    {
      category: "Interconnected Alarms & Lever Hardware",
      description: "Life safety systems and accessibility hardware",
      cost: "$1,000 - $1,200",
      timeline: "3 Days",
      details: [
        "10 wireless-interconnected Smoke/CO alarms",
        "2 fire extinguishers (2A:10B:C rated)",
        "Lever handles for all doors (replace round knobs)",
        "Mounting hardware and batteries"
      ]
    },
    {
      category: "Grab Bars & Water Calibration",
      description: "Bathroom safety and water temperature control",
      cost: "$600 - $800",
      timeline: "2 Days",
      details: [
        "4-5 stainless steel grab bars (toilets & showers)",
        "Wall stud mounting hardware",
        "Thermostatic mixing valve for water heater",
        "Water temperature testing equipment"
      ]
    }
  ]

  const totalMin = 5800
  const totalMax = 7700

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">Phase 1 Cost Estimator</h1>
        <p className="text-xl text-gray-600 mb-8">
          Detailed construction cost breakdown for WABO-ready building compliance
        </p>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Total Estimated Cost</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm opacity-90 mb-1">Minimum Estimate</p>
              <p className="text-4xl font-bold">${totalMin.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm opacity-90 mb-1">Maximum Estimate</p>
              <p className="text-4xl font-bold">${totalMax.toLocaleString()}</p>
            </div>
          </div>
          <p className="text-sm mt-4 opacity-90">
            * Assumes DIY labor with professional materials. Costs may vary based on local material prices and specific property requirements.
          </p>
        </div>

        <div className="space-y-6">
          {costBreakdown.map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">{item.category}</h2>
                  <p className="text-gray-600 mb-3">{item.description}</p>
                </div>
                <div className="md:ml-4 md:text-right">
                  <div className="bg-blue-100 px-4 py-2 rounded mb-2">
                    <p className="text-sm text-gray-600">Cost</p>
                    <p className="text-2xl font-bold text-blue-700">{item.cost}</p>
                  </div>
                  <div className="bg-green-100 px-4 py-2 rounded">
                    <p className="text-sm text-gray-600">Timeline</p>
                    <p className="text-lg font-bold text-green-700">{item.timeline}</p>
                  </div>
                </div>
              </div>

              <h3 className="font-semibold text-lg mb-2">Includes:</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {item.details.map((detail, detailIdx) => (
                  <li key={detailIdx}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">Cost-Saving Tips for DIY Investors</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>Bulk Purchasing:</strong> Buy materials in bulk when possible (lumber, drywall, hardware)</li>
            <li><strong>Seasonal Timing:</strong> Schedule ramp construction during dry season to avoid weather delays</li>
            <li><strong>Tool Rental:</strong> Rent specialized tools (nail guns, saws) instead of purchasing</li>
            <li><strong>Permit Timing:</strong> Submit permit application early to avoid rush fees</li>
            <li><strong>Professional Help:</strong> Only hire licensed professionals for electrical work (required by code)</li>
          </ul>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">What's NOT Included in Phase 1</h3>
          <p className="text-gray-700 mb-2">
            These items are the responsibility of the incoming provider (Phase 2):
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>DSHS Licensing fees ($450 per bed = $2,700 annually)</li>
            <li>Double-locking medication cabinet</li>
            <li>Resident furniture (beds, wardrobes, common area seating)</li>
            <li>Operational documentation (care plans, evacuation plans)</li>
            <li>Staff hiring and training</li>
            <li>Liability insurance (provider responsibility)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

