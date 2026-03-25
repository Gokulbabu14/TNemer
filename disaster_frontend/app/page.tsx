'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { AlertCircle, FileText, BarChart3, Shield, Zap, Users } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90 text-white py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance leading-tight">
                Tamil Nadu Emergency Response System
              </h1>
              <p className="text-xl text-white/90 mb-10 text-balance font-medium">
                Report disasters instantly. Save lives. Track emergency responses in real-time and help your community stay safe.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/report"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <AlertCircle className="w-6 h-6 mr-2" />
                  Report Disaster Now
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-secondary hover:bg-gray-100 font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <BarChart3 className="w-6 h-6 mr-2" />
                  View Dashboard
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose TNemer?</h2>
              <p className="text-lg text-muted-foreground">Advanced disaster management with AI-powered priority scoring</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow hover:border-primary/50">
                <Zap className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
                <p className="text-muted-foreground">
                  Submit reports instantly with our streamlined form. Automatic priority calculation ensures urgent cases are handled first.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow hover:border-primary/50">
                <FileText className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-3">Comprehensive Data</h3>
                <p className="text-muted-foreground">
                  Capture detailed information including demographics, water levels, and image evidence for better response coordination.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow hover:border-primary/50">
                <BarChart3 className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-3">Real-Time Dashboard</h3>
                <p className="text-muted-foreground">
                  Monitor all reports with intelligent priority-based sorting. Track response progress from submission to resolution.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow hover:border-primary/50">
                <Users className="w-12 h-12 text-orange-500 mb-4" />
                <h3 className="text-xl font-bold mb-3">Vulnerable Priority</h3>
                <p className="text-muted-foreground">
                  Automatic detection of vulnerable populations (pregnant women, children, elderly) ensures maximum humanitarian impact.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow hover:border-primary/50">
                <Shield className="w-12 h-12 text-destructive mb-4" />
                <h3 className="text-xl font-bold mb-3">Secure System</h3>
                <p className="text-muted-foreground">
                  Government-grade security for sensitive emergency data. All reports compressed and packaged for secure transfer.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow hover:border-primary/50">
                <AlertCircle className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">24/7 Monitoring</h3>
                <p className="text-muted-foreground">
                  Round-the-clock emergency support. Instant notifications and alerts for critical situations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-card/50 py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-20">How TNemer Works</h2>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold shadow-lg">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-4">Submit Report</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Fill in details about the disaster including street location, affected populations, water level, and attach photos.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-secondary text-white rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold shadow-lg">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-4">AI Priority Scoring</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Advanced algorithm calculates priority based on vulnerable populations, severity levels, and affected demographics.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold shadow-lg">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-4">Real-Time Response</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Responders immediately see prioritized reports on dashboard. Coordinate relief efforts and track progress in real-time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Priority System */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-20">Smart Priority System</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-red-50 border-2 border-red-300 rounded-xl p-8 text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">RED</div>
                <p className="font-semibold text-red-900 mb-2">Critical (Score ≥ 13)</p>
                <p className="text-sm text-red-700">Immediate emergency response required</p>
              </div>

              <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-8 text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">ORANGE</div>
                <p className="font-semibold text-orange-900 mb-2">High (Score 9-12)</p>
                <p className="text-sm text-orange-700">Urgent attention needed</p>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-8 text-center">
                <div className="text-4xl font-bold text-yellow-600 mb-2">YELLOW</div>
                <p className="font-semibold text-yellow-900 mb-2">Medium (Score 5-8)</p>
                <p className="text-sm text-yellow-700">Standard response procedures</p>
              </div>

              <div className="bg-green-50 border-2 border-green-300 rounded-xl p-8 text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">GREEN</div>
                <p className="font-semibold text-green-900 mb-2">Low (Score &lt; 5)</p>
                <p className="text-sm text-green-700">Routine monitoring</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-secondary text-white py-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Every Report Saves Lives</h2>
            <p className="text-xl text-white/90 mb-10">
              If you have information about a disaster or emergency, please submit it immediately through our system.
            </p>
            <Link
              href="/report"
              className="inline-flex items-center justify-center px-12 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
            >
              <AlertCircle className="w-6 h-6 mr-2" />
              Report Now
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-secondary/95 text-white py-16 border-t border-secondary/30">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div>
                <h3 className="font-bold text-lg mb-4">TNemer</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Tamil Nadu Emergency Response and Management System - Official disaster reporting platform.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm text-white/70">
                  <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                  <li><Link href="/report" className="hover:text-white transition-colors">Report Disaster</Link></li>
                  <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Emergency</h3>
                <ul className="space-y-2 text-sm text-white/70">
                  <li><span className="text-white font-bold">Hotline: 112</span></li>
                  <li><span className="text-white font-bold">Police: 100</span></li>
                  <li><span className="text-white font-bold">Ambulance: 102</span></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Contact</h3>
                <p className="text-white/70 text-sm">
                  Email: disaster@tnhealth.gov.in<br />
                  Office: State Emergency Operations Centre<br />
                  Chennai, Tamil Nadu
                </p>
              </div>
            </div>
            <div className="border-t border-white/10 pt-8">
              <p className="text-center text-white/60 text-sm">
                © 2024 Tamil Nadu Government. All rights reserved. | Committed to Public Safety
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
