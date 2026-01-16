import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            WABO DIY
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Phase 1: WABO-Ready Building Compliance
          </p>
          <p className="text-lg text-gray-600">
            Complete guide for Adult Family Home permit applications in Longview, WA
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card
            title="Construction Blueprint"
            description="Detailed specifications and construction requirements"
            href="/blueprint"
            icon="📐"
          />
          <Card
            title="Step-by-Step Guide"
            description="Timeline, costs, and detailed implementation steps"
            href="/guide"
            icon="📋"
          />
          <Card
            title="Ramp Calculator"
            description="Calculate ADA ramp dimensions and requirements"
            href="/ramp-calculator"
            icon="♿"
          />
          <Card
            title="Compliance Checklist"
            description="WABO inspection checklist and requirements"
            href="/checklist"
            icon="✅"
          />
          <Card
            title="Contact Information"
            description="Longview city officials and permit center details"
            href="/contacts"
            icon="📞"
          />
          <Card
            title="Cost Estimator"
            description="Phase 1 construction cost breakdown"
            href="/cost-estimator"
            icon="💰"
          />
          <Card
            title="Permit Documents"
            description="Scope of work, forms, and application templates"
            href="/documents"
            icon="📄"
          />
          <Card
            title="Landlord Work Letter"
            description="Formal construction blueprint for lease agreements"
            href="/work-letter"
            icon="📝"
          />
        </div>

        <div className="mt-16 max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Phase 1 Overview</h2>
          <p className="text-gray-700 mb-4">
            Phase 1 focuses on <strong>WABO-Ready Building Compliance</strong> - the hard construction 
            requirements needed to pass the City of Longview Building Inspection. Once complete, you'll 
            receive a signed AFH Local Building Inspection Checklist (DSHS Form 15-604).
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-blue-50 p-4 rounded">
              <h3 className="font-semibold mb-2">Estimated Duration</h3>
              <p className="text-2xl font-bold text-blue-700">6-10 Weeks</p>
            </div>
            <div className="bg-green-50 p-4 rounded">
              <h3 className="font-semibold mb-2">Estimated Budget</h3>
              <p className="text-2xl font-bold text-green-700">$5,800 - $7,700</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function Card({ title, description, href, icon }: {
  title: string
  description: string
  href: string
  icon: string
}) {
  return (
    <Link href={href}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 h-full">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  )
}


