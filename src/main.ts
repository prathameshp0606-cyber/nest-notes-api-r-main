import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConsoleLogger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    json: true,
    colors: true,
  }
  )});
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(
  process.env.PORT || 3000,
  '0.0.0.0',
);
}
await bootstrap();
