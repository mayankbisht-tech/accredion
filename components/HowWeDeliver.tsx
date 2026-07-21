import { BarChart3, Map, Zap } from 'lucide-react'

const steps = [
  {
    number: 1,
    icon: BarChart3,
    title: 'Skill Gap Analysis',
    description: 'Assess team skill gaps and developmental needs.',
  },
  {
    number: 2,
    icon: Map,
    title: 'Customized Training Plan',
    description: 'Create a tailored roadmap addressing organizational goals.',
  },
  {
    number: 3,
    icon: Zap,
    title: 'Flexible Program Delivery',
    description: 'Deliver adaptable programs aligned with industry and organizational needs.',
  },
]

export default function HowWeDeliver() {
  return (
    <section id="how" className="py-16 lg:py-24 bg-white">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            How We <span className="text-blue-600">Deliver Results</span> That Matter?
          </h2>
          <p className="text-gray-600 text-lg">
            A Structured Three-Step Approach to Skill Development
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="card-base p-8 space-y-6 relative border-l-4 border-l-primary hover:shadow-lg transition-all"
              >
                {/* Number Badge */}
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="icon-badge-large">
                  <Icon size={28} />
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
