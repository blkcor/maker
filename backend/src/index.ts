import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import websocket from '@fastify/websocket';
import { ChatController } from './controllers/ChatController';

const fastify = Fastify({
  logger: true
});

// 注册CORS插件
fastify.register(cors, {
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
});

// 注册WebSocket插件
fastify.register(websocket);

// 注册路由
fastify.register(async function (fastify) {
  const chatController = new ChatController();
  
  // WebSocket连接
  fastify.get('/ws', { websocket: true }, chatController.handleWebSocket.bind(chatController));
  
  // REST API路由
  fastify.post('/api/chat/send', chatController.sendMessage.bind(chatController));
  fastify.get('/api/health', async (request, reply) => {
    return { status: 'ok', timestamp: Date.now() };
  });
});

const start = async () => {
  try {
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3001;
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Server running on http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();