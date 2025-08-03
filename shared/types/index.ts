// 对话消息类型
export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  metadata?: {
    intent?: string;
    confidence?: number;
    actions?: Action[];
  };
}

// 意图识别结果
export interface Intent {
  name: string;
  confidence: number;
  entities: Entity[];
  context: Record<string, any>;
}

// 实体提取结果
export interface Entity {
  type: string;
  value: string;
  start: number;
  end: number;
}

// 执行动作
export interface Action {
  type: 'create' | 'update' | 'delete' | 'query';
  target: string;
  payload: Record<string, any>;
}

// WebSocket消息类型
export type WSMessageType = 
  | 'chat'          // 对话消息
  | 'preview'       // 预览更新
  | 'save'          // 保存状态
  | 'error'         // 错误消息
  | 'status';       // 状态同步

// WebSocket消息结构
export interface WSMessage {
  type: WSMessageType;
  payload: any;
  requestId?: string;
  timestamp: number;
}

// 组件配置结构
export interface ComponentConfig {
  id: string;
  type: string;
  props: Record<string, any>;
  children?: ComponentConfig[];
  style?: Record<string, any>;
  events?: EventHandler[];
}

// 事件处理器
export interface EventHandler {
  event: string;
  handler: string;
}

// 页面配置结构
export interface PageConfig {
  id: string;
  name: string;
  route: string;
  components: ComponentConfig[];
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
}