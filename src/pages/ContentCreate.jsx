import React, { useState } from 'react'
import { Wand2, Send, Lightbulb, FileText, Video, Image } from 'lucide-react'
import { useContentStore } from '../store/contentStore'
import { generateContent } from '../services/aiService'

const contentTypes = [
  { id: 'caption', name: 'Social Caption', icon: FileText },
  { id: 'post', name: 'Long-form Post', icon: FileText },
  { id: 'script', name: 'Video Script', icon: Video },
  { id: 'visual', name: 'Visual Concept', icon: Image },
]

const platforms = [
  { id: 'instagram', name: 'Instagram' },
  { id: 'twitter', name: 'Twitter/X' },
  { id: 'linkedin', name: 'LinkedIn' },
  { id: 'tiktok', name: 'TikTok' },
  { id: 'youtube', name: 'YouTube' },
]

const tones = [
  'Professional', 'Casual', 'Humorous', 'Inspirational', 
  'Educational', 'Conversational', 'Bold', 'Friendly'
]

export function ContentCreate() {
  const [selectedType, setSelectedType] = useState('caption')
  const [prompt, setPrompt] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState(['instagram'])
  const [tone, setTone] = useState('Professional')
  const [targetAudience, setTargetAudience] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState('')
  
  const { addContentItem, projects, currentProject } = useContentStore()

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    setIsGenerating(true)
    try {
      const content = await generateContent({
        type: selectedType,
        prompt,
        tone,
        targetAudience,
        platforms: selectedPlatforms
      })
      setGeneratedContent(content)
    } catch (error) {
      console.error('Error generating content:', error)
      setGeneratedContent('Sorry, there was an error generating content. Please try again.')
    }
    setIsGenerating(false)
  }

  const handleSaveContent = () => {
    if (!generatedContent) return
    
    const newContent = {
      title: prompt.slice(0, 50) + (prompt.length > 50 ? '...' : ''),
      type: selectedType,
      generatedText: generatedContent,
      platforms: selectedPlatforms,
      tone,
      targetAudience,
      status: 'draft',
      projectId: currentProject?.id || projects[0]?.id,
      createdAt: new Date().toISOString()
    }
    
    addContentItem(newContent)
    
    // Reset form
    setPrompt('')
    setGeneratedContent('')
    setTargetAudience('')
  }

  const togglePlatform = (platformId) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Create Content</h1>
        <p className="text-text-secondary mt-1">Generate AI-powered content for your social media platforms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-surface p-6 rounded-lg shadow-card space-y-6">
          <h2 className="text-xl font-semibold text-text-primary">Content Settings</h2>
          
          {/* Content Type */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">Content Type</label>
            <div className="grid grid-cols-2 gap-3">
              {contentTypes.map((type) => {
                const Icon = type.icon
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedType === type.id
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-sm font-medium">{type.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Platforms */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">Target Platforms</label>
            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => togglePlatform(platform.id)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedPlatforms.includes(platform.id)
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  {platform.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tone */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {tones.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">Target Audience</label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g., Small business owners, Gen Z creators, B2B marketers"
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Prompt */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">Content Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to create. Be specific about your topic, key points, or call-to-action..."
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full flex items-center justify-center px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5 mr-2" />
                Generate Content
              </>
            )}
          </button>
        </div>

        {/* Output Panel */}
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Generated Content</h2>
            {generatedContent && (
              <button
                onClick={handleSaveContent}
                className="flex items-center px-3 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
              >
                <Send className="w-4 h-4 mr-2" />
                Save
              </button>
            )}
          </div>
          
          <div className="min-h-[400px] p-4 border-2 border-dashed border-gray-200 rounded-lg">
            {generatedContent ? (
              <div className="whitespace-pre-wrap text-text-primary">
                {generatedContent}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-center">
                <div>
                  <Lightbulb className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-text-secondary">Your AI-generated content will appear here</p>
                  <p className="text-sm text-text-secondary mt-1">Fill out the form and click "Generate Content" to get started</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}