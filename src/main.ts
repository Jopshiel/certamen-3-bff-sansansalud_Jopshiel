import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar CORS para permitir peticiones desde clientes web
  app.enableCors();

  // Escuchar en el puerto 3000 según especificación
  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`BFF NestJS corriendo exitosamente en el puerto ${PORT}`);
}
bootstrap();
