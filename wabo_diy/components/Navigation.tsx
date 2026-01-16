import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-blue-700">
            WABO DIY
          </Link>
          <div className="space-x-4">
            <Link href="/" className="text-gray-700 hover:text-blue-700">
              Home
            </Link>
            <Link href="/blueprint" className="text-gray-700 hover:text-blue-700">
              Blueprint
            </Link>
            <Link href="/guide" className="text-gray-700 hover:text-blue-700">
              Guide
            </Link>
            <Link href="/checklist" className="text-gray-700 hover:text-blue-700">
              Checklist
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}


