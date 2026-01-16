export default function GuidePage() {
  const steps = [
    {
      step: 1,
      title: "City Permit Submittal & Plan Review",
      duration: "2-4 Weeks",
      cost: "$500 - $700",
      actions: [
        "Submit 2D Floor Plan, Site Plan, and 'Scope of Work' to Longview Permit Center",
        "Apply for Change of Use or Building Alteration (BLDRA)",
        "Wait for city review and approval"
      ],
      details: "You are applying for a Change of Use or Building Alteration (BLDRA). Plan review fees are based on a ~$10k valuation."
    },
    {
      step: 2,
      title: "Interior Partitioning (The Primary Suite Split)",
      duration: "1 Week",
      cost: "$1,200 - $1,500",
      actions: [
        "Build 10-foot long non-load-bearing wall to create 6th bedroom",
        "Use 2×4 studs, R-13 insulation (for sound/fire), and 5/8\" Type-X drywall (fire-rated)",
        "Install 36\" solid core door with lever handle",
        "Add electrical outlet to new wall section"
      ],
      details: "Frame the wall, install drywall, mud, tape, and paint. Ensure new room meets 80 sq ft minimum usable space."
    },
    {
      step: 3,
      title: "ADA Ramp Installation",
      duration: "1-2 Weeks",
      cost: "$2,500 - $3,500",
      actions: [
        "Measure vertical rise from ground to door threshold",
        "Calculate ramp length (1\" rise = 12\" run)",
        "Build 5'×5' level landing at top and bottom",
        "Install continuous handrails on both sides (34-38\" height)",
        "Add 4\" toe-rail/curb on all open edges"
      ],
      details: "For standard 15\" rise, you need 15-foot ramp. Use pressure-treated wood with concrete footings."
    },
    {
      step: 4,
      title: "Life Safety Systems (The 'WABO Special')",
      duration: "1-2 Days",
      cost: "$1,000 - $1,200",
      actions: [
        "Purchase 10 wireless-interconnected Smoke/CO units",
        "Install one smoke alarm inside every bedroom (6 units)",
        "Install combination Smoke/CO alarms in hallways (2 units)",
        "Install alarms in common areas and garage (2 units)",
        "Mount one 2A:10B:C fire extinguisher in kitchen and one in garage"
      ],
      details: "High-quality 10-year sealed battery units recommended to avoid wiring. All must trigger simultaneously."
    },
    {
      step: 5,
      title: "Plumbing & Water Calibration",
      duration: "1-2 Days",
      cost: "$600 - $800",
      actions: [
        "Install stainless steel grab bars in both resident bathrooms",
        "Mount grab bars directly into wall studs (not drywall)",
        "Install thermostatic mixing valve at water heater",
        "Test and calibrate water temperature to 110°F (105-120°F range)",
        "Replace all round doorknobs with lever handles throughout house"
      ],
      details: "Grab bars must support 250 lbs of force. Ensure 30\"×48\" clear floor space in front of toilets."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">Step-by-Step Implementation Guide</h1>
        <p className="text-xl text-gray-600 mb-8">
          Complete Phase 1 WABO-Ready Construction Timeline & Instructions
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold text-lg mb-2">Total Estimated Duration</h3>
              <p className="text-3xl font-bold text-blue-700">6-10 Weeks</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Total Estimated Cost</h3>
              <p className="text-3xl font-bold text-blue-700">$5,800 - $7,700</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {steps.map((step) => (
            <div key={step.step} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
                      {step.step}
                    </span>
                    <h2 className="text-2xl font-bold">{step.title}</h2>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-green-100 px-3 py-1 rounded mb-2">
                    <span className="text-sm text-gray-600">Duration:</span>
                    <p className="font-bold text-green-700">{step.duration}</p>
                  </div>
                  <div className="bg-blue-100 px-3 py-1 rounded">
                    <span className="text-sm text-gray-600">Cost:</span>
                    <p className="font-bold text-blue-700">{step.cost}</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-4 italic">{step.details}</p>

              <h3 className="font-semibold text-lg mb-2">Actions Required:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {step.actions.map((action, idx) => (
                  <li key={idx}>{action}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">Critical Guidelines for Passing WABO Inspection</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>Don't skip the landing:</strong> The 5'×5' level platform at the top of the ramp is a common fail point. If the door swings out, the resident needs a flat place to sit while they pull the door.</li>
            <li><strong>Window Height:</strong> Ensure no furniture is under the egress windows. The 44" sill height is measured from the floor. If you add a "step" or a box to reach the window, it is an automatic fail.</li>
            <li><strong>The "Key" Rule:</strong> No resident bedroom door can have a lock that requires a key to open from the inside. Use "privacy" locks (push button or thumb turn) only.</li>
            <li><strong>Lever Handles:</strong> Replace every round doorknob in the house with a lever handle. This is an easy DIY task that saves you from a correction notice.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

