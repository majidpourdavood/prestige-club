import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { FastifyReply, FastifyRequest } from 'fastify';

export const apiValidationPipe =
  (DtoClass: any) =>
  async (req: FastifyRequest, reply: FastifyReply) => {
    const dto = plainToInstance(DtoClass, req.body);
const errors = await validate(dto as object);

    if (errors.length > 0) {
      return reply.status(400).send({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
  };
