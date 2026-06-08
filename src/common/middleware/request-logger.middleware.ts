import { FastifyRequest, FastifyReply } from 'fastify';

export function requestLogger(
  req: FastifyRequest,
  _reply: FastifyReply,
  done: () => void
) {
  console.log(`[REQ] ${req.method} ${req.url}`);
  done();
}
