import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Eye, Edit, Trash2 } from 'lucide-react'
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { useContentStore } from '../store/contentStore'
import { useNavigate } from 'react-router-dom'

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewMode, setViewMode] = useState('month') // month, week
  
  const { contentItems, updateContentItem } = useContentStore()
  const navigate = useNavigate()

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const dateFormat = "d"
  const rows = []
  let days = []
  let day = startDate
  let formattedDate = ""

  // Generate calendar grid
  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, dateFormat)
      const cloneDay = day
      
      // Get content for this day
      const dayContent = contentItems.filter(item => {
        if (!item.scheduledAt) return false
        const itemDate = new Date(item.scheduledAt)
        return isSameDay(itemDate, day)
      })

      days.push(
        <div
          key={day}
          className={`min-h-24 p-2 border border-gray-200 cursor-pointer transition-colors ${
            !isSameMonth(day, monthStart) 
              ? 'bg-gray-50 text-gray-400' 
              : isSameDay(day, selectedDate)
              ? 'bg-primary/10 border-primary'
              : 'bg-white hover:bg-gray-50'
          }`}
          onClick={() => setSelectedDate(cloneDay)}
        >
          <div className="flex justify-between items-start mb-1">
            <span className={`text-sm font-medium ${
              isSameDay(day, new Date()) ? 'text-primary' : ''
            }`}>
              {formattedDate}
            </span>
            {isSameDay(day, selectedDate) && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  navigate('/create')
                }}
                className="p-1 rounded-full bg-primary text-white hover:bg-primary/90"
              >
                <Plus className="w-3 h-3" />
              </button>
            )}
          </div>
          
          <div className="space-y-1">
            {dayContent.slice(0, 3).map((content) => (
              <div
                key={content.id}
                className={`text-xs p-1 rounded truncate ${
                  content.status === 'published' 
                    ? 'bg-green-100 text-green-800'
                    : content.status === 'scheduled'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
                title={content.title}
              >
                {content.title}
              </div>
            ))}
            {dayContent.length > 3 && (
              <div className="text-xs text-gray-500">
                +{dayContent.length - 3} more
              </div>
            )}
          </div>
        </div>
      )
      day = addDays(day, 1)
    }
    rows.push(
      <div key={day} className="grid grid-cols-7">
        {days}
      </div>
    )
    days = []
  }

  const selectedDayContent = contentItems.filter(item => {
    if (!item.scheduledAt) return false
    const itemDate = new Date(item.scheduledAt)
    return isSameDay(itemDate, selectedDate)
  })

  const handleStatusUpdate = (contentId, newStatus) => {
    updateContentItem(contentId, { status: newStatus })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Content Calendar</h1>
          <p className="text-text-secondary mt-1">Plan and schedule your content across platforms</p>
        </div>
        <button
          onClick={() => navigate('/create')}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Content
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3 bg-surface rounded-lg shadow-card">
          {/* Calendar Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold text-text-primary">
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <button
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentDate(new Date())}
                className="px-3 py-1 text-sm text-primary hover:bg-primary/10 rounded-lg"
              >
                Today
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="p-4">
            {/* Day Headers */}
            <div className="grid grid-cols-7 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="p-2 text-center text-sm font-medium text-text-secondary">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar Body */}
            <div className="space-y-0">
              {rows}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Selected Date */}
          <div className="bg-surface p-4 rounded-lg shadow-card">
            <h3 className="font-semibold text-text-primary mb-3">
              {format(selectedDate, 'EEEE, MMMM d')}
            </h3>
            
            {selectedDayContent.length > 0 ? (
              <div className="space-y-3">
                {selectedDayContent.map((content) => (
                  <div key={content.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-text-primary text-sm">{content.title}</h4>
                      <div className="flex space-x-1">
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <Eye className="w-3 h-3" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <Edit className="w-3 h-3" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-600">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-text-secondary mb-2">{content.type}</p>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        content.status === 'published' 
                          ? 'bg-green-100 text-green-800'
                          : content.status === 'scheduled'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {content.status}
                      </span>
                      {content.status === 'draft' && (
                        <button
                          onClick={() => handleStatusUpdate(content.id, 'scheduled')}
                          className="text-xs text-primary hover:text-primary/80"
                        >
                          Schedule
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-text-secondary text-sm">No content scheduled</p>
                <button
                  onClick={() => navigate('/create')}
                  className="mt-2 text-primary hover:text-primary/80 text-sm font-medium"
                >
                  Create content for this day
                </button>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-surface p-4 rounded-lg shadow-card">
            <h3 className="font-semibold text-text-primary mb-3">This Month</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Scheduled</span>
                <span className="font-medium">12</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Published</span>
                <span className="font-medium">24</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Drafts</span>
                <span className="font-medium">8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}