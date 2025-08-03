import React from 'react'
import { ChatPanel } from './components/ChatPanel'
import { PreviewPanel } from './components/PreviewPanel'

function App() {
  return (
    <div className="layout-container">
      <ChatPanel />
      <PreviewPanel />
    </div>
  )
}

export default App