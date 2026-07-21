const courses = [
  {
    title: 'Program Specific',
    description: 'Certificate, Executive, Post Graduate Certificate',
    gradient: 'from-blue-100 to-blue-50',
  },
  {
    title: 'Industry Specific',
    description: 'IT, Healthcare, Retail, Finance, Education, Manufacturing',
    gradient: 'from-emerald-100 to-emerald-50',
  },
  {
    title: 'Topic Specific',
    description: 'Machine Learning, Design, Analytics, Cybersecurity, Cloud',
    gradient: 'from-purple-100 to-purple-50',
  },
  {
    title: 'Level Specific',
    description: 'Senior Leadership, Mid-Career Professionals, Freshers',
    gradient: 'from-amber-100 to-amber-50',
  },
]

export default function CourseSegmentation() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Tailored <span className="text-blue-600">Course Segmentation</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Explore Custom-fit Courses Designed to Address Every Professional Focus
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className={`card-base overflow-hidden hover:shadow-xl transition-all group cursor-pointer`}
            >
              <div className={`h-32 bg-gradient-to-br ${course.gradient} group-hover:scale-105 transition-transform`} />
              <div className="p-6 space-y-3">
                <h3 className="font-bold text-lg text-gray-900">{course.title}</h3>
                <p className="text-sm text-gray-600">{course.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
