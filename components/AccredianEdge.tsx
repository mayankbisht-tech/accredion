import { Lightbulb, Brain, Users, BarChart3, Cog, Globe, Zap } from 'lucide-react'

const edgeItems = [
  { icon: Lightbulb, label: 'Tailored Solutions', description: "Programs customized to your organization's goals and challenges." },
  { icon: Users, label: 'Expert Guidance', description: 'Learn from industry leaders with real-world success.' },
  { icon: Brain, label: 'Innovative Framework', description: 'Proprietary methods for impactful, application-driven results.' },
  { icon: Zap, label: 'Advanced Technology', description: 'State-of-the-art LMS for seamless learning experiences.' },
  { icon: Globe, label: 'Diverse Offerings', description: 'Courses across industries, skill levels, and emerging fields.' },
  { icon: BarChart3, label: 'Proven Impact', description: 'Trusted by leading organizations for measurable ROI.' },
  { icon: Cog, label: 'Flexible Delivery', description: 'Online and offline options tailored to your needs.' },
]

export default function AccredianEdge() {
  return (
    <section id="edge" className="py-16 lg:py-24 bg-white">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            The Accredian <span className="text-blue-600">Edge</span>
          </h2>
          <p className="text-gray-600 text-lg">Key Aspects of Our Strategic Advantage</p>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {edgeItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="icon-badge-large">
                  <Icon size={28} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-gray-900">{item.label}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Alternative stacked view for mobile */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {edgeItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-lg bg-blue-50"
              >
                <div className="icon-badge flex-shrink-0">
                  <Icon size={20} />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900">{item.label}</h4>
                  <p className="text-xs text-gray-600 mt-1">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
