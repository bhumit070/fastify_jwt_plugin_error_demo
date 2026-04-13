import Fastify, { FastifyRequest, FastifyReply } from 'fastify';
import fastifyJwt from '@fastify/jwt';

// Define the Fastify app
const app = Fastify({
  logger: true,
});

// Secret key for JWT signing.
// Note: In a real application, you should use environment variables for secrets.
const JWT_SECRET = 'super-secret-key-change-me-in-production';

// Register the jwt plugin
app.register(fastifyJwt, {
  secret: JWT_SECRET,
});

// Extend FastifyRequest to include the user type
declare module 'fastify' {
  export interface FastifyInstance {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply,
    ) => Promise<void>;
  }
}

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { id: number; username: string }; // payload type is used for sign and verify
    user: { id: number; username: string }; // user type is extracted from verify
  }
}

// Create an authentication decorator to be used as preHandler
app.decorate(
  'authenticate',
  async function (request: FastifyRequest, reply: FastifyReply) {
    try {
      const token = request.headers.authorization?.split(' ')[1] || '';
      await request.jwtVerify({
        key: 'ok',
      });
    } catch (err) {
      reply.send(err);
    }
  },
);

// Public route to generate JWT token (e.g. login)
app.post('/api/login', async (request, reply) => {
  // In a real application, you would validate the username/password against a database
  const body = request.body as any;
  const username = body?.username || 'test_user';

  const payload = {
    id: 1,
    username: username,
  };

  // Sign a new token
  const token = app.jwt.sign(payload, { expiresIn: '1h' });

  return { token };
});

// Protected route that requires a valid JWT token
// Notice the preValidation hook to require authentication
app.get(
  '/api/protected',
  {
    preValidation: [app.authenticate],
  },
  async (request, reply) => {
    // request.user is set by the jwt plugin after successful verification
    return {
      message: 'You have accessed a protected route!',
      user: request.user,
    };
  },
);

// Start the server
const start = async () => {
  try {
    await app.listen({ port: 39423, host: '0.0.0.0' });
    console.log(`Server listening on http://localhost:39423`);
    console.log(`\n--- HOW TO TEST ---`);
    console.log(
      `1. Get a token:\n   curl -X POST http://localhost:39423/api/login -H "Content-Type: application/json" -d '{"username": "demo_user"}'`,
    );
    console.log(
      `2. Access protected route:\n   curl -X GET http://localhost:39423/api/protected -H "Authorization: Bearer <YOUR_TOKEN_HERE>"`,
    );
    console.log(`-------------------\n`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
