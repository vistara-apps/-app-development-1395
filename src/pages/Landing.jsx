import React from 'react'
import { PenTool, Zap, Calendar, BarChart3, Users, CheckCircle } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

export function Landing() {
  const { login } = useAuthStore()

  const handleGetStarted = () => {
    login({ id: 1, email: 'demo@creatorflow.ai', name: 'Demo User' })
  }

  const features = [
    {
      icon: PenTool,
      title: 'AI Content Generation',
      description: 'Generate data-driven content ideas and strategic briefs tailored to your audience.'
    },
    {
      icon: Zap,
      title: 'Multi-Format Creation',
      description: 'Create social media captions, long-form posts, video scripts, and thumbnail concepts.'
    },
    {
      icon: Calendar,
      title: 'Unified Scheduling',
      description: 'Plan, schedule, and publish content across multiple social media platforms.'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track content performance with detailed analytics and cohort analysis.'
    },
    {
      icon: Users,
      title: 'A/B Testing',
      description: 'Automate experiments to optimize content performance and engagement.'
    }
  ]

  const plans = [
    {
      name: 'Creator',
      price: '$49',
      features: [
        'AI content generation',
        '5 social accounts',
        'Basic analytics',
        '100 AI credits/month'
      ]
    },
    {
      name: 'Team',
      price: '$199',
      features: [
        'Everything in Creator',
        '15 social accounts',
        'Advanced analytics',
        '500 AI credits/month',
        'Team collaboration'
      ],
      popular: true
    },
    {
      name: 'Agency',
      price: '$499',
      features: [
        'Everything in Team',
        'Unlimited social accounts',
        'White-label options',
        '2000 AI credits/month',
        'Priority support'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-orange-300">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <PenTool className="w-8 h-8 text-purple-600" />
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6">
              CreatorFlow AI
            </h1>
            
            <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Your AI-powered co-pilot for data-driven content creation and cross-platform growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleGetStarted}
                className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Start Free Trial
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-200">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to scale your content
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From AI-powered ideation to cross-platform publishing and performance optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="w-12 h-12 bg-gradient-main rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Choose your plan
            </h2>
            <p className="text-xl text-gray-600">
              Start free, then scale as you grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-2xl ${
                  plan.popular 
                    ? 'bg-gradient-main text-white shadow-2xl scale-105' 
                    : 'bg-white shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="text-center mb-4">
                    <span className="px-3 py-1 bg-white text-purple-600 text-sm font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                    {plan.name}
                  </h3>
                  <div className="text-4xl font-bold mb-1">
                    {plan.price}
                    <span className="text-lg font-normal">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className={`w-5 h-5 mr-3 ${plan.popular ? 'text-white' : 'text-green-500'}`} />
                      <span className={plan.popular ? 'text-white' : 'text-gray-600'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleGetStarted}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? 'bg-white text-purple-600 hover:bg-gray-100'
                      : 'bg-gradient-main text-white hover:shadow-lg'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}