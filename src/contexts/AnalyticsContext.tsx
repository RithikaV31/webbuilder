import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react'
import { useAuth } from './AuthContext'

export interface VisitorData {
  id: string
  userId: string
  userEmail: string
  timestamp: string
  page: string
  userAgent: string
  ipAddress: string
  sessionId: string
}

export interface PageVisit {
  page: string
  count: number
  lastVisit: string
}

export interface UserVisitStats {
  userId: string
  userEmail: string
  totalVisits: number
  lastVisit: string
  visitHistory: VisitorData[]
}

interface AnalyticsContextType {
  visitors: VisitorData[]
  pageVisits: PageVisit[]
  userStats: UserVisitStats[]
  totalVisitors: number
  todayVisitors: number
  currentUserVisits: number
  uniqueVisitors: number
  trackVisit: (page: string) => void
  getUserVisitCount: (userId: string) => number
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined)

// Storage key for persisting analytics data
const ANALYTICS_STORAGE_KEY = 'website-analytics-data'

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  // Load initial data from localStorage or start with empty array
  const [visitors, setVisitors] = useState<VisitorData[]>(() => {
    try {
      const stored = localStorage.getItem(ANALYTICS_STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        console.log('Analytics: Loaded from localStorage:', {
          totalVisits: parsed.length,
          uniqueUsers: new Set(parsed.map((v: VisitorData) => v.userId)).size,
          users: [...new Set(parsed.map((v: VisitorData) => v.userEmail))]
        })
        return parsed
      }
    } catch (error) {
      console.error('Analytics: Error loading from localStorage:', error)
    }
    console.log('Analytics: Starting with empty state')
    return []
  })

  const [currentSessionId, setCurrentSessionId] = useState(`session-${Date.now()}-${Math.random()}`)
  const [lastTrackedVisit, setLastTrackedVisit] = useState<{userId: string, page: string, timestamp: number} | null>(null)
  const { user } = useAuth()

  // Use ref to track previous user to avoid unnecessary session changes
  const previousUserRef = useRef(user?.id)

  // Generate new session ID when user changes - FIXED: Added proper dependencies
  useEffect(() => {
    if (user && user.id !== previousUserRef.current) {
      const newSessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      setCurrentSessionId(newSessionId)
      previousUserRef.current = user.id
      console.log('Analytics: New session started for user:', user.email, 'userId:', user.id, 'sessionId:', newSessionId)
    }
  }, [user?.id]) // Only depend on user.id changes

  // Save to localStorage whenever visitors data changes - FIXED: Only save when visitors actually change
  useEffect(() => {
    if (visitors.length > 0) {
      try {
        localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(visitors))
        console.log('Analytics: Saved to localStorage:', {
          totalVisits: visitors.length,
          uniqueUsers: new Set(visitors.map(v => v.userId)).size
        })
      } catch (error) {
        console.error('Analytics: Error saving to localStorage:', error)
      }
    }
  }, [visitors]) // Only depend on visitors array

  // Memoized trackVisit function to prevent unnecessary recreations
  const trackVisit = useCallback((page: string) => {
    // EXCLUDE admin visits from analytics completely
    if (!user || user.email === 'admin@builder.com') {
      console.log('Analytics: Skipping admin visit tracking for:', user?.email)
      return
    }
    
    // Prevent duplicate tracking within 5 seconds for same user and page
    const now = Date.now()
    if (lastTrackedVisit && 
        lastTrackedVisit.userId === user.id && 
        lastTrackedVisit.page === page && 
        (now - lastTrackedVisit.timestamp) < 5000) {
      console.log('Analytics: Skipping duplicate visit tracking (too recent):', user.email, page)
      return
    }
    
    console.log('Analytics: Tracking visit for user:', user.email, 'userId:', user.id, 'page:', page)
    
    const newVisit: VisitorData = {
      id: `visit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      userEmail: user.email || '',
      timestamp: new Date().toISOString(),
      page,
      userAgent: navigator.userAgent,
      ipAddress: '192.168.1.' + Math.floor(Math.random() * 255), // Demo IP
      sessionId: currentSessionId
    }
    
    // Update last tracked visit
    setLastTrackedVisit({
      userId: user.id,
      page,
      timestamp: now
    })
    
    // Add new visit to the beginning of the array (most recent first)
    setVisitors(prevVisitors => {
      const updatedVisitors = [newVisit, ...prevVisitors]
      console.log('Analytics: Visit tracked successfully:', {
        totalVisits: updatedVisitors.length,
        uniqueUsers: new Set(updatedVisitors.map(v => v.userId)).size,
        uniqueEmails: [...new Set(updatedVisitors.map(v => v.userEmail))],
        uniqueUserIds: [...new Set(updatedVisitors.map(v => v.userId))],
        newVisit: {
          userId: newVisit.userId,
          userEmail: newVisit.userEmail,
          page: newVisit.page
        }
      })
      return updatedVisitors
    })
  }, [user, lastTrackedVisit, currentSessionId]) // Proper dependencies

  // Memoized getUserVisitCount function
  const getUserVisitCount = useCallback((userId: string): number => {
    return visitors.filter(visitor => visitor.userId === userId).length
  }, [visitors]) // Only depend on visitors

  // Calculate page visits - FIXED: Proper memoization
  const pageVisits: PageVisit[] = React.useMemo(() => {
    const pageMap = new Map<string, { count: number; lastVisit: string }>()
    
    visitors.forEach(visitor => {
      const existing = pageMap.get(visitor.page)
      if (existing) {
        pageMap.set(visitor.page, {
          count: existing.count + 1,
          lastVisit: visitor.timestamp > existing.lastVisit ? visitor.timestamp : existing.lastVisit
        })
      } else {
        pageMap.set(visitor.page, {
          count: 1,
          lastVisit: visitor.timestamp
        })
      }
    })
    
    const result = Array.from(pageMap.entries())
      .map(([page, data]) => ({
        page,
        count: data.count,
        lastVisit: data.lastVisit
      }))
      .sort((a, b) => b.count - a.count)
    
    console.log('Analytics: Page visits calculated:', result.length, 'pages')
    return result
  }, [visitors]) // Only depend on visitors

  // Calculate user statistics - properly accumulate user data - FIXED: Proper memoization
  const userStats: UserVisitStats[] = React.useMemo(() => {
    const userMap = new Map<string, UserVisitStats>()
    
    // Process visitors in chronological order (oldest first) to build proper history
    const chronologicalVisitors = [...visitors].reverse()
    
    chronologicalVisitors.forEach(visitor => {
      const existing = userMap.get(visitor.userId)
      if (existing) {
        // Update existing user stats
        existing.totalVisits += 1
        existing.lastVisit = visitor.timestamp > existing.lastVisit ? visitor.timestamp : existing.lastVisit
        existing.visitHistory.push(visitor)
      } else {
        // Create new user stats
        userMap.set(visitor.userId, {
          userId: visitor.userId,
          userEmail: visitor.userEmail,
          totalVisits: 1,
          lastVisit: visitor.timestamp,
          visitHistory: [visitor]
        })
      }
    })
    
    const result = Array.from(userMap.values()).sort((a, b) => b.totalVisits - a.totalVisits)
    console.log('Analytics: User stats calculated:', result.length, 'users')
    return result
  }, [visitors]) // Only depend on visitors

  // Calculate unique visitors (count unique user IDs) - FIXED: Proper memoization
  const uniqueVisitors = React.useMemo(() => {
    const uniqueUserIds = new Set(visitors.map(visitor => visitor.userId))
    const count = uniqueUserIds.size
    console.log('Analytics: Unique visitors calculated:', count, 'from', visitors.length, 'total visits')
    return count
  }, [visitors]) // Only depend on visitors

  // Calculate today's unique visitors - FIXED: Proper memoization
  const todayVisitors = React.useMemo(() => {
    const today = new Date().toDateString()
    const todayVisits = visitors.filter(visitor => 
      new Date(visitor.timestamp).toDateString() === today
    )
    // Count unique users for today
    const uniqueTodayUsers = new Set(todayVisits.map(v => v.userId))
    const count = uniqueTodayUsers.size
    console.log('Analytics: Today visitors calculated:', count, 'from', todayVisits.length, 'visits today')
    return count
  }, [visitors]) // Only depend on visitors

  // Calculate current user's visit count (0 for admin) - FIXED: Proper memoization
  const currentUserVisits = React.useMemo(() => {
    if (!user || user.email === 'admin@builder.com') return 0
    const count = visitors.filter(visitor => visitor.userId === user.id).length
    console.log('Analytics: Current user visits:', count, 'for user:', user.email)
    return count
  }, [visitors, user?.id, user?.email]) // Only depend on visitors and specific user properties

  // Memoized context value to prevent unnecessary re-renders
  const value = React.useMemo(() => ({
    visitors,
    pageVisits,
    userStats,
    totalVisitors: uniqueVisitors,
    todayVisitors,
    currentUserVisits,
    uniqueVisitors,
    trackVisit,
    getUserVisitCount
  }), [
    visitors,
    pageVisits,
    userStats,
    uniqueVisitors,
    todayVisitors,
    currentUserVisits,
    trackVisit,
    getUserVisitCount
  ])

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  )
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext)
  if (context === undefined) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider')
  }
  return context
}