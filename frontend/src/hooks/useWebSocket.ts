import { useEffect, useRef, useCallback } from 'react'
import { useChatStore } from './useChatStore'
import { WSMessage, ChatMessage, ComponentConfig } from '@shared/types'

const WS_URL = 'ws://localhost:3001/ws'

export const useWebSocket = () => {
  const wsRef = useRef<WebSocket | null>(null)
  const { addMessage, setConnected, setLoading, addComponent } = useChatStore()

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return
    }

    wsRef.current = new WebSocket(WS_URL)

    wsRef.current.onopen = () => {
      console.log('WebSocket连接已建立')
      setConnected(true)
    }

    wsRef.current.onmessage = (event) => {
      try {
        const message: WSMessage = JSON.parse(event.data)

        switch (message.type) {
          case 'chat':
            const chatMessage = message.payload as ChatMessage
            addMessage(chatMessage)

            // 处理组件创建动作
            if (chatMessage.metadata?.actions) {
              chatMessage.metadata.actions.forEach(action => {
                if (action.type === 'create' && action.target === 'component') {
                  addComponent(action.payload as ComponentConfig)
                }
              })
            }
            break

          case 'status':
            console.log('状态消息:', message.payload.message)
            break

          case 'error':
            console.error('服务器错误:', message.payload.message)
            break
        }
      } catch (error) {
        console.error('解析WebSocket消息失败:', error)
      }
    }

    wsRef.current.onclose = () => {
      console.log('WebSocket连接已关闭')
      setConnected(false)
      // 3秒后尝试重连
      setTimeout(connect, 3000)
    }

    wsRef.current.onerror = (error) => {
      console.error('WebSocket错误:', error)
      setConnected(false)
    }
  }, [addMessage, setConnected, addComponent])

  const sendMessage = useCallback((message: ChatMessage) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      const wsMessage: WSMessage = {
        type: 'chat',
        payload: message,
        timestamp: Date.now()
      }

      wsRef.current.send(JSON.stringify(wsMessage))
      addMessage(message) // 添加用户消息到本地
      setLoading(true)
    } else {
      console.error('WebSocket未连接')
    }
  }, [addMessage, setLoading])

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
  }, [])

  useEffect(() => {
    connect()

    return () => {
      disconnect()
    }
  }, [connect, disconnect])

  return {
    sendMessage,
    connect,
    disconnect
  }
}
