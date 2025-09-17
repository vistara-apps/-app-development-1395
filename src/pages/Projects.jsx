import React, { useState } from 'react'
import { Plus, FolderOpen, Users, Calendar, MoreVertical, Edit, Trash2, Settings } from 'lucide-react'
import { useContentStore } from '../store/contentStore'

export function Projects() {
  const { projects, currentProject, setCurrentProject, addProject } = useContentStore()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newProject, setNewProject] = useState({ name: '', description: '' })

  const handleCreateProject = (e) => {
    e.preventDefault()
    if (!newProject.name.trim()) return
    
    const project = {
      id: Date.now(),
      name: newProject.name,
      description: newProject.description,
      createdAt: new Date().toISOString(),
      memberCount: 1,
      contentCount: 0
    }
    
    // Add to store (would normally make API call)
    setNewProject({ name: '', description: '' })
    setShowCreateForm(false)
  }

  const projectStats = [
    { label: 'Total Projects', value: projects.length },
    { label: 'Active Content', value: '24' },
    { label: 'Team Members', value: '3' },
    { label: 'This Month', value: '12' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
          <p className="text-text-secondary mt-1">Organize your content creation by project or client</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {projectStats.map((stat, index) => (
          <div key={index} className="bg-surface p-4 rounded-lg shadow-card">
            <p className="text-sm text-text-secondary">{stat.label}</p>
            <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Create Project Form */}
      {showCreateForm && (
        <div className="bg-surface p-6 rounded-lg shadow-card border-2 border-primary/20">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Project</h3>
          <form onSubmit={handleCreateProject} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Project Name</label>
              <input
                type="text"
                value={newProject.name}
                onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Personal Brand, Client: TechCorp"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Description</label>
              <textarea
                value={newProject.description}
                onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Brief description of this project..."
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Create Project
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 text-text-secondary rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className={`bg-surface p-6 rounded-lg shadow-card border-2 transition-all cursor-pointer ${
              currentProject?.id === project.id 
                ? 'border-primary bg-primary/5' 
                : 'border-transparent hover:border-gray-200'
            }`}
            onClick={() => setCurrentProject(project)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-orange rounded-lg flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-white" />
              </div>
              <div className="relative">
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-text-primary mb-2">{project.name}</h3>
            <p className="text-text-secondary text-sm mb-4 line-clamp-2">{project.description}</p>
            
            <div className="flex items-center justify-between text-sm text-text-secondary">
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                <span>1 member</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>0 content</span>
              </div>
            </div>
            
            {currentProject?.id === project.id && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <button className="flex-1 flex items-center justify-center px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                  <button className="px-3 py-2 border border-gray-300 text-text-secondary rounded-lg hover:bg-gray-50 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {projects.length === 0 && !showCreateForm && (
        <div className="text-center py-12">
          <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">No projects yet</h3>
          <p className="text-text-secondary mb-6">Create your first project to start organizing your content</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create First Project
          </button>
        </div>
      )}
    </div>
  )
}