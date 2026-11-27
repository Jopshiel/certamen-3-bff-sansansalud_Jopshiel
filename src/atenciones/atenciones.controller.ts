import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { AtencionesService } from './atenciones.service';
import { AtencionMapper } from './mappers/atencion.mapper';
import { AtencionFrontendDto } from './dto/atencion-frontend.dto';

@Controller('atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly atencionMapper: AtencionMapper,
  ) {}

  /**
   * GET /atenciones
   * Retorna la lista de atenciones procesada y reducida por el Mapper
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  async getAtenciones(): Promise<AtencionFrontendDto[]> {
    const rawData = await this.atencionesService.findAll();
    return this.atencionMapper.toFrontendDtoList(rawData);
  }

  /**
   * GET /atenciones/:id
   * Retorna el detalle de una atención por ID transformado por el Mapper
   */
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getAtencionById(@Param('id') id: string): Promise<AtencionFrontendDto> {
    const rawData = await this.atencionesService.findById(id);
    return this.atencionMapper.toFrontendDto(rawData);
  }
}
