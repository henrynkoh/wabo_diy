export default function ContactsPage() {
  const contacts = [
    {
      title: "Community Development Department",
      description: "Handles all building and zoning inquiries for the City of Longview",
      address: "1525 Broadway Street, Longview, WA 98632",
      phone: "360-442-5086",
      hours: "Monday – Thursday, 7:00 AM to 6:00 PM (Closed Fridays)",
      note: "This is your primary contact for all permit-related questions"
    },
    {
      title: "Inspection Line",
      description: "24-hour advance notice suggested for inspections",
      phone: "360-442-5090",
      hours: "Available 24/7 for scheduling",
      note: "Call by 6 AM for same-day inspection requests"
    },
    {
      title: "Community Development Director",
      name: "Ken Hash",
      phone: "360-442-5202",
      note: "Available for complex zoning or code interpretation questions"
    },
    {
      title: "Building Inspectors",
      description: "Available for walk-in questions",
      hours: "8:00–8:30 AM, 1:00–1:30 PM, and 4:30–5:00 PM",
      note: "Best time to visit the office for quick questions"
    }
  ]

  const scripts = [
    {
      title: "Establishing Code Knowledge",
      text: "\"I am applying for an Adult Family Home 'Change of Use' permit under IRC Section R330.\"",
      purpose: "Establishes you know the specific code for AFHs"
    },
    {
      title: "Zoning Verification",
      text: "\"Can you verify that my property's zoning allows for a residential care facility under Longview Municipal Code 19.17?\"",
      purpose: "Confirms property is zoned correctly before proceeding"
    },
    {
      title: "Inspection Timeline",
      text: "\"I have completed Sections 1-4 of the WABO Building Inspection Checklist; what is the current lead time for a site visit?\"",
      purpose: "Shows preparation and gets timeline information"
    },
    {
      title: "Egress Window Compliance",
      text: "\"Do my existing 2022 windows meet the 5.7 sq ft emergency egress requirement for Type R-3 occupancies?\"",
      purpose: "Verifies existing windows meet code without modification"
    },
    {
      title: "Ramp Permit Clarification",
      text: "\"I'm installing a 1:12 slope ramp; does this require a separate 'Residential - Addition' permit or is it included in the AFH package?\"",
      purpose: "Clarifies permit scope and avoids delays"
    },
    {
      title: "Water System Requirements",
      text: "\"Is a 'Water Availability Certificate' or hydrant flow test required for my specific address before DSHS approval?\"",
      purpose: "Identifies additional requirements early"
    },
    {
      title: "Accessibility Verification",
      text: "\"Can we review the 'Clear Width' of my hallways to ensure they are compliant for mobility aids?\"",
      purpose: "Proactive compliance check"
    },
    {
      title: "Plan Detail Sufficiency",
      text: "\"I've labeled my bedrooms A through F on my plans to match the DSHS checklist—is this level of detail sufficient for your review?\"",
      purpose: "Ensures plans meet city expectations"
    },
    {
      title: "Alarm System Requirements",
      text: "\"Does the city require a hardwired, interconnected smoke alarm system for a 6-bed conversion, or are battery-operated units with 10-year seals acceptable?\"",
      purpose: "Clarifies system requirements before purchase"
    },
    {
      title: "Scheduling Around Office Hours",
      text: "\"Since City Hall is closed Fridays, can I schedule an inspection for a Monday morning via the online portal?\"",
      purpose: "Works within city schedule constraints"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">Contact Information</h1>
        <p className="text-xl text-gray-600 mb-8">
          City of Longview officials and permit center details
        </p>

        <div className="space-y-6 mb-12">
          {contacts.map((contact, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-3">{contact.title}</h2>
              {contact.description && (
                <p className="text-gray-700 mb-3">{contact.description}</p>
              )}
              {contact.name && (
                <p className="text-gray-700 mb-2"><strong>Contact:</strong> {contact.name}</p>
              )}
              {contact.address && (
                <p className="text-gray-700 mb-2">
                  <strong>Address:</strong> {contact.address}
                </p>
              )}
              {contact.phone && (
                <p className="text-gray-700 mb-2">
                  <strong>Phone:</strong> <a href={`tel:${contact.phone}`} className="text-blue-600 hover:underline">{contact.phone}</a>
                </p>
              )}
              {contact.hours && (
                <p className="text-gray-700 mb-2">
                  <strong>Hours:</strong> {contact.hours}
                </p>
              )}
              {contact.note && (
                <div className="bg-blue-50 p-3 rounded mt-3">
                  <p className="text-sm text-gray-700">{contact.note}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-3xl font-bold mb-6">Top 10 Useful Expressions & Scripts</h2>
          <p className="text-gray-700 mb-6">
            Use these scripts when visiting relevant tech persons and others in the City of Longview 
            to demonstrate your preparation and professionalism.
          </p>

          <div className="space-y-4">
            {scripts.map((script, idx) => (
              <div key={idx} className="border-l-4 border-blue-500 pl-4 py-3">
                <h3 className="font-bold text-lg mb-1">{idx + 1}. {script.title}</h3>
                <p className="text-gray-800 italic mb-2">"{script.text}"</p>
                <p className="text-sm text-gray-600">
                  <strong>Purpose:</strong> {script.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-8 rounded">
          <h3 className="font-bold text-lg mb-2">Important Reminders</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>City Hall is <strong>closed on Fridays</strong> - plan your visits accordingly</li>
            <li>Building inspectors are available for walk-in questions during specific hours</li>
            <li>Always call the inspection line at least 24 hours in advance</li>
            <li>Have your permit number and floor plans ready when visiting</li>
            <li>Bring completed Sections 1-4 of the WABO checklist to show preparation</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

