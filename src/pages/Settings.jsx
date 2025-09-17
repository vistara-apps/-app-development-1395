import React, { useState } from 'react'
import { User, Bell, Link, CreditCard, Shield, HelpCircle } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

export function Settings() {
  const { subscriptionTier, setSubscriptionTier } = useAuthStore()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'integrations', name: 'Integrations', icon: Link },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'security', name: 'Security', icon: Shield },
  ]

  const socialPlatforms = [
    { id: 'instagram', name: 'Instagram', connected: true, followers: '12.5K' },
    { id: 'twitter', name: 'Twitter/X', connected: true, followers: '8.2K' },
    { id: 'linkedin', name: 'LinkedIn', connected: false, followers: '-' },
    { id: 'tiktok', name: 'TikTok', connected: false, followers: '-' },
    { id: 'youtube', name: 'YouTube', connected: true, followers: '3.1K' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account preferences and integrations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="bg-surface p-6 rounded-lg shadow-card space-y-6">
              <h3 className="text-lg font-semibold text-text-primary">Profile Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Demo User"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="demo@creatorflow.ai"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text-primary mb-2">Bio</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about yourself and your content goals..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>
              </div>
              
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                Save Changes
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-surface p-6 rounded-lg shadow-card space-y-6">
              <h3 className="text-lg font-semibold text-text-primary">Notification Preferences</h3>
              
              <div className="space-y-4">
                {[
                  { label: 'Content Performance Alerts', description: 'Get notified when content performs exceptionally well' },
                  { label: 'Scheduling Reminders', description: 'Reminders about upcoming scheduled posts' },
                  { label: 'AI Content Suggestions', description: 'Weekly AI-generated content ideas' },
                  { label: 'Analytics Reports', description: 'Monthly performance summaries' },
                  { label: 'Team Activity', description: 'Updates from team members and collaborators' },
                ].map((notification, index) => (
                  <div key={index} className="flex items-start justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-text-primary">{notification.label}</p>
                      <p className="text-sm text-text-secondary">{notification.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={index < 3} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="bg-surface p-6 rounded-lg shadow-card space-y-6">
              <h3 className="text-lg font-semibold text-text-primary">Social Media Integrations</h3>
              
              <div className="space-y-4">
                {socialPlatforms.map((platform) => (
                  <div key={platform.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-blue rounded-lg flex items-center justify-center">
                        <span className="text-white font-semibold">{platform.name[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium text-text-primary">{platform.name}</p>
                        <p className="text-sm text-text-secondary">
                          {platform.connected ? `${platform.followers} followers` : 'Not connected'}
                        </p>
                      </div>
                    </div>
                    <button
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        platform.connected
                          ? 'bg-red-100 text-red-700 hover:bg-red-200'
                          : 'bg-primary text-white hover:bg-primary/90'
                      }`}
                    >
                      {platform.connected ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="bg-surface p-6 rounded-lg shadow-card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Current Plan</h3>
                
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-text-primary">{subscriptionTier} Plan</span>
                    <span className="text-2xl font-bold text-primary">$49<span className="text-sm font-normal">/month</span></span>
                  </div>
                  <p className="text-text-secondary text-sm">Perfect for individual creators</p>
                </div>
                
                <div className="mt-6 flex space-x-3">
                  <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Upgrade Plan
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-text-secondary rounded-lg hover:bg-gray-50 transition-colors">
                    Billing History
                  </button>
                </div>
              </div>

              <div className="bg-surface p-6 rounded-lg shadow-card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Usage This Month</h3>
                
                <div className="space-y-4">
                  {[
                    { label: 'AI Content Credits', used: 45, total: 100 },
                    { label: 'Social Accounts', used: 3, total: 5 },
                    { label: 'Team Members', used: 1, total: 1 },
                  ].map((usage, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-text-primary">{usage.label}</span>
                        <span className="text-text-secondary">{usage.used} / {usage.total}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${(usage.used / usage.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-surface p-6 rounded-lg shadow-card space-y-6">
              <h3 className="text-lg font-semibold text-text-primary">Security Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-text-primary mb-3">Change Password</h4>
                  <div className="space-y-3">
                    <input
                      type="password"
                      placeholder="Current password"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <input
                      type="password"
                      placeholder="New password"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <button className="mt-3 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Update Password
                  </button>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-text-primary mb-3">Two-Factor Authentication</h4>
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-text-primary">SMS Authentication</p>
                      <p className="text-sm text-text-secondary">Add an extra layer of security</p>
                    </div>
                    <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                      Enable
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}