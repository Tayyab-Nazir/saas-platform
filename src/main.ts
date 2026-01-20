import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const apiVersion = configService.get<string>('app.apiVersion', 'v1');

  // Global prefix
  app.setGlobalPrefix(apiVersion);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Global exception filter
  app.useGlobalFilters(new AllExceptionsFilter());

  // CORS
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('SaaS Platform API')
    .setDescription('Business-First SaaS Architecture API')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('tenants', 'Tenant management')
    .addTag('users', 'User management')
    .addTag('auth', 'Authentication')
    .addTag('billing', 'Billing and subscriptions')
    .addTag('revenue', 'Revenue metrics')
    .addTag('webhooks', 'Webhook management')
    .addTag('data-portability', 'Data export and portability')
    .addTag('cost-tracking', 'Cost allocation and tracking')
    .addTag('observability', 'SLA and observability metrics')
    .addTag('onboarding', 'User onboarding')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = configService.get<number>('app.port', 3000);
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 API Documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
