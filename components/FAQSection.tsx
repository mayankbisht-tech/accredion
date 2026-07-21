'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const categories = [
  {
    name: 'About the Course',
    faqs: [
      {
        q: 'What types of corporate training programs does Accredian offer?',
        a: 'Accredian offers specialized training programs across multiple domains including Product Innovation, Gen-AI Mastery, Leadership Development, Technical Skills, Data Analytics, and more. Our programs are customized to meet specific organizational needs and industry requirements.',
      },
      {
        q: 'What domain specializations are available?',
        a: 'We provide specializations in IT, Healthcare, Retail, Finance, Education, Manufacturing, and more. Each program is tailored to address the unique challenges and opportunities in your industry.',
      },
    ],
  },
  {
    name: 'About the Delivery',
    faqs: [
      {
        q: 'How are the programs delivered?',
        a: 'We offer flexible delivery options including online, offline, and hybrid models. Our advanced LMS ensures seamless learning experiences regardless of location or schedule.',
      },
      {
        q: 'What is the typical duration of programs?',
        a: 'Program duration varies based on specialization and complexity. Most certificate programs range from 4-12 weeks, while executive programs can be customized to fit your organizational timeline.',
      },
    ],
  },
  {
    name: 'Miscellaneous',
    faqs: [
      {
        q: 'How do I measure ROI on training investments?',
        a: 'We provide comprehensive analytics dashboards tracking skill development, performance improvements, and career progression metrics. Our proven impact has resulted in measurable ROI for 200+ partner organizations.',
      },
      {
        q: 'Can programs be customized for our organization?',
        a: 'Absolutely! All our programs are fully customizable. We conduct a thorough skill gap analysis and design tailored curricula aligned with your organizational goals and industry trends.',
      },
    ],
  },
]

function FAQAccordion({ faqs }: { faqs: typeof categories[0]['faqs'] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => (
        <div key={idx} className="card-base overflow-hidden">
          <button
            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-gray-900 text-left">{faq.q}</span>
            <ChevronDown
              size={20}
              className={`flex-shrink-0 text-blue-600 transition-transform ${
                openIdx === idx ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openIdx === idx && (
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
              <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Category Tabs */}
          <div className="lg:col-span-1 space-y-3">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`w-full px-4 py-3 rounded-lg font-semibold transition-all text-left ${
                  activeCategory === idx
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border-2 border-primary text-blue-600 hover:bg-blue-50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <FAQAccordion faqs={categories[activeCategory].faqs} />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <button className="btn-primary">Enquire Now</button>
        </div>
      </div>
    </section>
  )
}
