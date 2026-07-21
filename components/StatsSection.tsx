'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  value: number
  suffix: string
  label: string
}

const stats: Stat[] = [
  { value: 10000, suffix: '+', label: 'Professionals Trained For Exceptional Career Success' },
  { value: 200, suffix: '+', label: 'Partnerships With Leading Organizations' },
  { value: 5000, suffix: '+', label: 'Successful Career Transitions' },
]

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && count === 0) {
          let start = 0
          const increment = Math.ceil(target / 30)
          const timer = setInterval(() => {
            start += increment
            if (start >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(start)
            }
          }, 50)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [target, count])

  return <div ref={ref}>{count.toLocaleString()}</div>
}

export default function StatsSection() {
  return (
    <section id="stats" className="py-16 lg:py-24 bg-white">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Our <span className="text-blue-600">Track Record</span>
          </h2>
          <p className="text-gray-600 text-lg">The Numbers Behind Our Success</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-4">
              <div className="inline-flex items-center justify-center">
                <span className="text-5xl lg:text-6xl font-bold text-blue-600">
                  <AnimatedCounter target={stat.value} />
                </span>
                <span className="text-3xl lg:text-4xl font-bold text-blue-600 ml-1">{stat.suffix}</span>
              </div>

              {idx < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-24 bg-border-light" />
              )}

              <p className="text-gray-600 text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
