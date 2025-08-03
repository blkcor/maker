import React, { useState, useRef, useEffect } from 'react'
import { Input, Button, Badge, Typography, Space } from 'antd'
import { SendOutlined, ClearOutlined } from '@ant-design/icons'
import { useChatStore } from '@/hooks/useChatStore'
import { useWebSocket } from '@/hooks/useWebSocket'
import { ChatMessage } from '@shared/types'
import { v4 as uuidv4 } from 'uuid'

const { TextArea } = Input
const { Text } = Typography

export const ChatPanel: React.FC = () => {
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { messages, isConnected, isLoading, clearMessages } = useChatStore()
  const { sendMessage } = useWebSocket()

  // 自动滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim() || !isConnected) return

    const message: ChatMessage = {
      id: uuidv4(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: Date.now()
    }

    sendMessage(message)
    setInputValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="chat-panel">
      <div style={{ 
        padding: '16px', 
        borderBottom: '1px solid #e8e8e8',
        background: 'white'
      }}>
        <Space>
          <Typography.Title level={4} style={{ margin: 0 }}>
            💬 AI助手
          </Typography.Title>
          <Badge 
            status={isConnected ? 'success' : 'error'} 
            text={isConnected ? '已连接' : '未连接'} 
          />
          <Button 
            icon={<ClearOutlined />} 
            onClick={clearMessages}
            type="text"
            size="small"
          >
            清空
          </Button>
        </Space>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            color: '#999', 
            marginTop: 60 
          }}>
            <h3>👋 你好！我是你的AI开发助手</h3>
            <p>试试说：</p>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0, 
              marginTop: 16 
            }}>
              <li>• "创建一个登录按钮"</li>
              <li>• "做一个用户注册表单"</li>
              <li>• "帮我做一个标题"</li>
            </ul>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message-item message-${message.type}`}
          >
            <div className={`message-bubble ${message.type}`}>
              <div style={{ whiteSpace: 'pre-wrap' }}>
                {message.content}
              </div>
              <div style={{ 
                fontSize: 11, 
                opacity: 0.6, 
                marginTop: 4 
              }}>
                {formatTime(message.timestamp)}
                {message.metadata?.intent && (
                  <span style={{ marginLeft: 8 }}>
                    🎯 {message.metadata.intent}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message-item message-assistant">
            <div className="message-bubble assistant">
              <Text type="secondary">AI正在思考中...</Text>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input">
        <Space.Compact style={{ width: '100%' }}>
          <TextArea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入你的需求，比如：创建一个按钮"
            autoSize={{ minRows: 1, maxRows: 4 }}
            disabled={!isConnected}
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleSend}
            disabled={!inputValue.trim() || !isConnected || isLoading}
            style={{ height: 'auto' }}
          >
            发送
          </Button>
        </Space.Compact>
      </div>
    </div>
  )
}