'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { AlertCircle, Upload, Check, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

export default function ReportPage() {
  const [formData, setFormData] = useState({
    street_name: '',
    total_people: '',
    women: '',
    pregnant: '',
    children: '',
    elderly: '',
    water_level: 'ankle',
  })

  const [image, setImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [resultData, setResultData] = useState<any>(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!image) {
      setErrorMessage('Please upload an image')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('street_name', formData.street_name)
      formDataToSend.append('total_people', formData.total_people)
      formDataToSend.append('women', formData.women)
      formDataToSend.append('pregnant', formData.pregnant)
      formDataToSend.append('children', formData.children)
      formDataToSend.append('elderly', formData.elderly)
      formDataToSend.append('water_level', formData.water_level)
      formDataToSend.append('image', image)

      // Connect to your backend API
      const response = await fetch('http://localhost:8000/report/', {
        method: 'POST',
        body: formDataToSend,
      })

      if (response.ok) {
        const data = await response.json()
        setResultData(data)
        setSubmitStatus('success')
        setFormData({
          street_name: '',
          total_people: '',
          women: '',
          pregnant: '',
          children: '',
          elderly: '',
          water_level: 'ankle',
        })
        setImage(null)
        setImagePreview('')
      } else {
        setErrorMessage('Failed to submit report. Please check that the backend server is running.')
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting report:', error)
      setErrorMessage('Connection error. Make sure the backend server is running at http://localhost:8000')
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'RED':
        return 'text-red-600 bg-red-50'
      case 'ORANGE':
        return 'text-orange-600 bg-orange-50'
      case 'YELLOW':
        return 'text-yellow-600 bg-yellow-50'
      case 'GREEN':
        return 'text-green-600 bg-green-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background py-12">
        <div className="max-w-3xl mx-auto px-4">
          {/* Page Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">Report a Disaster</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Help us respond quickly by providing detailed, accurate information about the incident.
            </p>
          </div>

          {/* Success Message */}
          {submitStatus === 'success' && resultData && (
            <div className="mb-8 bg-green-50 border-l-4 border-green-500 rounded-lg p-6">
              <div className="flex gap-4">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-green-900 text-lg mb-2">Report Submitted Successfully!</h3>
                  <p className="text-green-800 mb-4">
                    Your disaster report has been received and is being processed with the following details:
                  </p>
                  <div className="bg-white rounded p-4 space-y-3 mb-4 border border-green-200">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Priority Score</p>
                        <p className="text-xl font-bold text-foreground">{resultData.priority_score}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Severity Level</p>
                        <p className={`text-xl font-bold ${getSeverityColor(resultData.severity)}`}>
                          {resultData.severity}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
                    >
                      View Dashboard
                    </Link>
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="inline-flex items-center px-6 py-2 bg-white border border-green-300 text-green-600 font-semibold rounded-lg hover:bg-green-50 transition-colors"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {submitStatus === 'error' && (
            <div className="mb-8 bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
              <div className="flex gap-4">
                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-red-900 text-lg mb-1">Submission Error</h3>
                  <p className="text-red-800">{errorMessage}</p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          {submitStatus !== 'success' && (
            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl shadow-lg p-8">
              {/* Important Warning */}
              <div className="mb-8 bg-orange-50 border-l-4 border-orange-500 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-orange-900">Important Notice</h3>
                    <p className="text-sm text-orange-800 mt-1">
                      Provide accurate information. False reports may result in legal consequences. All details are used for emergency response coordination.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Location */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Street/Area Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="street_name"
                      required
                      value={formData.street_name}
                      onChange={handleInputChange}
                      placeholder="e.g., East Chennai, Velachery"
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Water Level */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Water Level <span className="text-destructive">*</span>
                    </label>
                    <select
                      name="water_level"
                      value={formData.water_level}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    >
                      <option value="ankle">Ankle Level</option>
                      <option value="knee">Knee Level</option>
                      <option value="waist">Waist Level</option>
                      <option value="chest">Chest Level</option>
                    </select>
                    <p className="text-xs text-muted-foreground mt-2">
                      Select the highest water level observed in the area
                    </p>
                  </div>

                  {/* Total People */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Total People Affected <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      name="total_people"
                      required
                      min="0"
                      value={formData.total_people}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Women */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Women <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      name="women"
                      required
                      min="0"
                      value={formData.women}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Pregnant Women */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Pregnant Women <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      name="pregnant"
                      required
                      min="0"
                      value={formData.pregnant}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Children */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Children (0-18) <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      name="children"
                      required
                      min="0"
                      value={formData.children}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                    <p className="text-xs text-orange-600 mt-2 font-semibold">
                    
                    </p>
                  </div>

                  {/* Elderly */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Elderly (65+) <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      name="elderly"
                      required
                      min="0"
                      value={formData.elderly}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Upload Photo <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="image-input"
                      />
                      <label
                        htmlFor="image-input"
                        className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-input rounded-lg bg-background hover:bg-muted/30 cursor-pointer transition-colors"
                      >
                        <div className="text-center">
                          <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                          <p className="text-sm font-medium text-foreground">
                            {image ? image.name : 'Click to upload'}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            JPG, PNG up to 10MB
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Preview */}
              {imagePreview && (
                <div className="mt-8 pt-8 border-t border-border">
                  <h3 className="font-bold text-foreground mb-4">Photo Preview</h3>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-w-sm h-auto rounded-lg border border-input shadow-sm"
                  />
                </div>
              )}

              {/* Submit Buttons */}
              <div className="mt-12 flex gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground text-primary-foreground font-bold py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-5 h-5" />
                      Submit Report
                    </>
                  )}
                </button>
                <Link
                  href="/"
                  className="flex-1 bg-muted hover:bg-muted/80 text-muted-foreground font-bold py-4 rounded-lg transition-colors text-center"
                >
                  Cancel
                </Link>
              </div>

              <p className="text-xs text-muted-foreground mt-6 text-center">
                By submitting this report, you agree that the information provided is accurate and truthful.
                All data is used solely for emergency response coordination.
              </p>
            </form>
          )}
        </div>
      </main>
    </>
  )
}
