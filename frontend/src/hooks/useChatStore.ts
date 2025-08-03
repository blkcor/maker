import { create } from 'zustand'
import { ChatMessage, ComponentConfig } from '@shared/types'

interface ChatStore {
  messages: ChatMessage[]
  isConnected: boolean
  isLoading: boolean
  components: ComponentConfig[]
  
  // Actions
  addMessage: (message: ChatMessage) => void
  setConnected: (connected: boolean) => void
  setLoading: (loading: boolean) => void
  addComponent: (component: ComponentConfig) => void
  updateComponent: (id: string, updates: Partial<ComponentConfig>) => void
  clearMessages: () => void
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isConnected: false,
  isLoading: false,
  components: [],
  
  addMessage: (message) => 
    set((state) => ({ 
      messages: [...state.messages, message] 
    })),
  
  setConnected: (connected) => 
    set({ isConnected: connected }),
  
  setLoading: (loading) => 
    set({ isLoading: loading }),
  
  addComponent: (component) =>
    set((state) => ({
      components: [...state.components, component]
    })),
  
  updateComponent: (id, updates) =>
    set((state) => ({
      components: state.components.map(comp =>
        comp.id === id ? { ...comp, ...updates } : comp
      )
    })),
  
  clearMessages: () => 
    set({ messages: [], components: [] })
}))