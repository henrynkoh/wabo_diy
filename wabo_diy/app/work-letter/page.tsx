export default function WorkLetterPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">Landlord's AFH Work Letter</h1>
        <p className="text-xl text-gray-600 mb-8">
          Formal construction blueprint for lease agreements - Phase 1 Completion Certificate
        </p>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">Property Address:</p>
            <p className="text-lg font-semibold">[Insert Longview Address]</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Permit Reference:</p>
            <p className="text-lg font-semibold">Building Alteration / Change of Use (IRC R330 Compliance)</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-gray-700 mb-6">
            This document certifies that the Landlord has performed the following "Core & Shell" AFH 
            conversions to meet WABO (Washington Association of Building Officials) standards.
          </p>

          <Section
            title="I. Structural & Room Conversions"
            items={[
              {
                heading: "Bedroom #6 Creation",
                description: "Constructed a permanent, non-load-bearing partition wall dividing the former primary suite.",
                specs: [
                  "2×4 wood studs at 16\" O.C.",
                  "5/8\" Type-X fire-rated drywall",
                  "Taped, mudded, and painted"
                ]
              },
              {
                heading: "Door",
                description: "36\"×80\" solid core door with a 32\" clear opening.",
                specs: []
              },
              {
                heading: "Hardware",
                description: "Replaced all interior door handles (including closets) with lever-style hardware (No round knobs).",
                specs: []
              }
            ]}
          />

          <Section
            title="II. ADA & Accessibility (Exterior/Interior)"
            items={[
              {
                heading: "Main Entry Ramp",
                description: "Permanent wood/concrete ramp with strict 1:12 slope.",
                specs: [
                  "36\" clear width between handrails",
                  "5'×5' level landing at the top (entry) and bottom",
                  "Continuous handrails at 36\" height",
                  "4\" toe-kick/curb on all open sides"
                ]
              },
              {
                heading: "Interior Clearance",
                description: "Main hallway maintains a minimum 48\" clear width for wheelchair passage.",
                specs: []
              }
            ]}
          />

          <Section
            title="III. Life Safety Systems (WABO-Interconnect)"
            items={[
              {
                heading: "Interconnected Alarms",
                description: "Installed a total of 10 wirelessly interconnected units.",
                specs: [
                  "Inside every bedroom (6)",
                  "Central hallways (2)",
                  "Common living areas (2)",
                  "All units trigger simultaneously if one detects smoke or CO"
                ]
              },
              {
                heading: "Fire Extinguishers",
                description: "Mounted one 2A:10B:C fire extinguisher in the kitchen area and one in the garage.",
                specs: []
              }
            ]}
          />

          <Section
            title="IV. Plumbing & Sanitation"
            items={[
              {
                heading: "Water Temperature Control",
                description: "Installed a thermostatic mixing valve at the water heater.",
                specs: [
                  "Pre-set and tested to deliver tap water between 105°F and 120°F"
                ]
              },
              {
                heading: "Grab Bars",
                description: "Professionally installed stainless steel grab bars into wall studs:",
                specs: [
                  "Toilets: Dual bars (sidewall and rear)",
                  "Showers: Two vertical and two horizontal bars per resident bathroom"
                ]
              }
            ]}
          />
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded">
          <h2 className="text-2xl font-bold mb-4">Phase 2 Hand-Off: Tenant's Operational Responsibilities</h2>
          <p className="text-gray-700 mb-4">
            To ensure your 10-year lease is secure, the contract should state that the Tenant (Provider) 
            is solely responsible for the following to obtain their DSHS license:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>DSHS Licensing Fees:</strong> Payment of the $450 per bed annual state fee</li>
            <li><strong>Specialty Equipment:</strong> Purchase of the double-locking medication cabinet and resident file locks</li>
            <li><strong>Furniture:</strong> Providing beds, wardrobes (if closets aren't used), and common area seating for 6 residents</li>
            <li><strong>Operational Documentation:</strong> Creating the Succession Plan, Emergency Evacuation Plan, and Negotiated Care Plans</li>
            <li><strong>Staffing:</strong> Hiring, background checks, and training of all caregivers</li>
          </ul>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
          <h2 className="text-2xl font-bold mb-4">Investor's Final Checklist for Longview Building Dept.</h2>
          <p className="text-gray-700 mb-4">
            When you go to Longview City Hall to close out Phase 1, bring these:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Completed Section 5 of the AFH Local Building Inspection Checklist for the inspector to sign</li>
            <li>Final Electrical Sign-off (if you added outlets to the new wall)</li>
            <li>The Signed "Certificate of Occupancy" (This is the document you show potential tenants to prove the house is ready for business)</li>
          </ul>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">10-Year Lease Strategy</h2>
          <p className="text-gray-700 mb-4">
            To protect your investment, your lease agreement should clearly state:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>Maintenance:</strong> The Provider is responsible for all "Operational Maintenance" (alarm batteries, grab bar tightness, ramp staining)</li>
            <li><strong>Licensing:</strong> The Provider is responsible for obtaining the DSHS License (Phase 2). If they fail to obtain a license within 120 days, the lease contains a "Default" clause</li>
            <li><strong>Alterations:</strong> No further structural changes allowed without Investor approval</li>
            <li><strong>Insurance:</strong> The Provider must carry $1M Professional Liability and name the Investor as an "Additional Insured"</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function Section({ title, items }: {
  title: string
  items: Array<{
    heading: string
    description: string
    specs: string[]
  }>
}) {
  return (
    <div className="mb-6">
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      {items.map((item, idx) => (
        <div key={idx} className="mb-4 ml-4">
          <h4 className="font-semibold text-lg mb-1">{item.heading}:</h4>
          <p className="text-gray-700 mb-2">{item.description}</p>
          {item.specs.length > 0 && (
            <ul className="list-disc list-inside ml-4 text-gray-600">
              {item.specs.map((spec, specIdx) => (
                <li key={specIdx}>{spec}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}

