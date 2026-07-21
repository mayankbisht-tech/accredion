'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface LeadFormProps {
  isOpen: boolean
  onClose: () => void
}

type FieldErrors = Partial<Record<'fullName' | 'workEmail' | 'companyName' | 'teamSize', string>>

const EMPTY_FORM = {
  fullName: '',
  workEmail: '',
  companyName: '',
  teamSize: '',
  message: '',
}

export default function LeadForm({ isOpen, onClose }: LeadFormProps) {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState<string>('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear field error on change
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setServerError('')
    setFieldErrors({})

    try {
      const response = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setFormData(EMPTY_FORM)
        setTimeout(() => {
          onClose()
          setSubmitStatus('idle')
        }, 2500)
      } else if (response.status === 400 && data.fieldErrors) {
        // Per-field validation errors from server
        setFieldErrors(data.fieldErrors)
      } else {
        // Generic server error
        setServerError(data.error ?? 'Something went wrong. Please try again.')
        setSubmitStatus('error')
      }
    } catch {
      setServerError('Network error — please check your connection and try again.')
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setSubmitStatus('idle')
      setServerError('')
      setFieldErrors({})
    }, 300)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl z-50 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close form"
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <div className="p-8 space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Let&apos;s Connect</h2>
            <p className="text-gray-600 mt-2">
              Tell us about your training needs, and we&apos;ll get back to you shortly.
            </p>
          </div>

          {submitStatus === 'success' ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center space-y-1">
              <p className="text-emerald-700 font-semibold text-lg">Thank you for reaching out!</p>
              <p className="text-sm text-emerald-600">We&apos;ll be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>

              {/* Generic server error banner */}
              {submitStatus === 'error' && serverError && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  <p className="text-red-700 text-sm font-medium">{serverError}</p>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all ${
                    fieldErrors.fullName ? 'border-red-400 bg-red-50' : 'border-gray-200'
                  }`}
                  placeholder="Your name"
                />
                {fieldErrors.fullName && (
                  <p className="text-red-600 text-xs mt-1">{fieldErrors.fullName}</p>
                )}
              </div>

              {/* Work Email */}
              <div>
                <label htmlFor="workEmail" className="block text-sm font-semibold text-gray-900 mb-2">
                  Work Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="workEmail"
                  name="workEmail"
                  value={formData.workEmail}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all ${
                    fieldErrors.workEmail ? 'border-red-400 bg-red-50' : 'border-gray-200'
                  }`}
                  placeholder="your.email@company.com"
                />
                {fieldErrors.workEmail && (
                  <p className="text-red-600 text-xs mt-1">{fieldErrors.workEmail}</p>
                )}
              </div>

              {/* Company Name */}
              <div>
                <label htmlFor="companyName" className="block text-sm font-semibold text-gray-900 mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all ${
                    fieldErrors.companyName ? 'border-red-400 bg-red-50' : 'border-gray-200'
                  }`}
                  placeholder="Your organization"
                />
                {fieldErrors.companyName && (
                  <p className="text-red-600 text-xs mt-1">{fieldErrors.companyName}</p>
                )}
              </div>

              {/* Team Size */}
              <div>
                <label htmlFor="teamSize" className="block text-sm font-semibold text-gray-900 mb-2">
                  Team Size <span className="text-red-500">*</span>
                </label>
                <select
                  id="teamSize"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all ${
                    fieldErrors.teamSize ? 'border-red-400 bg-red-50' : 'border-gray-200'
                  }`}
                >
                  <option value="">Select team size</option>
                  <option value="1-50">1–50 employees</option>
                  <option value="51-200">51–200 employees</option>
                  <option value="201-500">201–500 employees</option>
                  <option value="501-1000">501–1000 employees</option>
                  <option value="1000+">1000+ employees</option>
                </select>
                {fieldErrors.teamSize && (
                  <p className="text-red-600 text-xs mt-1">{fieldErrors.teamSize}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Message <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none"
                  placeholder="Tell us about your training needs..."
                  rows={4}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                    </svg>
                    Submitting…
                  </>
                ) : (
                  'Submit'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
