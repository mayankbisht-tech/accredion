'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatsSection from '@/components/StatsSection'
import PartnersMarquee from '@/components/PartnersMarquee'
import AccredianEdge from '@/components/AccredianEdge'
import ProgramsGrid from '@/components/ProgramsGrid'
import CourseSegmentation from '@/components/CourseSegmentation'
import WhoShouldJoin from '@/components/WhoShouldJoin'
import CATFramework from '@/components/CATFramework'
import HowWeDeliver from '@/components/HowWeDeliver'
import FAQSection from '@/components/FAQSection'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'

export default function Home() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false)

  // Handle "Enquire Now" button clicks
  if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setupEnquireButtons)
    } else {
      setupEnquireButtons()
    }
  }

  function setupEnquireButtons() {
    const buttons = document.querySelectorAll('button')
    buttons.forEach((button) => {
      if (button.textContent?.includes('Enquire Now')) {
        button.addEventListener('click', () => setIsLeadFormOpen(true))
      }
    })
  }

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="section-container space-y-0">
          <Hero />
        </div>
        <StatsSection />
        <PartnersMarquee />
        <div className="section-container">
          <AccredianEdge />
          <ProgramsGrid />
        </div>
        <CourseSegmentation />
        <div className="section-container">
          <WhoShouldJoin />
          <CATFramework />
          <HowWeDeliver />
        </div>
        <FAQSection />
        <div className="section-container">
          <Testimonials />
        </div>
      </main>
      <Footer />
      <LeadForm isOpen={isLeadFormOpen} onClose={() => setIsLeadFormOpen(false)} />
    </>
  )
}
