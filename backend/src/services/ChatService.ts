import OpenAI from 'openai';
import { ChatMessage, Intent, ComponentConfig } from '@shared/types';
import { v4 as uuidv4 } from 'uuid';

export class ChatService {
  private openai: OpenAI;
  private conversationHistory: ChatMessage[] = [];

  constructor() {
    // 初始化OpenAI客户端
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.BASE_URL
    });
  }

  // 处理用户消息
  async processMessage(userMessage: ChatMessage): Promise<ChatMessage> {
    // 添加用户消息到历史记录
    this.conversationHistory.push(userMessage);

    try {
      // 识别用户意图
      const intent = await this.recognizeIntent(userMessage.content);

      // 生成回复
      const response = await this.generateResponse(userMessage.content, intent);

      // 创建助手回复消息
      const assistantMessage: ChatMessage = {
        id: uuidv4(),
        type: 'assistant',
        content: response.content,
        timestamp: Date.now(),
        metadata: {
          intent: intent.name,
          confidence: intent.confidence,
          actions: response.actions
        }
      };

      // 添加助手消息到历史记录
      this.conversationHistory.push(assistantMessage);

      return assistantMessage;
    } catch (error) {
      console.error('处理消息错误:', error);

      // 返回错误回复
      const errorMessage: ChatMessage = {
        id: uuidv4(),
        type: 'assistant',
        content: '抱歉，我遇到了一些问题。请稍后再试。',
        timestamp: Date.now()
      };

      return errorMessage;
    }
  }

  // 识别用户意图
  private async recognizeIntent(userInput: string): Promise<Intent> {
    // 简单的意图识别规则（后续可以替换为更复杂的NLP模型）
    const intents = [
      {
        name: 'create_component',
        keywords: ['创建', '添加', '生成', '新建', '做一个', '组件', '按钮', '输入框', '表单'],
        confidence: 0.8
      },
      {
        name: 'create_page',
        keywords: ['页面', '新页面', '创建页面', '做一个页面'],
        confidence: 0.8
      },
      {
        name: 'modify_style',
        keywords: ['修改', '改变', '样式', '颜色', '大小', '位置', '布局'],
        confidence: 0.7
      },
      {
        name: 'query_help',
        keywords: ['帮助', '怎么', '如何', '什么', '介绍'],
        confidence: 0.6
      }
    ];

    // 简单的关键词匹配
    for (const intent of intents) {
      const matchCount = intent.keywords.filter(keyword =>
        userInput.includes(keyword)
      ).length;

      if (matchCount > 0) {
        return {
          name: intent.name,
          confidence: intent.confidence * (matchCount / intent.keywords.length),
          entities: [], // 简化版本，暂不提取实体
          context: {}
        };
      }
    }

    // 默认意图
    return {
      name: 'general_chat',
      confidence: 0.5,
      entities: [],
      context: {}
    };
  }

  // 生成回复和操作
  private async generateResponse(userInput: string, intent: Intent): Promise<{
    content: string;
    actions?: any[];
  }> {
    // 根据意图生成不同的回复
    switch (intent.name) {
      case 'create_component':
        return await this.handleCreateComponent(userInput);

      case 'create_page':
        return {
          content: '我来帮你创建一个新页面。请告诉我页面的名称和主要功能。',
          actions: []
        };

      case 'modify_style':
        return {
          content: '我可以帮你修改样式。请具体说明你想要修改什么？',
          actions: []
        };

      case 'query_help':
        return {
          content: `你好！我是你的AI助手，可以帮你：
          
🎨 创建组件（按钮、输入框、表单等）
📄 创建页面和布局
🎨 修改样式和外观
❓ 回答开发相关问题

试试说："创建一个登录按钮"或"做一个用户注册页面"`,
          actions: []
        };

      default:
        return await this.handleGeneralChat(userInput);
    }
  }

  // 处理组件创建
  private async handleCreateComponent(userInput: string): Promise<{
    content: string;
    actions: any[];
  }> {
    // 简单的组件类型识别
    let componentType = 'button'; // 默认
    let componentText = '按钮';

    if (userInput.includes('按钮')) {
      componentType = 'button';
      componentText = '按钮';
    } else if (userInput.includes('输入框') || userInput.includes('输入')) {
      componentType = 'input';
      componentText = '输入框';
    } else if (userInput.includes('文本') || userInput.includes('标题')) {
      componentType = 'text';
      componentText = '文本';
    }

    // 生成组件配置
    const componentConfig: ComponentConfig = {
      id: uuidv4(),
      type: componentType,
      props: {
        text: componentText,
        variant: 'primary'
      },
      children: [],
      style: {},
      events: []
    };

    return {
      content: `好的！我为你创建了一个${componentText}组件。你可以在右侧预览中看到效果。还需要调整什么吗？`,
      actions: [{
        type: 'create',
        target: 'component',
        payload: componentConfig
      }]
    };
  }

  // 处理一般对话
  private async handleGeneralChat(userInput: string): Promise<{
    content: string;
    actions?: any[];
  }> {
    try {
      // 使用OpenAI生成回复
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "你是一个专业的低代码开发助手，帮助用户通过对话创建Web应用。请用中文回复，语言要友好和专业。"
          },
          {
            role: "user",
            content: userInput
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      });

      const response = completion.choices[0]?.message?.content || '抱歉，我没有理解你的意思。';

      return {
        content: response,
        actions: []
      };
    } catch (error) {
      console.error('OpenAI API调用失败:', error);
      return {
        content: '我正在学习中，请尝试更具体的描述，比如"创建一个按钮"或"做一个表单"。',
        actions: []
      };
    }
  }
}
