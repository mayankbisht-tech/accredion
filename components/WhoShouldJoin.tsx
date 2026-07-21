import { Monitor, Settings, GraduationCap, Briefcase } from 'lucide-react'

const roles = [
  {
    icon: Monitor,
    title: 'Tech Professionals',
    description: 'Enhance expertise, embrace tech, drive innovation.',
  },
  {
    icon: Settings,
    title: 'Non-Tech Professionals',
    description: 'Adapt digitally, collaborate in tech environments.',
  },
  {
    icon: GraduationCap,
    title: 'Freshers',
    description: 'Build foundational skills, jumpstart your career.',
  },
  {
    icon: Briefcase,
    title: 'Experienced Professionals',
    description: 'Transition smoothly, master emerging technologies.',
  },
]

export default function WhoShouldJoin() {
  return (
    <section className="py-16 lg:py-24 bg-blue-600 rounded-3xl my-12">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-6 text-white">
            <div className="text-sm font-semibold opacity-90">Who Should Join?</div>
            <h2 className="text-4xl lg:text-5xl font-bold">Strategic Skill Enhancement</h2>
            <p className="text-lg opacity-90">
              Whether you&apos;re a tech professional looking to stay ahead or transitioning into new domains, our programs are designed for ambitious professionals seeking growth.
            </p>
          </div>

          {/* Right - 2x2 Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {roles.map((role, idx) => {
              const Icon = role.icon
              return (
                <div key={idx} className="space-y-3 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
                      <Icon size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold text-white">{role.title}</h3>
                  </div>
                  <p className="text-sm text-white/80 ml-13">{role.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
