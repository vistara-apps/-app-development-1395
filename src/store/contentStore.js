import { create } from 'zustand'

export const useContentStore = create((set, get) => ({
  projects: [
    { id: 1, name: 'Personal Brand', description: 'My personal content strategy' },
    { id: 2, name: 'Client: TechCorp', description: 'B2B technology content' }
  ],
  currentProject: null,
  contentItems: [],
  experiments: [],
  
  setCurrentProject: (project) => set({ currentProject: project }),
  
  addContentItem: (item) => set((state) => ({
    contentItems: [...state.contentItems, { ...item, id: Date.now() }]
  })),
  
  updateContentItem: (id, updates) => set((state) => ({
    contentItems: state.contentItems.map(item => 
      item.id === id ? { ...item, ...updates } : item
    )
  })),
  
  addExperiment: (experiment) => set((state) => ({
    experiments: [...state.experiments, { ...experiment, id: Date.now() }]
  })),
  
  getContentByProject: (projectId) => {
    const { contentItems } = get()
    return contentItems.filter(item => item.projectId === projectId)
  }
}))