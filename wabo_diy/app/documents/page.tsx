'use client'

export default function DocumentsPage() {
  const documents = [
    {
      title: "Scope of Work for Building Alteration (BLDRA) Permit",
      description: "Technical summary for your permit application",
      content: `Project Description: "Conversion of an existing single-family residence into a 6-bed Adult Family Home (AFH) under IRC Section R330. The project includes the construction of one non-load-bearing partition wall to divide the existing 21'×25' primary suite into two separate resident bedrooms (Bedrooms E and F), each exceeding the 80 sq ft minimum usable floor space requirement.

Accessibility: Installation of a new exterior wooden ramp at the main entry with a 1:12 slope and continuous handrails at 34" height.

Safety Upgrades: Installation of wirelessly interconnected photoelectric smoke and carbon monoxide alarms in all sleeping rooms and hallways. Plumbing adjustments include the installation of grab bars in two bathrooms and the calibration of the water heater to maintain a tap temperature between 105°F and 120°F. No structural changes to the building envelope or footprint are proposed."`
    },
    {
      title: "Cover Letter for AFH Permit Application",
      description: "Professional cover letter emphasizing property upgrades",
      content: `Date: [Insert Date]
To: City of Longview Community Development Department, Permit Center
Subject: Application for Change of Use / Adult Family Home (AFH) Inspection

To the Building Official,

I am formally submitting this application to transition the residential property at [Insert Your Address Here] into a licensed 6-bed Adult Family Home.

As a "DIY" applicant committed to full compliance with the Washington Association of Building Officials (WABO) standards and International Building Code (IBC), I have prepared this package to demonstrate that the facility meets all safety and accessibility requirements.

Key Property Upgrades & Compliance Features:

Recent Infrastructure: The home underwent significant permitted upgrades in 2022, including a full roof replacement and the installation of new windows throughout the structure.

Egress Compliance: All designated resident bedrooms utilize these 2022 windows, which meet the required 5.7 sq ft clear opening for emergency escape and rescue.

Accessibility: A 1:12 slope ramp has been designed for the primary entrance to ensure barrier-free access.

Safety Systems: The home is equipped with a new electric fireplace (eliminating open-flame hazards in the common area) and a fully fenced yard with a new wood privacy fence for resident security.

Sanitation: The property features three full/partial bathrooms, including a dedicated staff/shop bathroom to ensure resident privacy and hygiene standards are maintained.

Included in this Package:

Building Permit Application for Change of Use.
Scaled Floor Plans (2 sets) identifying Bedrooms A–F, Common Areas, and Medication Storage.
Site Plan showing property lines, parking, and ramp location.
WABO Checklist with Sections 1–4 completed by the applicant.

I am available for a site visit and look forward to working with your department to ensure this home provides a safe environment for our local seniors.

Respectfully,

[Your Name]
[Your Phone Number]`
    },
    {
      title: "WABO/DSHS Inspection Checklist",
      description: "Official form reference (DSHS Form 15-604)",
      content: `The City of Longview uses the state-standardized checklist. You must complete Sections 1 through 4 yourself before the building official arrives.

Download Link: DSHS Form 15-604: AFH Local Building Inspection Checklist

How to Fill It Out:

Section 1: Basic property and provider information.
Section 2: Number of residents (6) and caregivers.
Section 3: Identification of bedroom classifications (S, NS1, NS2).
Tip: Label your rooms A, B, C, D, E, F on the plan and in this section to ensure they match exactly.
Section 4: Attestations regarding your septic or water system.`
    },
    {
      title: "Final Submittal Checklist for City Hall",
      description: "What to bring when submitting your permit application",
      content: `When you head to 1525 Broadway Street (Monday–Thursday), bring these items in an organized folder:

☐ 2 Copies of your floor plan (printed on 11×17 paper is best for readability)
☐ 1 Copy of the WABO Checklist with Sections 1–4 signed
☐ The Permit Fee: Expect to pay a "Plan Review" fee upfront (typically around $150–$300)
☐ Your Scope of Work: The paragraph provided in this document
☐ Cover Letter: Professional introduction to your application
☐ Site Plan: Drawing showing property lines, parking, and ramp location`
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">Permit Documents & Templates</h1>
        <p className="text-xl text-gray-600 mb-8">
          Ready-to-use documents for your City of Longview permit application
        </p>

        <div className="space-y-6">
          {documents.map((doc, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-2">{doc.title}</h2>
              <p className="text-gray-600 mb-4">{doc.description}</p>
              <div className="bg-gray-50 border border-gray-200 rounded p-4">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans">
                  {doc.content}
                </pre>
              </div>
              <button
                onClick={() => {
                  const blob = new Blob([doc.content], { type: 'text/plain' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = `${doc.title.replace(/\s+/g, '-')}.txt`
                  a.click()
                  URL.revokeObjectURL(url)
                }}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                Download as Text File
              </button>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">Important Notes</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Replace all placeholder text (e.g., [Insert Your Address Here]) with your actual information</li>
            <li>Print documents on standard 8.5×11 paper unless otherwise specified</li>
            <li>Bring 2 copies of floor plans on 11×17 paper for better readability</li>
            <li>Ensure all signatures are in blue or black ink</li>
            <li>Keep digital copies of all documents for your records</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

