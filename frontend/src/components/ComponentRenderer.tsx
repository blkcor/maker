import React from 'react'
import { ComponentConfig } from '@shared/types'
import { Button, Input, Typography } from 'antd'

const { Text, Title } = Typography

interface ComponentRendererProps {
  component: ComponentConfig
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({ component }) => {
  const renderComponent = () => {
    switch (component.type) {
      case 'button':
        return (
          <Button 
            type={component.props.variant || 'primary'}
            style={component.style}
          >
            {component.props.text || '按钮'}
          </Button>
        )
      
      case 'input':
        return (
          <Input 
            placeholder={component.props.placeholder || '请输入...'}
            style={component.style}
          />
        )
      
      case 'text':
        return (
          <Text style={component.style}>
            {component.props.text || '文本'}
          </Text>
        )
      
      case 'title':
        return (
          <Title 
            level={component.props.level || 2}
            style={component.style}
          >
            {component.props.text || '标题'}
          </Title>
        )
      
      default:
        return (
          <div style={component.style}>
            未知组件类型: {component.type}
          </div>
        )
    }
  }

  return (
    <div 
      key={component.id} 
      style={{ 
        margin: '8px',
        padding: '8px',
        border: '1px dashed #d9d9d9',
        borderRadius: '4px',
        display: 'inline-block'
      }}
    >
      {renderComponent()}
      {component.children && component.children.map(child => (
        <ComponentRenderer key={child.id} component={child} />
      ))}
    </div>
  )
}