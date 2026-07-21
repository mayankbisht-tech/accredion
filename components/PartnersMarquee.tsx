const partners = [
  'Reliance',
  'HCL',
  'IBM',
  'CRIF',
  'ADP',
  'Bayer',
  'Accenture',
  'Cognizant',
]

export default function PartnersMarquee() {
  return (
    <section id="clients" className="py-16 lg:py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Our Proven <span className="text-blue-600">Partnerships</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Successful Collaborations With the Industry&apos;s Best
          </p>
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden py-8">
          <div className="flex gap-12 animate-scroll">
            {[...partners, ...partners].map((partner, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-40 h-20 flex items-center justify-center rounded-lg bg-white border border-gray-200"
              >
                <span className="text-gray-500 font-semibold text-center px-4">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 2));
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
