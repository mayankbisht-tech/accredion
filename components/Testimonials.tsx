import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: 'Accredian transformed our training approach. The customized Gen-AI program upskilled 300+ engineers in just 3 months.',
    author: 'Rajesh Kumar',
    title: 'VP Engineering',
    company: 'Tech Innovation Corp',
    initials: 'RK',
  },
  {
    quote: 'The expert-led programs and practical approach delivered measurable ROI. Our teams productivity increased by 40%.',
    author: 'Priya Singh',
    title: 'Head of Talent Development',
    company: 'Global Finance Solutions',
    initials: 'PS',
  },
  {
    quote: 'From concept to implementation, Accredian guided us every step. The leadership program is exactly what we needed.',
    author: 'Amit Patel',
    title: 'CHRO',
    company: 'Manufacturing Excellence Ltd',
    initials: 'AP',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-blue-50 rounded-3xl overflow-hidden">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Testimonials from Our <span className="text-blue-600">Partners</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="card-base p-6 flex flex-col gap-4 hover:shadow-lg transition-all min-h-fit">
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 italic flex-1">&quot;{testimonial.quote}&quot;</p>

              {/* Author */}
              <div className="flex items-start gap-4 pt-4 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {testimonial.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-gray-900 break-words">{testimonial.author}</p>
                  <p className="text-sm text-gray-500 break-words">{testimonial.title}</p>
                  <p className="text-sm text-gray-500 font-medium break-words">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
