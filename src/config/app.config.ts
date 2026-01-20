import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  name: process.env.APP_NAME || 'SaaS Platform',
  port: parseInt(process.env.PORT || '3000', 10),
  env: process.env.NODE_ENV || 'development',
  apiVersion: process.env.API_VERSION || 'v1',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  encryptionKey: process.env.ENCRYPTION_KEY || 'your-encryption-key-32-chars',
  region: process.env.AWS_REGION || 'us-east-1',
  sentryDsn: process.env.SENTRY_DSN,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  slaTarget: parseFloat(process.env.SLA_TARGET || '99.9'),
}));
