import React from 'react'
import { PlusCircle, TrendingUp, Calendar, Users, BarChart3 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useContentStore } from '../store/contentStore'

export function Dashboard() {
  const navigate = useNavigate()
  const { projects, contentItems } = useContentStore()

  const stats = [
    {
      name: 'Total Content',
      value: contentItems.length.toString(),
      change: '+12%',
      changeType: 'increase',
      icon: BarChart3
    },
    {
      name: 'Published This Month',
      value: '24',
      change: '+8%',
      changeType: 'increase',
      icon: Calendar
    },
    {
      name: 'Avg. Engagement',
      value: '4.2%',
      change: '+2.1%',
      changeType: 'increase',
      icon: TrendingUp
    },
    {
      name: 'Total Reach',
      value: '125K',
      change: '+15%',
      changeType: 'increase',
      icon: Users
    }
  ]

  const recentContent = contentItems.slice(-5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">Welcome back! Here's what's happening with your content.</p>
        </div>
        <button
          onClick={() => navigate('/create')}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Create Content
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-surface p-6 rounded-lg shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-blue rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-text-secondary ml-2">from last month</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Content */}
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Recent Content</h3>
            <button 
              onClick={() => navigate('/calendar')}
              className="text-sm text-primary hover:text-primary/80"
            >
              View all
            </button>
          </div>
          
          <div className="space-y-3">
            {recentContent.length > 0 ? (
              recentContent.map((content) => (
                <div key={content.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-purple rounded-lg flex items-center justify-center mr-3">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-text-primary">{content.title}</p>
                    <p className="text-sm text-text-secondary">{content.type}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    content.status === 'published' 
                      ? 'bg-green-100 text-green-800'
                      : content.status === 'scheduled'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {content.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-text-secondary">No content yet. Create your first piece!</p>
                <button
                  onClick={() => navigate('/create')}
                  className="mt-2 text-primary hover:text-primary/80 font-medium"
                >
                  Get started
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Projects Overview */}
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Active Projects</h3>
            <button 
              onClick={() => navigate('/projects')}
              className="text-sm text-primary hover:text-primary/80"
            >
              Manage
            </button>
          </div>
          
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gradient-orange rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-semibold">{project.name[0]}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-text-primary">{project.name}</p>
                  <p className="text-sm text-text-secondary">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="bg-surface p-6 rounded-lg shadow-card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Content Performance Trend</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-text-secondary">Performance analytics will appear here</p>
            <button
              onClick={() => navigate('/analytics')}
              className="mt-2 text-primary hover:text-primary/80 font-medium"
            >
              View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}