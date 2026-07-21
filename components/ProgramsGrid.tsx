import { Lightbulb, Brain, Users, BarChart3, Cog, Globe, Smartphone } from 'lucide-react'

const programs = [
  { icon: Lightbulb, title: 'Product & Innovation Hub' },
  { icon: Brain, title: 'Gen-AI Mastery' },
  { icon: Users, title: 'Leadership Elevation' },
  { icon: BarChart3, title: 'Tech & Data Insights' },
  { icon: Cog, title: 'Operations Excellence' },
  { icon: Globe, title: 'Digital Enterprise' },
  { icon: Smartphone, title: 'Fintech Innovation Lab' },
]

export default function ProgramsGrid() {
  return (
    <section className="py-16 lg:py-24 bg-blue-50 rounded-3xl mt-8">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <p className="text-gray-500 font-semibold">Specialized Programs Designed to Fuel Innovation</p>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Expert <span className="text-blue-600">Training Programs</span>
          </h2>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, idx) => {
            const Icon = program.icon
            return (
              <div
                key={idx}
                className="card-base p-6 flex flex-col items-center text-center space-y-4 hover:shadow-lg transition-all"
              >
                <div className="icon-badge-large">
                  <Icon size={28} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{program.title}</h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
