import { Module } from '@nestjs/common';
import { AtencionesModule } from './atenciones/atenciones.module';

@Module({
  imports: [AtencionesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
