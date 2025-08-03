import React from 'react'
import { useChatStore } from '@/hooks/useChatStore'
import { ComponentRenderer } from './ComponentRenderer'
import { Card, Empty, Typography } from 'antd'

const { Title } = Typography

export const PreviewPanel: React.FC = () => {
  const { components } = useChatStore()

  return (
    <div className="preview-panel">
      <Title level={4} style={{ marginBottom: 16 }}>
        📱 实时预览
      </Title>
      
      <Card 
        style={{ 
          minHeight: 400,
          background: '#f8f9fa'
        }}
        bodyStyle={{
          padding: 16
        }}
      >
        {components.length === 0 ? (
          <Empty 
            description="开始对话来创建组件吧！"
            style={{ marginTop: 60 }}
          />
        ) : (
          <div>
            {components.map(component => (
              <ComponentRenderer 
                key={component.id} 
                component={component} 
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}