import { FastifyReply, FastifyRequest } from 'fastify';

export async function responseInterceptor(
  _req: FastifyRequest,
  reply: FastifyReply,
  payload: any
) {
  try {
    const data =
      typeof payload === 'string' ? JSON.parse(payload) : payload;

    return {
      success: reply.statusCode < 400,
      data
    };
  } catch {
    // اگر payload JSON نبود، همان را برمی‌گردانیم
    return payload;
  }
}
