import { Zap, Cog, Lightbulb } from 'lucide-react'

const catItems = [
  {
    icon: Lightbulb,
    label: 'Concept',
    description: 'Foundational knowledge for deep subject understanding.',
  },
  {
    icon: Zap,
    label: 'Application',
    description: 'Practical implementation through real-world scenarios.',
  },
  {
    icon: Cog,
    label: 'Tools',
    description: 'Resources and techniques for effective skill mastery.',
  },
]

export default function CATFramework() {
  return (
    <section id="cat" className="py-16 lg:py-24 bg-blue-50 rounded-3xl">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            The <span className="text-blue-600">CAT Framework</span>
          </h2>
          <p className="text-gray-600 text-lg">Our Proven Approach to Learning Excellence</p>
        </div>

        {/* CAT Items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {catItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="relative">
                {/* Item Card */}
                <div className="card-base p-8 space-y-4 h-full flex flex-col items-center text-center">
                  <div className="icon-badge-large">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{item.label}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>

                {/* Connector - hidden on mobile */}
                {idx < catItems.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-600 rounded-full border-4 border-white" />
                )}
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <button className="btn-primary">Learn More About CAT Framework</button>
        </div>
      </div>
    </section>
  )
}
