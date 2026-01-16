export default function BlueprintPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Phase 1 Construction Blueprint</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Objective</h2>
          <p className="text-gray-700 mb-4">
            Pass the City of Longview Building Inspection and obtain the signed AFH Local Building 
            Inspection Checklist (DSHS Form 15-604, Sections 5-9).
          </p>
        </div>

        <div className="space-y-8">
          <Section
            title="1. Structural Specifications: The 6th Bedroom Partition"
            items={[
              {
                label: "Framing",
                value: "2×4 Wood studs at 16\" on center"
              },
              {
                label: "Drywall",
                value: "5/8\" Type-X Fire-Rated board (recommended for commercial-grade durability)"
              },
              {
                label: "Door Requirement",
                value: "Minimum 32-inch clear width (use 36\" door to ensure compliance). Door must be side-hinged."
              },
              {
                label: "Hardware",
                value: "Lever-style handles only. Any round doorknobs on bedrooms, bathrooms, or closets are a failure under WABO/ADA."
              },
              {
                label: "Closets",
                value: "Must be readily openable from the inside."
              }
            ]}
          />

          <Section
            title="2. Accessibility Specs: The ADA Entrance Ramp"
            items={[
              {
                label: "Slope",
                value: "Must be 1:12 (1\" vertical rise = 12\" of horizontal run). No exceptions for AFHs."
              },
              {
                label: "Landing",
                value: "A level 5'×5' platform is required at both the top (entry) and bottom."
              },
              {
                label: "Handrails",
                value: "Grippable rails (circular or profile) mounted between 34\" and 38\" high on both sides."
              },
              {
                label: "Toe-Rail",
                value: "A 4\" high curb or rail along all open edges of the ramp."
              },
              {
                label: "Width",
                value: "Minimum 36 inches clear width between handrails."
              }
            ]}
          />

          <Section
            title="3. Life Safety: Interconnected Alarm System"
            items={[
              {
                label: "Standard",
                value: "All alarms must be interconnected (when one sounds, all sound at 85 dB)."
              },
              {
                label: "Installation",
                value: "One smoke alarm inside every resident bedroom (6 units), one combination Smoke/CO alarm in hallway outside sleeping areas (2 units), one alarm on every level (2 units). Total: 10 units."
              },
              {
                label: "Power",
                value: "Hardwired is preferred, but 10-year sealed wireless-interconnect battery units are acceptable for existing home conversions."
              }
            ]}
          />

          <Section
            title="4. Plumbing & Sanitation: The 'Liability Protection' Zone"
            items={[
              {
                label: "Water Temperature",
                value: "Install a thermostatic mixing valve at the water heater. Pre-set and test to ensure between 105°F and 120°F."
              },
              {
                label: "Grab Bars - Toilets",
                value: "Horizontal bars on both the rear and side walls. Stainless steel bars bolted directly into wall studs."
              },
              {
                label: "Grab Bars - Showers",
                value: "Vertical bar at entry; horizontal bars at head, foot, and back walls."
              },
              {
                label: "Clearance",
                value: "Resident shower stalls must be a minimum of 30\"×48\"."
              }
            ]}
          />

          <Section
            title="5. Egress: The 5.7 Rule"
            items={[
              {
                label: "Clear Opening",
                value: "Every bedroom window must provide 5.7 sq ft of net clear opening (5.0 sq ft if at grade)."
              },
              {
                label: "Sill Height",
                value: "The bottom of the opening must be ≤44\" from the floor."
              },
              {
                label: "Operation",
                value: "Residents must be able to open the window without a key or special tool."
              }
            ]}
          />
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">Investor Tip</h3>
          <p className="text-gray-700">
            Since your windows are 2022, they likely meet egress requirements, but measure the actual 
            opening (with the sash up/open) to confirm.
          </p>
        </div>
      </div>
    </div>
  )
}

function Section({ title, items }: { title: string; items: Array<{ label: string; value: string }> }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <dl className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx}>
            <dt className="font-semibold text-gray-900 mb-1">{item.label}:</dt>
            <dd className="text-gray-700 ml-4">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

