import { CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section id="home" className="hero-section rounded-3xl mt-8 mb-12">
      <div className="section-container py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Next-Gen{' '}
              <span className="text-blue-600">Expertise</span>{' '}
              For Your{' '}
              <span className="text-blue-600">Enterprise</span>
            </h1>

            <p className="text-gray-600 text-lg">
              Cultivate high-performance teams through expert learning.
            </p>

            {/* Badges */}
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
              <div className="badge-accent">
                <CheckCircle2 size={16} />
                <span>Tailored Solutions</span>
              </div>
              <div className="badge-accent">
                <CheckCircle2 size={16} />
                <span>Industry Insights</span>
              </div>
              <div className="badge-accent">
                <CheckCircle2 size={16} />
                <span>Expert Guidance</span>
              </div>
            </div>

            {/* CTA Button */}
            <button className="btn-primary">Enquire Now</button>
          </div>

          {/* Right Image */}
          <div className="relative h-96 lg:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl overflow-hidden">
              <Image
                src="/professionals.png"
                alt="Professional Experts"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
