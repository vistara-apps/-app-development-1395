import React, { useState } from 'react'
import { BarChart3, TrendingUp, Users, Heart, MessageCircle, Share, Eye } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const performanceData = [
  { name: 'Mon', engagement: 4.2, reach: 1200, clicks: 45 },
  { name: 'Tue', engagement: 3.8, reach: 1100, clicks: 38 },
  { name: 'Wed', engagement: 5.1, reach: 1400, clicks: 52 },
  { name: 'Thu', engagement: 4.7, reach: 1350, clicks: 48 },
  { name: 'Fri', engagement: 6.2, reach: 1600, clicks: 67 },
  { name: 'Sat', engagement: 5.8, reach: 1550, clicks: 62 },
  { name: 'Sun', engagement: 4.9, reach: 1300, clicks: 51 },
]

const platformData = [
  { name: 'Instagram', value: 35, color: '#E1306C' },
  { name: 'Twitter', value: 25, color: '#1DA1F2' },
  { name: 'LinkedIn', value: 20, color: '#0077B5' },
  { name: 'TikTok', value: 15, color: '#000000' },
  { name: 'YouTube', value: 5, color: '#FF0000' },
]

const topContent = [
  {
    id: 1,
    title: "5 Tips for Better Social Media Engagement",
    platform: "Instagram",
    engagement: 8.4,
    reach: 2400,
    likes: 156,
    comments: 23,
    shares: 18
  },
  {
    id: 2,
    title: "Behind the Scenes: Our Creative Process",
    platform: "TikTok",
    engagement: 7.2,
    reach: 1800,
    likes: 134,
    comments: 19,
    shares: 12
  },
  {
    id: 3,
    title: "Industry Insights: What's Coming in 2024",
    platform: "LinkedIn",
    engagement: 6.8,
    reach: 1600,
    likes: 89,
    comments: 15,
    shares: 24
  }
]

export function Analytics() {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('engagement')

  const metrics = [
    {
      name: 'Total Reach',
      value: '125.4K',
      change: '+12.5%',
      changeType: 'increase',
      icon: Users
    },
    {
      name: 'Engagement Rate',
      value: '4.8%',
      change: '+2.1%',
      changeType: 'increase',
      icon: Heart
    },
    {
      name: 'Total Clicks',
      value: '2,847',
      change: '+8.3%',
      changeType: 'increase',
      icon: Eye
    },
    {
      name: 'Avg. Comments',
      value: '18.2',
      change: '+5.7%',
      changeType: 'increase',
      icon: MessageCircle
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-1">Track your content performance and audience insights</p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.name} className="bg-surface p-6 rounded-lg shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">{metric.name}</p>
                  <p className="text-2xl font-bold text-text-primary">{metric.value}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-blue rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${
                  metric.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change}
                </span>
                <span className="text-sm text-text-secondary ml-2">vs last period</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary">Performance Trends</h3>
            <div className="flex space-x-2">
              {['engagement', 'reach', 'clicks'].map((metric) => (
                <button
                  key={metric}
                  onClick={() => setSelectedMetric(metric)}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    selectedMetric === metric
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  {metric.charAt(0).toUpperCase() + metric.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey={selectedMetric} 
                  stroke="#667eea" 
                  strokeWidth={3}
                  dot={{ fill: '#667eea', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Platform Distribution</h3>
          
          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {platformData.map((platform) => (
              <div key={platform.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: platform.color }}
                  />
                  <span className="text-sm text-text-primary">{platform.name}</span>
                </div>
                <span className="text-sm font-medium text-text-primary">{platform.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Content */}
      <div className="bg-surface p-6 rounded-lg shadow-card">
        <h3 className="text-lg font-semibold text-text-primary mb-6">Top Performing Content</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Content</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Platform</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Engagement</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Reach</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Interactions</th>
              </tr>
            </thead>
            <tbody>
              {topContent.map((content) => (
                <tr key={content.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <p className="font-medium text-text-primary">{content.title}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {content.platform}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-green-600">{content.engagement}%</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-text-primary">{content.reach.toLocaleString()}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span className="flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        {content.likes}
                      </span>
                      <span className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        {content.comments}
                      </span>
                      <span className="flex items-center">
                        <Share className="w-4 h-4 mr-1" />
                        {content.shares}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audience Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Best Posting Times</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { hour: '6AM', engagement: 2.1 },
                { hour: '9AM', engagement: 4.5 },
                { hour: '12PM', engagement: 6.2 },
                { hour: '3PM', engagement: 5.8 },
                { hour: '6PM', engagement: 7.1 },
                { hour: '9PM', engagement: 5.2 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="engagement" fill="#667eea" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Content Type Performance</h3>
          <div className="space-y-4">
            {[
              { type: 'Video', performance: 85, color: 'bg-blue-500' },
              { type: 'Images', performance: 72, color: 'bg-purple-500' },
              { type: 'Carousels', performance: 68, color: 'bg-green-500' },
              { type: 'Text Posts', performance: 54, color: 'bg-orange-500' },
            ].map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <span className="text-text-primary font-medium">{item.type}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${item.color}`}
                      style={{ width: `${item.performance}%` }}
                    />
                  </div>
                  <span className="text-text-secondary text-sm w-8">{item.performance}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}