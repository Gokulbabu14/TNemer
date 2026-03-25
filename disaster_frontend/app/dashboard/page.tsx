'use client'

import { useState, useEffect, useMemo } from 'react'
import { Header } from '@/components/header'
import { AlertCircle, MapPin, Users, TrendingUp, Filter, Search, RefreshCw, AlertTriangle } from 'lucide-react'

interface DisasterReport {
  id: number
  street_name: string
  total_people: number
  women: number
  pregnant: number
  children: number
  elderly: number
  water_level: string
  priority_score: number
  severity: string
  image_path: string
}

export default function DashboardPage() {
  const [reports, setReports] = useState<DisasterReport[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSeverity, setFilterSeverity] = useState<string>('all')
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Fetch reports from backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch('http://localhost:8000/reports/')
        
        if (!response.ok) {
          throw new Error('Failed to fetch reports')
        }
        
        const data = await response.json()
        setReports(data)
        setLastUpdated(new Date())
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load reports. Make sure the backend server is running.')
        setReports([])
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
    // Refresh every 30 seconds
    const interval = setInterval(fetchReports, 30000)
    return () => clearInterval(interval)
  }, [])

  const filteredReports = useMemo(() => {
    return reports
      .filter(report => {
        const matchesSearch = (
          report.street_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          report.id.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
        const matchesSeverity = filterSeverity === 'all' || report.severity === filterSeverity
        return matchesSearch && matchesSeverity
      })
      .sort((a, b) => b.priority_score - a.priority_score)
  }, [reports, searchTerm, filterSeverity])

  const stats = {
    total: reports.length,
    red: reports.filter(r => r.severity === 'RED').length,
    orange: reports.filter(r => r.severity === 'ORANGE').length,
    yellow: reports.filter(r => r.severity === 'YELLOW').length,
    green: reports.filter(r => r.severity === 'GREEN').length,
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'RED':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'ORANGE':
        return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'YELLOW':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'GREEN':
        return 'bg-green-100 text-green-800 border-green-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getSeverityBgColor = (severity: string) => {
    switch (severity) {
      case 'RED':
        return 'bg-red-50'
      case 'ORANGE':
        return 'bg-orange-50'
      case 'YELLOW':
        return 'bg-yellow-50'
      case 'GREEN':
        return 'bg-green-50'
      default:
        return 'bg-gray-50'
    }
  }

  const getSeverityBorderColor = (severity: string) => {
    switch (severity) {
      case 'RED':
        return 'border-red-500'
      case 'ORANGE':
        return 'border-orange-500'
      case 'YELLOW':
        return 'border-yellow-500'
      case 'GREEN':
        return 'border-green-500'
      default:
        return 'border-gray-500'
    }
  }

  const getWaterLevelInfo = (level: string) => {
    const levels: Record<string, string> = {
      'ankle': 'Ankle Level',
      'knee': 'Knee Level',
      'waist': 'Waist Level',
      'chest': 'Chest Level'
    }
    return levels[level.toLowerCase()] || level
  }

  const handleRefresh = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8000/reports/')
      if (response.ok) {
        const data = await response.json()
        setReports(data)
        setLastUpdated(new Date())
        setError(null)
      }
    } catch (err) {
      setError('Failed to refresh reports')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Header Section */}
        <div className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Disaster Reports Dashboard</h1>
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 text-secondary ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            <p className="text-muted-foreground">Real-time monitoring of disaster reports across Tamil Nadu</p>
            {lastUpdated && (
              <p className="text-xs text-muted-foreground mt-2">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </p>
            )}
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-lg p-4">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-800">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Reports</p>
                  <p className="text-3xl font-bold text-foreground">{stats.total}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Critical (RED)</p>
                  <p className="text-3xl font-bold text-red-600">{stats.red}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High (ORANGE)</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.orange}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-500" />
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Medium (YELLOW)</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.yellow}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-yellow-500" />
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Low (GREEN)</p>
                  <p className="text-3xl font-bold text-green-600">{stats.green}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-secondary" />
                <h3 className="font-semibold text-foreground">Search & Filter</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Search Location or ID</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search by area name or report ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Severity Filter */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Filter by Severity</label>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value)}
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="all">All Severities</option>
                    <option value="RED">Critical (RED)</option>
                    <option value="ORANGE">High (ORANGE)</option>
                    <option value="YELLOW">Medium (YELLOW)</option>
                    <option value="GREEN">Low (GREEN)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="max-w-7xl mx-auto px-4 pb-12">
          {loading && !reports.length ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin">
                <RefreshCw className="w-8 h-8 text-primary" />
              </div>
              <p className="ml-3 text-muted-foreground">Loading reports...</p>
            </div>
          ) : filteredReports.length > 0 ? (
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  className={`${getSeverityBgColor(report.severity)} border-l-4 ${getSeverityBorderColor(report.severity)} rounded-lg border-r border-t border-b border-border p-6 hover:shadow-lg transition-all`}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-xl font-bold text-foreground">{report.street_name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getSeverityColor(report.severity)}`}>
                          {report.severity}
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                          Score: {report.priority_score}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>Water Level: {getWaterLevelInfo(report.water_level)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Report ID</p>
                      <p className="font-bold text-foreground text-lg">#{report.id}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-4 border-t border-border/30">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-secondary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Total People</p>
                        <p className="font-bold text-foreground">{report.total_people}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Women</p>
                      <p className="font-bold text-foreground">{report.women}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Pregnant</p>
                      <p className="font-bold text-red-600">{report.pregnant}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Children</p>
                      <p className="font-bold text-orange-600">{report.children}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Elderly</p>
                      <p className="font-bold text-yellow-600">{report.elderly}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : searchTerm || filterSeverity !== 'all' ? (
            <div className="bg-card rounded-lg border border-border p-12 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No reports found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="bg-card rounded-lg border border-border p-12 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No reports yet</h3>
              <p className="text-muted-foreground">Reports submitted by users will appear here. Submit a report to get started.</p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
