import React, { useState, useMemo, useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useAnalytics } from '../contexts/AnalyticsContext'
import { BarChart3, Users, Eye, Calendar, TrendingUp, Globe, Clock, Monitor, User } from 'lucide-react'

const AnalyticsPage: React.FC = () => {
  const { user, logout } = useAuth()
  const { visitors, pageVisits, userStats, totalVisitors, todayVisitors, currentUserVisits, uniqueVisitors } = useAnalytics()
  const [timeFilter, setTimeFilter] = useState<'today' | 'week' | 'month' | 'all'>('all')
  const [showUserManagement, setShowUserManagement] = useState(false)
  
  // Mock user data - replace this with actual user data from your context
  const allUsers = useMemo(() => [
    {
      id: user?.id || '1',
      name: user?.name || 'Current User',
      email: user?.email || 'user@example.com',
      role: user?.email === 'admin@builder.com' ? 'admin' : 'user',
      phone: user?.phone || '+1234567890',
      createdAt: new Date().toISOString()
    },
    // Add more mock users for demonstration
    {
      id: '2',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'user',
      phone: '+1234567891',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: '3',
      name: 'Admin User',
      email: 'admin@builder.com',
      role: 'admin',
      phone: '+1234567892',
      createdAt: new Date(Date.now() - 172800000).toISOString()
    }
  ], [user])

  // Memoized function to clear analytics data
  const clearAnalyticsData = useCallback(() => {
    localStorage.removeItem('website-analytics-data')
    window.location.reload()
  }, [])

  // Memoized function to clear user data
  const clearUserData = useCallback(() => {
    localStorage.removeItem('auth-user')
    localStorage.removeItem('website-users')
    logout()
    window.location.reload()
  }, [logout])

  // Memoized function to get device type
  const getDeviceType = useCallback((userAgent: string) => {
    if (/Mobile|Android|iPhone|iPad/.test(userAgent)) return 'Mobile'
    if (/Tablet|iPad/.test(userAgent)) return 'Tablet'
    return 'Desktop'
  }, [])

  // Memoized function to format date
  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }, [])

  // Filter visitors based on time filter
  const filteredVisitors = useMemo(() => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

    return visitors.filter(visitor => {
      const visitDate = new Date(visitor.timestamp)
      switch (timeFilter) {
        case 'today':
          return visitDate >= today
        case 'week':
          return visitDate >= weekAgo
        case 'month':
          return visitDate >= monthAgo
        default:
          return true
      }
    })
  }, [visitors, timeFilter])

  // Calculate device statistics
  const deviceStats = useMemo(() => {
    const devices = filteredVisitors.reduce((acc, visitor) => {
      const device = getDeviceType(visitor.userAgent)
      acc[device] = (acc[device] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    return Object.entries(devices).map(([device, count]) => ({
      device,
      count,
      percentage: filteredVisitors.length > 0 ? Math.round((count / filteredVisitors.length) * 100) : 0
    }))
  }, [filteredVisitors, getDeviceType])

  // StatCard component moved outside to prevent re-creation on every render
  const StatCard: React.FC<{
    title: string
    value: string | number
    icon: React.ReactNode
    color: string
    subtitle?: string
  }> = useCallback(({ title, value, icon, color, subtitle }) => (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  ), [])

  // Time filter buttons handler
  const handleTimeFilterChange = useCallback((filter: 'today' | 'week' | 'month' | 'all') => {
    setTimeFilter(filter)
  }, [])

  // Toggle user management visibility
  const toggleUserManagement = useCallback(() => {
    setShowUserManagement(prev => !prev)
  }, [])

  // Debug logging - only in development and only when relevant data changes
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Page Debug:', {
        totalVisitors,
        todayVisitors,
        currentUserVisits,
        uniqueVisitors,
        userStatsCount: userStats.length,
        visitorsCount: visitors.length,
        currentUser: user?.email,
        timeFilter
      })
    }
  }, [totalVisitors, todayVisitors, currentUserVisits, uniqueVisitors, userStats.length, visitors.length, user?.email, timeFilter])

  return (
    <div className="space-y-6">
      {/* Authentication Status Banner */}
      <div className={`p-4 rounded-lg border ${
        user && user.email !== 'admin@builder.com'
          ? 'bg-green-50 border-green-200 text-green-800'
          : user?.email === 'admin@builder.com'
          ? 'bg-blue-50 border-blue-200 text-blue-800'
          : 'bg-yellow-50 border-yellow-200 text-yellow-800'
      }`}>
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            user && user.email !== 'admin@builder.com' 
              ? 'bg-green-500' 
              : user?.email === 'admin@builder.com'
              ? 'bg-blue-500'
              : 'bg-yellow-500'
          }`} />
          <p className="font-medium">
            {user?.email === 'admin@builder.com'
              ? 'Admin View - Admin visits are not tracked in analytics'
              : user 
              ? `Analytics Active - Tracking visits for ${user.email}` 
              : 'No Active User - Analytics tracking is disabled'
            }
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Website Analytics</h1>
          <p className="text-gray-600">Track visitor activity and page performance</p>
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-2 space-x-2">
              <button
                onClick={clearAnalyticsData}
                className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200"
              >
                Clear Analytics Data
              </button>
              <button
                onClick={clearUserData}
                className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200"
              >
                Reset User Data
              </button>
              <button
                onClick={toggleUserManagement}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
              >
                {showUserManagement ? 'Hide' : 'Show'} User Management
              </button>
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          {(['today', 'week', 'month', 'all'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => handleTimeFilterChange(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                timeFilter === filter
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* User Management Section */}
      {showUserManagement && (
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary-600" />
              <h2 className="text-lg font-semibold text-gray-900">User Management</h2>
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                {allUsers.length} Total Users
              </span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Visits
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {allUsers.map((userData) => {
                  const userVisitCount = visitors.filter(v => v.userId === userData.id).length;
                  return (
                    <tr key={userData.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            userData.role === 'admin' ? 'bg-red-100' : 'bg-blue-100'
                          }`}>
                            <User className={`w-4 h-4 ${
                              userData.role === 'admin' ? 'text-red-600' : 'text-blue-600'
                            }`} />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {userData.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {userData.email}
                            </div>
                          </div>
                          {user?.id === userData.id && (
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                              Current User
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          userData.role === 'admin' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {userData.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {userData.phone || 'Not provided'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(userData.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-900">
                            {userVisitCount}
                          </span>
                          <span className="text-xs text-gray-500">visits</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          title="Total Visitors"
          value={uniqueVisitors.toLocaleString()}
          icon={<Users className="w-6 h-6 text-white" />}
          color="bg-blue-500"
          subtitle="Unique users"
        />
        <StatCard
          title="Today's Visitors"
          value={todayVisitors.toLocaleString()}
          icon={<Calendar className="w-6 h-6 text-white" />}
          color="bg-green-500"
          subtitle="Unique users today"
        />
        <StatCard
          title="My Visits"
          value={currentUserVisits.toLocaleString()}
          icon={<User className="w-6 h-6 text-white" />}
          color="bg-indigo-500"
          subtitle="Your activity"
        />
        <StatCard
          title="Page Views"
          value={filteredVisitors.length.toLocaleString()}
          icon={<Eye className="w-6 h-6 text-white" />}
          color="bg-purple-500"
          subtitle={`Total visits ${timeFilter === 'all' ? '(all time)' : `(${timeFilter})`}`}
        />
        <StatCard
          title="Total Page Views"
          value={visitors.length.toLocaleString()}
          icon={<Globe className="w-6 h-6 text-white" />}
          color="bg-orange-500"
          subtitle="All visits"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Page Visits */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Page Visits</h2>
          </div>
          <div className="space-y-3">
            {pageVisits.length > 0 ? pageVisits.slice(0, 8).map((page) => (
              <div key={page.page} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900 capitalize">
                      {page.page}
                    </span>
                    <span className="text-sm text-gray-600">{page.count} visits</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{
                        width: `${Math.min((page.count / (pageVisits[0]?.count || 1)) * 100, 100)}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500">
                <BarChart3 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm">No page visits yet</p>
                <p className="text-xs text-gray-400 mt-1">Visit different sections to see analytics</p>
              </div>
            )}
          </div>
        </div>

        {/* User Visit Statistics */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">User Activity</h2>
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {userStats.length > 0 ? userStats.map((userStat) => (
              <div key={userStat.userId} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900 truncate">
                      {userStat.userEmail}
                      {user?.email === userStat.userEmail && (
                        <span className="ml-1 text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                          You
                        </span>
                      )}
                    </span>
                    <span className="text-sm text-gray-600">{userStat.totalVisits} visits</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-secondary-600 h-2 rounded-full"
                      style={{
                        width: `${Math.min((userStat.totalVisits / (userStats[0]?.totalVisits || 1)) * 100, 100)}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm">No user activity yet</p>
                <p className="text-xs text-gray-400 mt-1">Users will appear here after visiting pages</p>
              </div>
            )}
          </div>
        </div>

        {/* Device Stats */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Monitor className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Device Types</h2>
          </div>
          <div className="space-y-4">
            {deviceStats.length > 0 ? deviceStats.map((stat) => (
              <div key={stat.device} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary-600 rounded-full" />
                  <span className="text-sm font-medium text-gray-900">{stat.device}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-gray-900">{stat.count}</span>
                  <span className="text-xs text-gray-500 ml-1">({stat.percentage}%)</span>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500">
                <Monitor className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm">No device data yet</p>
                <p className="text-xs text-gray-400 mt-1">Device types will appear after visits</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Visitors */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Globe className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Recent Visitors</h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Device
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP Address
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredVisitors.length > 0 ? filteredVisitors.slice(0, 10).map((visitor) => (
                <tr key={visitor.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-900">
                        {visitor.userEmail}
                      </span>
                      {user?.email === visitor.userEmail && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                          You
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900 capitalize">
                      {visitor.page}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {formatDate(visitor.timestamp)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">
                      {getDeviceType(visitor.userAgent)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600 font-mono">
                      {visitor.ipAddress}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="text-gray-500">
                      <Globe className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p className="text-sm">No visitors yet</p>
                      <p className="text-xs text-gray-400 mt-1">Recent visitor activity will appear here</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage