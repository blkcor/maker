import { FastifyRequest, FastifyReply } from 'fastify';
import { SocketStream } from '@fastify/websocket';
import { v4 as uuidv4 } from 'uuid';
// import { ChatMessage, WSMessage } from '@/shared/types';
import { ChatService } from '../services/ChatService';
import { WSMessage, ChatMessage } from '@shared/types';

export class ChatController {
  private chatService: ChatService;
  private connections: Map<string, SocketStream> = new Map();

  constructor() {
    this.chatService = new ChatService();
  }

  // WebSocket连接处理
  async handleWebSocket(connection: SocketStream, request: FastifyRequest) {
    const connectionId = uuidv4();
    this.connections.set(connectionId, connection);

    console.log(`WebSocket连接建立: ${connectionId}`);

    // 发送欢迎消息
    this.sendWSMessage(connection, {
      type: 'status',
      payload: { message: '连接成功！开始对话吧 🚀' },
      timestamp: Date.now()
    });

    // 监听消息
    connection.socket.on('message', async (data: Buffer) => {
      try {
        const message: WSMessage = JSON.parse(data.toString());

        if (message.type === 'chat') {
          await this.handleChatMessage(connection, message.payload);
        }
      } catch (error) {
        console.error('处理WebSocket消息错误:', error);
        this.sendWSMessage(connection, {
          type: 'error',
          payload: { message: '消息处理失败' },
          timestamp: Date.now()
        });
      }
    });

    // 连接关闭时清理
    connection.socket.on('close', () => {
      console.log(`WebSocket连接关闭: ${connectionId}`);
      this.connections.delete(connectionId);
    });
  }

  // 处理聊天消息
  private async handleChatMessage(connection: SocketStream, chatMessage: ChatMessage) {
    try {
      // 使用ChatService处理消息
      const response = await this.chatService.processMessage(chatMessage);

      // 发送回复
      this.sendWSMessage(connection, {
        type: 'chat',
        payload: response,
        timestamp: Date.now()
      });
    } catch (error) {
      console.error('处理聊天消息错误:', error);
      this.sendWSMessage(connection, {
        type: 'error',
        payload: { message: '对话处理失败，请重试' },
        timestamp: Date.now()
      });
    }
  }

  // REST API发送消息
  async sendMessage(request: FastifyRequest, reply: FastifyReply) {
    try {
      const chatMessage = request.body as ChatMessage;
      const response = await this.chatService.processMessage(chatMessage);

      return reply.send({
        success: true,
        data: response
      });
    } catch (error) {
      console.error('REST API处理消息错误:', error);
      return reply.status(500).send({
        success: false,
        message: '消息处理失败'
      });
    }
  }

  // 发送WebSocket消息
  private sendWSMessage(connection: SocketStream, message: WSMessage) {
    if (connection.socket.readyState === connection.socket.OPEN) {
      connection.socket.send(JSON.stringify(message));
    }
  }
}
