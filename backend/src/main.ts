import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaService } from './infrastructure/database/prisma.service';
import { json, static as expressStatic } from 'express';
import * as cookieParser from 'cookie-parser';
import { ZodValidationPipe } from 'nestjs-zod';
import { Express } from 'express';
import { join } from 'path';
import { env } from './shared/config/env.validation';
export async function createApp() {
  const app = await NestFactory.create(AppModule);

  const corsOrigins = env.CORS_ORIGINS
    ? env.CORS_ORIGINS.split(',').map(origin => origin.trim()).filter(Boolean)
    : [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3001',
        'https://demo.veritasco.tech',
        'https://demo.veritasco.tech:3000',
        'https://demo.veritasco.tech:8080',
      ];

  // ✅ Enable CORS for frontend communication
  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-API-Version',
      'X-Trace-ID',
      'X-CSRF-Token',
      'x-csrf-token',
    ],
    credentials: true, // Allow cookies and credentials
  });

  // ✅ Enable JSON body parsing with increased limit for file uploads
  app.use(json({ limit: '10mb' }));

  // ✅ Enable cookie parsing middleware
  app.use(cookieParser());

  // ✅ Add test route here
  const expressApp: Express = app.getHttpAdapter().getInstance();
  // Serve /uploads statically so files can be accessed directly
  expressApp.use('/uploads', expressStatic(join(process.cwd(), 'uploads')));
  expressApp.get('/test', (req, res) => {
    // eslint-disable-next-line no-console
    console.log('✅ /test route hit');
    res.send({ message: 'Main test route working' });
  });

  // ✅ Enable Zod-based DTO validation globally
  app.useGlobalPipes(new ZodValidationPipe());

  // ✅ Connect Prisma DB and confirm
  const prisma = app.get(PrismaService);
  await prisma.$connect();
  // eslint-disable-next-line no-console
  console.log('✅ DB connected');

  return app;
}

async function bootstrap(): Promise<void> {
  try {
    // Validate environment variables before starting the app
    const { validateEnvironment } = await import(
      './shared/config/env.validation'
    );
    const envConfig = validateEnvironment();

    // Log masked DATABASE_URL for debugging connection issues
    try {
      const dbUrl = envConfig.DATABASE_URL;
      const masked = dbUrl.replace(/:(?:[^@]+)@/, ':*****@');
      // eslint-disable-next-line no-console
      console.log('🔎 Using DATABASE_URL:', masked);
    } catch {
      // ignore
    }

    const app = await createApp();
    await app.listen(envConfig.PORT);
    // eslint-disable-next-line no-console
    console.log(`🚀 Server ready at http://localhost:${envConfig.PORT}`);
    // eslint-disable-next-line no-console
    console.log('📚 School Management System Backend Started');
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(
      '❌ Failed to start server:',
      error instanceof Error ? error.message : String(error),
    );
    process.exit(1);
  }
}

void bootstrap();
